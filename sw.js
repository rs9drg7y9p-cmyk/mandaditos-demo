// Solo shell público de la DEMO. No es una caché para datos de usuarios ni una política de producción.
const CACHE = 'mandaditos-demo-shell-v2';
const PREFIX = 'mandaditos-demo-shell-';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  const scope = new URL(self.registration?.scope ?? `${self.location.origin}/`);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(scope.pathname) ||
      url.search || req.headers.has('authorization') || req.headers.has('cookie') ||
      // no-cache exige revalidar en línea, NO prohíbe cachear una respuesta pública.
      // Interceptar una recarga permite utilizar la copia pública si la red desaparece.
      req.cache === 'no-store' ||
      /(?:^|,)\s*no-store\b/i.test(req.headers.get('cache-control') ?? '')) return;
  const relative = url.pathname.slice(scope.pathname.length);
  const shell = relative === '' || relative === 'index.html';
  const staticFile = /^(?:icon\.svg|manifest\.webmanifest|assets\/[a-z0-9_.-]+-[a-z0-9_-]{8,}\.(?:js|css|svg|png|webp|woff2?))$/i.test(relative);
  if (!shell && !staticFile) return;

  const network = fetch(req);
  // waitUntil se registra durante el evento, antes de que el worker pueda detenerse.
  e.waitUntil(network.then(async (res) => {
    const cc = res.headers.get('cache-control') ?? '';
    const vary = res.headers.get('vary') ?? '';
    const allowed = res.ok && res.status === 200 && res.type === 'basic' &&
      /(?:^|,)\s*public\s*(?:,|$)/i.test(cc) &&
      !/(?:^|,)\s*(?:no-store|no-cache|private)\b/i.test(cc) &&
      !/(?:^|,)\s*(?:authorization|cookie|\*)\s*(?:,|$)/i.test(vary);
    const copy = allowed ? res.clone() : null;
    const cache = await caches.open(CACHE);
    if (copy) await cache.put(req, copy);
    else await cache.delete(req); // no conservar una copia pública que dejó de serlo
  }).catch(() => undefined));
  e.respondWith(network.catch(async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    if (hit) return hit;
    // Solo la navegación de la propia shell puede usar index como respaldo.
    return (shell && await cache.match(new URL('index.html', scope).href)) || Response.error();
  }));
});
