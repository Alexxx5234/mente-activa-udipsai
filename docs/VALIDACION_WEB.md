# Estado de validación de la adaptación web

- Prueba Node de almacenamiento local: aprobada (alta y edición de perfil, ajustes, registro y deduplicación, rechazo de partidas incompletas, conservación al cambiar sesión simulada, respaldo JSON, restauración, acceso con contraseña fija original en dos navegadores simulados y rechazo de contraseñas incorrectas).
- Comprobación de sintaxis TypeScript/TSX por transpilación y sintaxis de módulos JavaScript: aprobada. No equivale a comprobación de tipos completa.
- Se reutilizó la implementación de reportes original de 8 y 6 hojas y se sustituyó únicamente la importación ExcelJS y el retorno Buffer de Node por el buffer web.
- Pendiente: npm ci, comprobación completa de tipos, compilación Vite, ejecución en navegador y prueba real de descarga y apertura de Excel. El entorno de preparación no pudo resolver registry.npmjs.org. Se añadió prueba Playwright para descargas y persistencia.
- No se ha publicado ni modificado ningún repositorio. No se incluyen datos de estudiantes, credenciales reales, servidor anterior ni bundle antiguo. La contraseña pública de demostración original está en el cliente; no usar para datos sensibles.
