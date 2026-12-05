// Solo shell público de la DEMO. No es una caché para datos de usuarios ni una política de producción.
const CACHE = 'mandaditos-demo-shell-v7';
const PREFIX = 'mandaditos-demo-shell-';
// El navegador puede adjuntar una cookie sin exponerla en request.headers.
// El shell demo y sus recursos estáticos se descargan siempre de forma anónima.
const publicFetch = { credentials: 'omit', redirect: 'error' };
// Exclusivamente respuestas de archivos PÚBLICOS dentro de la allowlist
// del fetch handler o del instalador. Nunca caché de datos, APIs o cookies.
function safePublicResponse(res) {
  const cc = res.headers.get('cache-control') ?? '';
  const vary = res.headers.get('vary') ?? '';
  const maxAge = /(?:^|,)\s*max-age\s*=\s*(\d+)\b/i.exec(cc);
  const cacheable = /(?:^|,)\s*public\s*(?:,|$)/i.test(cc) ||
    (maxAge !== null && Number(maxAge[1]) > 0);
  return res.ok && res.status === 200 && res.type === 'basic' && cacheable &&
    !/(?:^|,)\s*(?:no-store|no-cache|private)\b/i.test(cc) &&
    !/(?:^|,)\s*(?:authorization|cookie|\*)\s*(?:,|$)/i.test(vary) &&
    !res.headers.has('set-cookie');
}
// Cachear shell, JS y CSS DESDE la primera instalación: no exigir que
// el usuario vuelva a abrir la web para que pueda arrancar sin señal.
// Los nombres llevan hash de Vite; se extraen sólo del index PÚBLICO propio.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const scope = new URL(self.registration.scope);
    const shellUrl = new URL('index.html', scope);
    const htmlRes = await fetch(shellUrl.href, { ...publicFetch, cache: 'no-store' });
    if (!safePublicResponse(htmlRes)) throw new Error('PWA_PUBLIC_SHELL_UNAVAILABLE');
    const html = await htmlRes.clone().text();
    const assetRefs = [...html.matchAll(/(?:src|href)\s*=\s*["'](\.\/assets\/[a-z0-9_.-]+-[a-z0-9_-]{8,}\.(?:js|css))["']/gi)]
      .map((m) => m[1]);
    if (!assetRefs.some((p) => p.endsWith('.js')) || !assetRefs.some((p) => p.endsWith('.css')) ||
        assetRefs.length > 12) throw new Error('PWA_PUBLIC_ASSETS_MISSING');
    const assetURLs = [...new Set(assetRefs)].map((p) => new URL(p, scope).href);
    // Si el navegador ya descargó JS/CSS al mostrar la primera pantalla,
    // reutilizar su caché HTTP en lugar de duplicar datos móviles.
    // Los nombres contienen hash, por lo que no cambian dentro de la versión.
    const assets = await Promise.all(assetURLs.map((u) => fetch(u, { ...publicFetch, cache: 'force-cache' })));
    if (!assets.every(safePublicResponse)) throw new Error('PWA_PUBLIC_ASSETS_NOT_CACHEABLE');
    const cache = await caches.open(CACHE);
    await cache.put(shellUrl.href, htmlRes);
    await Promise.all(assets.map((res, i) => cache.put(assetURLs[i], res)));
    await self.skipWaiting();
  })());
});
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

  // Archivos de Vite con hash en el nombre: no cambian en una versión.
  // Tras precachear en install, servirlos SIN red ahorra consumo al repartidor.
  // El HTML conserva network-first para descubrir nuevas versiones.
  if (staticFile && relative.startsWith('assets/')) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req, publicFetch);
      if (safePublicResponse(res)) await cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  const network = fetch(req, publicFetch);
  // waitUntil se registra durante el evento, antes de que el worker pueda detenerse.
  e.waitUntil(network.then(async (res) => {
    const allowed = safePublicResponse(res);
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
