# Mente Activa 3.1 · UDIPSAI · versión web local

Aplicación React/Vite con nueve juegos y los reportes pedagógicos originales, adaptados a ExcelJS para navegador. No tiene servidor, base de datos remota ni envía resultados a internet. Usa localStorage para perfiles, partidas completas y ajustes; sessionStorage para la sesión. El acceso docente local evita entradas accidentales, pero NO equivale a autenticación, cifrado ni control de acceso institucional. Utilizar apodos ficticios/no identificables y equipos de confianza; para datos reales de menores se requiere aprobación institucional y una arquitectura segura.

## Ejecutar en Windows

Requiere Node.js >= 22.12. Abrir esta carpeta (la que contiene package.json) en VS Code. En PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre el enlace de Vite (normalmente http://localhost:5173). En Docente ingresa con la contraseña de demostración original (Docente123), crea un perfil de prueba, juega, revisa Progreso y descarga Excel individual/general. Pulsa F5 y revisa que los registros sigan allí. El navegador suele descargar en Descargas; mueve el archivo al Escritorio o configura que pregunte dónde guardarlo.

## Publicar en Vercel

1. Comprueba `npm.cmd run build` y `npm.cmd run preview`. No utilices datos reales durante las pruebas.
2. Crea un repositorio privado independiente, por ejemplo `mente-activa-udipsai`, en GitHub. Sube los archivos fuente, NO node_modules, datos ni dist. El .gitignore ya excluye estos.
3. En Vercel > Add New > Project, importa el repositorio. Framework: Vite; Root Directory: carpeta con package.json; Build: npm run build; Output: dist; Install: npm ci; Node 22.x o una versión compatible. No necesita variables de entorno.
4. Deploy. Comprueba los juegos y reportes en el dominio definitivo. Comparte ese enlace con el equipo, no hagas push al main de UDIPSAI. La integración posterior debe revisarla el responsable del proyecto.

## Datos y respaldos

El almacenamiento se separa por navegador, perfil de navegador y origen (protocolo/dominio/puerto). F5 y cerrar normalmente conservan los datos, pero cambiar de dominio, usar otro navegador o borrar datos puede dejarlos inaccesibles. La contraseña de demostración es fija e idéntica en todos los navegadores (no se crea ni se cambia desde el panel). No protege contra personas que inspeccionen el código cliente o el almacenamiento; no es una credencial real. La sesión dura hasta cuatro horas en la pestaña. No usar incógnito ni guardar información identificable de niños. Evitar editar simultáneamente desde varias pestañas. No hay sincronización. Descargar Excel y JSON regularmente; el Excel no permite restaurar automáticamente los perfiles. Los JSON pueden restaurarse desde Datos y seguridad. Si vienes del servidor original, exporta su respaldo JSON e impórtalo en la versión web, manualmente, usando el navegador y dominio correctos. La restauración conserva una copia previa local que se puede descargar.

## Verificación

`npm test` ejecuta las pruebas de reglas y almacenamiento local. `npm run build` compila TypeScript y Vite. Los archivos HISTORICO_* describen la versión anterior con servidor, no la versión web. Los reportes conservan los criterios pedagógicos originales (no diagnósticos clínicos). Consultar docs/REPORTES_PEDAGOGICOS.md.
