# Correcciones solicitadas

- Catálogo continuo: nueve juegos en una página con desplazamiento vertical, filtros de edad conservados.
- El altavoz reproduce las instrucciones sin abrir el diálogo. Cómo jugar conserva el diálogo de lectura.
- Textos generales para temas variados; instrucciones específicas de matemáticas en Memorama y secuencia inversa.
- Selector de nivel identificado explícitamente durante preparación, juego y resultados.
- Guía docente continua: perfiles, inicio de actividades, ajustes, progreso, Excel individual/general y respaldos.
- Portadas SVG con mayor color, contraste visual, sombras y representación numérica para Secuencia mental y Código secreto.
- Narración durante preparación, selecciones, comprobaciones, pistas, aciertos, errores y resultados. Se conserva la configuración de voz del estudiante.

El almacenamiento, las reglas, niveles y reportes del servidor conservan su implementación original. No se modificaron datos de estudiantes.

## Verificación

- Sintaxis de JavaScript comprobada con Node.js.
- Prueba de interfaz en Chromium con el archivo distribuido, API simulada, URL de prueba y captura de mensajes de voz: 9 tarjetas, filtros, desplazamiento, altavoz sin diálogo, diálogo de lectura, elección de nivel, entrada en los 9 juegos, guía con 8 pasos y vista móvil.
- No fue posible instalar las dependencias de npm en este entorno. Se actualizó el bundle distribuido a partir de los componentes TypeScript modificados mediante transpilación y reutilización de los módulos originales. No se ejecutó la compilación completa de Vite, las pruebas de npm ni una prueba de voz audible. La navegación HTTP directa en Chromium estaba bloqueada por el entorno; el servidor se comprobó por HTTP independientemente.
