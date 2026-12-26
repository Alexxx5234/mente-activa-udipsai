# Validación de Mente Activa 3.1

- 55 pruebas unitarias de reglas de los nueve juegos y temas (incluidas variantes
  aleatorias en los cuatro niveles, exclusión de forma y color y etiquetas).
- 5 pruebas del servidor: CSV, deduplicación, SQLite, autorización docente, respaldo y
  lectura de informes Excel individuales y generales.
- 26 pruebas Playwright de escritorio y móvil emulado: navegación de los nueve juegos,
  ajustes, retorno al rango y página, centrado de opciones, nivel completo con perfil,
  nombre enviado al sintetizador y reproducción de aplausos.
- Inspección adicional de la preparación, observación y respuesta del nivel 4 de los
  nueve juegos a 1366×768, 390×844, 360×640, 320×568 y 844×390. Sin desbordamientos
  medidos en esos escenarios de prueba con texto normal.
- Compilación de TypeScript y análisis ESLint.

Las pruebas utilizan perfiles ficticios en directorios temporales, nunca los datos del
aula. La síntesis de voz se sustituye por un registro de texto en las pruebas
automatizadas porque depende de las voces instaladas. Se verifica la reproducción de los
recursos de audio, no la acústica del altavoz físico.

La emulación no equivale a una comprobación física de todos los dispositivos. Verifica
el BAT en Windows, las voces españolas instaladas, el volumen y el cortafuegos de la red
privada en el equipo de destino. El programa es un apoyo educativo; ajusta los niveles
según la capacidad de cada estudiante.
