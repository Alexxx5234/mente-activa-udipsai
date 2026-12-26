# Reportes pedagógicos (actualización de Mente Activa 3.1)

Los Excel se generan al pulsar las mismas opciones del panel docente, con los registros vigentes. No se cambia el esquema de datos ni se crean resultados de ejemplo.

## Individual (8 hojas)
- **Resumen:** identificación, cobertura, errores, pistas, tiempo, nivel máximo y condiciones evaluables.
- **Habilidades:** desempeño descriptivo de los nueve juegos y barras de resultado. No confundir el nivel máximo con dominio de la habilidad.
- **Condiciones:** desglose por juego, nivel, tema, modalidad y observación; cantidades y porcentajes verificables.
- **Evolución:** primeras dos frente a últimas dos partidas de una condición con al menos cuatro partidas y dos días UTC. No se calcula tendencia si la observación fue mixta.
- **Plan docente:** acciones de refuerzo, consolidación, avance o recopilación de evidencia, según los registros.
- **Historial:** cada partida guardada, con filtros y los datos originales necesarios para comprobar los cálculos.
- **Seguimiento:** espacio editable de observaciones y próximos objetivos. No se sincroniza con la plataforma.
- **Criterios:** fórmulas, alcance, evidencia mínima y límites.

## Grupal (6 hojas)
Resumen general, desempeño individual por condición, resultados agrupados por edad registrada y condición (perfiles activos), plan de refuerzo, historial y criterios. No hay ranking global de estudiantes. Las tasas grupales ponderan por oportunidades y deben leerse junto al número de estudiantes y partidas.

## Interpretación
En ocho juegos se usa el número de retos resueltos al primer intento sin ayuda de la plataforma dividido entre los retos completados. En Memorama se usa parejas correctas entre intentos totales; las pistas se informan por separado. No se infiere autonomía de esta última métrica. Solo se aplican rangos internos cuando hay al menos 3 partidas, 10 retos o parejas y 2 días UTC en la misma condición; los rangos no son baremos estandarizados. La observación mixta no se clasifica. Las barras de datos de Excel representan valores de 0 a 100 %. La diferencia de evolución se expresa en puntos porcentuales. No se estima tiempo de reacción por reto, ni se utiliza el tiempo activo como penalización.

Solo se incluyen partidas completas registradas. No se registran prácticas, partidas abandonadas ni ayuda externa, por lo que el docente debe complementar los reportes con observación y otras actividades. Los resultados no validan por sí solos capacidades cognitivas ni constituyen diagnóstico clínico.

## Almacenamiento web
Los reportes se generan en el navegador con ExcelJS. Exporta el respaldo JSON del servidor original e impórtalo desde el panel docente de la versión web. No copies archivos CSV a Vercel.
