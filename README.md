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

## F57 — endurecimiento de la DEMO, 15-nov-2026
Se mejoró la validación de entradas en tiempo de ejecución, rechazo de datos corruptos o identificadores duplicados, respuesta visible a fallos de almacenamiento, seguimiento de devoluciones y visualización simultánea de devolución pendiente y otra entrega activa ficticia. No cambia precios experimentales ni integra servidores.

Código fuente PRIVADO en la rama fix/57-codex-domain-hardening, commit c4fdd23. Verificación independiente de la compilación: TypeScript PASS, 42/42 Chrome responsive, 18/18 Chrome flujos, 4/4 Chrome escenarios extra de fallos, seis vistas con 0 infracciones automáticas axe. Vitest completo: **172 PASS, 1 FAIL**, test F55-06 de concurrencia de localStorage entre pestañas aún ROJO intencionalmente. **No hay garantías de asignación única, autenticación, dinero, pedidos reales ni sincronización entre dispositivos.** No usar para coordinar repartos de clientes. La rama visual Claude F54 es independiente y sigue pendiente.

## F59 — Diseño Opus 5.5 integrado y revisado (15-nov-2026)
Se publicó un rediseño visual de las seis vistas preparado por Claude Opus 5.5 y **combinado sin pérdida de las correcciones F56/F57**. Navegación móvil/escritorio, centro de revisión compacto, listas coherentes, alerta priorizada y aviso SIMULACIÓN siempre visible. La fuente TypeScript permanece en el repositorio PRIVADO rama feat/59-claude-design-f57-integration commit 1e1caf4; este repositorio público sólo contiene seis archivos de compilación más robots/noindex y metadatos.
QA independiente previa a publicar: TypeScript PASS, 172 PASS/1 FAIL conocido (concurrencia entre pestañas sin servidor), Chrome 42/42 rutas-anchos, 18/18 recorridos y 4/4 escenarios adversariales, axe-core seis vistas 0 violaciones automáticas. Capturas antes/después e informe F59 en privado.
**SIMULACIÓN:** no sirve para gestionar pedidos, dinero, clientes, permisos o repartidores reales. Sin API ni respaldo comercial.
