# Mandaditos Tepic–Xalisco — demostración pública

**Esto NO es un servicio operativo.** Es una demostración interactiva de interfaz, sin servidor de pedidos, sin cuentas reales, sin pagos y sin repartidores. Toda la información que introduces es ficticia y queda en el almacenamiento local de tu navegador. **No introduzcas datos personales, direcciones ni teléfonos reales.**

La aplicación incluye cinco perfiles de prueba: particular, negocio, repartidor, coordinación y destinatario. Los precios son ejemplos experimentales; los cambios de estado y avisos son exclusivamente una simulación.

Solo se publican los archivos estáticos compilados (HTML, CSS, JavaScript, icono y manifest). El repositorio privado de desarrollo, la base PostgreSQL y los trabajos de autenticación/custodia permanecen separados, sin integración. No se ofrece una API ni se recaban consultas comerciales.

Versión fuente local de la demostración: commit 7b1a221, rama fix/51-demo-privacy-truth-dc; pruebas originales React 90/90 aprobadas, TypeScript y compilación aprobadas el 14 de noviembre de 2026. Esto no acredita funcionalidad real de servidor, seguridad comercial ni rentabilidad.

## Revisión integral (14-nov-2026)
**[Abrir el centro de revisión de las cinco experiencias](https://rs9drg7y9p-cmyk.github.io/mandaditos-demo/#/revision)**.

La vista enumera los cinco perfiles con accesos directos, explica un recorrido para simular solicitudes y deja claros los módulos todavía no operativos. **No hay un superadministrador real, backend comercial, usuarios compartidos o sincronización entre dispositivos.** Cada persona que abra la página tendrá su propia demo local.
Fuente exacta de esta revisión: commit local 1972e0e; TypeScript PASS, React 91/91 PASS, build Vite PASS y navegación Chrome 3/3 anchuras x 5 perfiles PASS. Ningún cliente real contactado.

## F56 — Reparación de datos locales corruptos, 14-nov-2026
Se reparó exclusivamente el botón **Restablecer la demo** cuando el navegador contiene datos ficticios dañados; ahora se genera un estado local nuevo y la pantalla se recupera de inmediato. No se añaden usuarios reales, pagos, operaciones compartidas ni servidor.
- Código fuente privado: rama fix/56-demo-corrupt-storage-reset, commit f0f95bc.
- QA independiente: TypeScript y build PASS, 92/92 Vitest, 42/42 Chrome responsive, 18/18 recorridos funcionales y axe-core seis vistas con cero infracciones automáticas. Regresión confirmada roja antes y verde después.
- Esta demo **no** está certificada para piloto operativo: la auditoría separada F55 encontró limitaciones pendientes sobre persistencia, validación, concurrencia y devoluciones.
