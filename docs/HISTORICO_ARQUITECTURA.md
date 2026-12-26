# Arquitectura y mantenimiento

La interfaz es React + TypeScript, con Vite para compilar. La aplicación usa un servidor
HTTP pequeño en Node.js y una API JSON del mismo origen. No requiere cuentas externas,
una base de datos remota o Internet para jugar en la red local.

## Mapa del código

| Carpeta o archivo                 | Responsabilidad                                                  |
| --------------------------------- | ---------------------------------------------------------------- |
| `src/app/Aplicacion.tsx`          | Navegación, cabecera y acceso a las pantallas.                   |
| `src/app/Contexto.tsx`            | Estado del perfil, preferencias y persistencia de resultados.    |
| `src/paginas/`                    | Pantallas de inicio, partida, progreso, guía y docentes.         |
| `src/compartido/`                 | Modal, paginación, ajustes, temporización y accesibilidad.       |
| `src/datos/catalogo.ts`           | Nombres, instrucciones, dificultad y descripción de actividades. |
| `src/datos/temas.ts`              | Temas y conjuntos de símbolos educativos disponibles.            |
| `src/juegos/<juego>/reglas.ts`    | Generación y reglas puras de cada actividad.                     |
| `src/juegos/MotorRondas.tsx`      | Ciclo observar, responder, comprobar, siguiente ronda.           |
| `src/juegos/TableroRonda.tsx`     | Representación de los tableros según el tipo de reto.            |
| `src/juegos/memorama/`            | Reglas y tablero específico de Memorama.                         |
| `src/juegos/narracion.ts`         | Enunciados orales contextualizados.                              |
| `src/recursos/Ilustracion.tsx`    | Dibujos compartidos y portadas.                                  |
| `src/servicios/audio.ts`          | Voz española, música y efectos independientes.                   |
| `src/estilos/`                    | Variables, colores, pantalla adaptable y estilos de juegos.      |
| `servidor/modelos.mjs`            | Validación y normalización de los datos de API.                  |
| `servidor/api.mjs`                | Rutas, autorización de docentes y coordinación de repositorios.  |
| `servidor/repositorio-csv.mjs`    | Lectura inicial y escritura atómica de CSV.                      |
| `servidor/repositorio-sqlite.mjs` | Adaptador alternativo del almacenamiento.                        |
| `servidor/seguridad.mjs`          | Contraseña, sesiones y límite de intentos.                       |
| `servidor/reportes.mjs`           | Generación de reportes Excel individuales.                       |
| `servidor/respaldos.mjs`          | Copias de datos y restauración.                                  |
| `iniciar.mjs`                     | Configuración y servidor local de la aplicación.                 |

Los parámetros de dificultad y las etiquetas por tema están en
`src/datos/dificultad.ts`. La navegación del catálogo usa los parámetros de
`src/datos/navegacionCatalogo.ts`. Los archivos de audio están en `public/audio/`.

## Modificar el proyecto

- Colores y tamaños: comienza por las variables de `src/estilos/global.css`.
- Contenido educativo: modifica `src/datos/temas.ts` y el generador de reglas del juego.
  Actualiza su prueba de reglas si cambia el comportamiento.
- Dificultad: modifica los generadores de rondas y las etiquetas en el catálogo.
- Ajustes nuevos: actualiza el tipo y valores predeterminados en `src/modelo/tipos.ts`,
  la validación del servidor en `servidor/modelos.mjs` y el panel de ajustes.
- Informes: cambia `servidor/reportes.mjs` y vuelve a compilarlo.
- Antes de distribuir, ejecuta `npm run verificar` y `npm run test:e2e`.

La interfaz comparte motores, controles y estilos en vez de duplicarlos. Las reglas de
todos los juegos son funciones puras con un generador aleatorio inyectable, para poder
probarlas sin navegador. El servidor usa operaciones de repositorio equivalentes para
CSV y SQLite. Cualquier futura base de datos debe mantener este contrato: listar
perfiles y resultados, guardar perfil y resultado, actualizar ajustes y reemplazar datos
desde un respaldo.

No edites `dist/` ni `servidor/compilado/`: son artefactos generados.
