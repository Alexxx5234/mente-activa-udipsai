# Actualización 3.1

- Felicitación oral y visual con el apodo del perfil que inició la partida.
- Tres efectos locales de audio WAV: acierto, error y aplausos. Activos por defecto; su
  volumen es independiente de la música y de la voz. En Configuración
  > Audio es posible probar los aplausos sin jugar.
- Confirmación verde con marca de acierto, y bordes rojos y marca de error discretos.
  Cada ronda conseguida se marca con un check.
- Bloques de observación con verde más distinguible y opciones centradas en filas
  completas o incompletas. Contrastes oscuro y alto respetados.
- Actividades iniciales con menos elementos, menos rondas y tiempos de memoria más
  amplios. Se conservan cuatro niveles de cada juego. En Clasificación, el cuarto nivel
  practica «ni esta forma ni este color»; los niveles anteriores usan reglas positivas.
- Etiquetas de dificultad según el tema; las cantidades se centralizan en
  `src/datos/dificultad.ts`.
- El botón Menú conserva el filtro de edad y la página del catálogo de origen.
- Reporte Excel general, desde Docente > Estudiantes > Excel general: resumen de todos
  los perfiles, incluidos archivados y sin partidas, e historial completo con
  identificación y filtros por estudiante. El reporte individual sigue disponible.
- Sin cambios incompatibles en el formato de CSV ni de SQLite. Los niveles antiguos y
  nuevos son comparables como historial, pero tienen cantidades de retos distintas; las
  estadísticas conservan los aciertos y totales originales.

## Actualizar desde 3.0 sin perder datos

1. Descarga un respaldo JSON en Docente antes de cerrar el programa anterior.
2. Cierra el servidor anterior con Ctrl+C.
3. Extrae 3.1 en otra carpeta. Copia la carpeta `datos` ENTERA de 3.0 a la de 3.1,
   reemplazando los CSV vacíos de la distribución. Si cambiaste el modo de
   almacenamiento o puerto, conserva también `configuracion.json`.
4. Abre el BAT de 3.1 y comprueba los perfiles y sus resultados. Si no copiaste los
   datos, puedes restaurar el respaldo JSON desde el apartado docente.
5. Conserva la carpeta anterior hasta comprobar que todo está correcto.

No ejecutes dos servidores sobre los mismos archivos. La contraseña y preferencias
previas se conservan si se copia la carpeta completa. Las preferencias de sonido de un
estudiante anterior se respetan, aun si las había silenciado; para volver a activarlas,
usa Configuración > Audio.
