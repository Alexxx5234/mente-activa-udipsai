# Estado de validación de la versión web actualizada

- Comprobación TypeScript completa (tsc --noEmit): aprobada.
- ESLint de src, pruebas-local y tests: aprobado.
- Vitest: 58 pruebas aprobadas, incluyendo reglas, temas e instrucciones según nivel y modalidad.
- Prueba Node de almacenamiento local: aprobada (acceso docente directo, alta y edición, ajustes, registro y deduplicación, persistencia, perfiles archivados, respaldo y restauración JSON).
- Compilación Vite de producción: aprobada. Se mantiene la advertencia no bloqueante sobre el tamaño del módulo de reportes ExcelJS.
- Playwright: 52 pruebas aprobadas en Chromium, con vista de escritorio y móvil. Se comprueba el catálogo, los nueve juegos y sus instrucciones, ajustes, acceso docente sin contraseña, persistencia y descargas de Excel individual/general y respaldo JSON.
- Revisión visual de la carga ilustrada, guía, diálogo de instrucciones y nueve portadas nuevas: realizada en escritorio y móvil. Se comprobó que las nueve portadas WebP cargan individualmente en el catálogo y antes de iniciar los juegos.
- Se conserva el almacenamiento local existente y la lógica de los juegos. La pantalla docente ya no exige contraseña y no ofrece autenticación; debe usarse únicamente con apodos no identificables y equipos de confianza.
- No se ha publicado la aplicación ni modificado ningún repositorio remoto.
