import { Link } from 'react-router-dom';

const PASOS = [
  { titulo: 'Acceder al panel docente', texto: 'En el menú superior, pulsa Docente e ingresa la contraseña. Si no dispones de ella, solicítala al encargado de la plataforma. No necesitas crear una contraseña.' },
  { titulo: 'Crear y seleccionar al estudiante', texto: 'En Docente → Estudiantes, pulsa Nuevo perfil. Completa un apodo no identificable, la edad (opcional) y el avatar; guarda. Vuelve a Juegos y pulsa el perfil de la esquina superior derecha para elegir al estudiante correcto.' },
  { titulo: 'Elegir un juego y su dificultad', texto: 'En Juegos encontrarás nueve actividades. Desliza la página o filtra por edad (3–5, 6–8 o 9–12 años). Abre un juego, elige el tema si está disponible y uno de los cuatro niveles. Empieza con el nivel 1 y aumenta según el desempeño.' },
  { titulo: 'Acompañar la actividad', texto: 'Pulsa el altavoz para escuchar las instrucciones o Cómo jugar para leerlas. Practicar permite ensayar sin registrar resultados. Pulsa Empezar para una partida registrada. La voz orienta durante el juego; cuando corresponda, selecciona la respuesta y pulsa Comprobar. En Memorama, las parejas se verifican automáticamente.' },
  { titulo: 'Ajustar la experiencia', texto: 'Desde el engranaje puedes adaptar voz, volumen, tamaño de letra, contraste y tiempo de observación. Usa la pausa o las pistas cuando haga falta. No hay límite de tiempo para responder. Las edades son orientativas: valora el esfuerzo, no la rapidez.' },
  { titulo: 'Consultar los avances', texto: 'Al terminar un nivel, la plataforma registra automáticamente la partida si hay un perfil seleccionado y no es una práctica. En Progreso, revisa el historial del estudiante. En Docente → Estudiantes, pulsa su nombre para consultar sus partidas.' },
  { titulo: 'Generar y descargar reportes Excel', texto: 'En Docente → Estudiantes, pulsa Excel general para descargar los resultados de todos los perfiles. Para un reporte individual, pulsa el icono de descarga junto al estudiante. Abre el Excel para revisar el desempeño por juego y condiciones comparables, la evolución, los errores, las pistas y las recomendaciones de refuerzo. Consulta la hoja Criterios para interpretar los indicadores y usa Seguimiento en el reporte individual para anotar tus observaciones.' },
  { titulo: 'Proteger y respaldar los datos', texto: 'En Docente → Datos y seguridad, pulsa Descargar respaldo para guardar una copia JSON. Los datos solo existen en este navegador y dominio. Conserva el archivo en un lugar seguro; no ingreses datos sensibles. Usa Restaurar solo si necesitas recuperar una copia, porque reemplaza los datos actuales. Cierra la sesión docente al terminar.' },
];
export function Guia() {
  return (
    <section className="pagina-guia guia-docente">
      <header className="bienvenida"><div><p className="sobrelinea">MANUAL DE USO</p><h1>Guía para el docente</h1><p>Aprende a preparar una sesión, acompañar a los estudiantes y consultar sus resultados.</p></div></header>
      <div className="guia-pasos">
        {PASOS.map((paso, i) => <article className="guia-paso" key={paso.titulo}><span className="guia-numero">{i + 1}</span><div><h2>{paso.titulo}</h2><p>{paso.texto}</p></div></article>)}
      </div>
      <aside className="guia-nota"><strong>Recuerda:</strong> los juegos apoyan el aprendizaje; sus resultados no constituyen una evaluación clínica. Las partidas de invitado y las prácticas no se guardan.</aside>
      <div className="acciones"><Link className="boton principal" to="/docente">Ir al panel docente</Link><Link className="boton secundario" to="/">Ver los juegos</Link></div>
    </section>
  );
}
