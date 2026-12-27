import { Link } from 'react-router-dom';
import { Download, Settings, Volume2, Pause, UserCircle, Edit3 } from 'lucide-react';

export function Guia({ abrirAjustes }: { abrirAjustes: () => void }) {
  const pasos = [
    {
      titulo: 'Acceder al panel docente',
      puntos: [
        <>En el menú superior, selecciona <strong>Docente</strong>. El panel se abre directamente, sin solicitar contraseña.</>,
        <>En la pestaña <strong>Estudiantes</strong>, puedes crear o editar perfiles y descargar informes.</>,
        <>Usa <strong>Datos y seguridad</strong> para respaldar o recuperar los registros. El acceso es local y no está protegido por autenticación.</>,
      ],
    },
    {
      titulo: 'Crear y seleccionar al estudiante',
      puntos: [
        <>En <strong>Docente → Estudiantes</strong>, pulsa <strong>Nuevo perfil</strong>.</>,
        <>Escribe un apodo no identificable, añade la edad (opcional, de 3 a 18 años) y selecciona un avatar. Pulsa <strong>Guardar perfil</strong>.</>,
        <>Para editar un perfil existente, pulsa el icono del lápiz <Edit3 className="guia-icono" aria-label="Editar" /> junto a su nombre.</>,
        <>Vuelve a <strong>Juegos</strong>, pulsa el perfil <UserCircle className="guia-icono" aria-label="Perfil" /> en la esquina superior derecha y selecciona al estudiante.</>,
        <>Si eliges <strong>Invitado</strong>, puedes jugar sin guardar resultados.</>,
      ],
    },
    {
      titulo: 'Elegir un juego y su dificultad',
      puntos: [
        <>En <strong>Juegos</strong>, encontrarás nueve actividades. Filtra por edad (3–5, 6–8 o 9–12 años), o selecciona <strong>Todos</strong>.</>,
        <>Pulsa la tarjeta de la actividad que quieras realizar. Lee su descripción y abre <strong>¿Cómo jugar?</strong> para consultar las instrucciones.</>,
        <>Si el juego ofrece la opción, selecciona el tema (dibujos, vocales, números o matemáticas) y la forma de jugar.</>,
        <>Escoge uno de los cuatro niveles. Empieza por el nivel 1 y aumenta la dificultad de acuerdo con el desempeño del estudiante.</>,
      ],
    },
    {
      titulo: 'Acompañar la actividad',
      puntos: [
        <>Pulsa el altavoz <Volume2 className="guia-icono" aria-label="Escuchar" /> para escuchar las instrucciones, o <strong>¿Cómo jugar?</strong> para leerlas paso a paso.</>,
        <>Pulsa <strong>Practicar</strong> para ensayar sin guardar resultados (una ronda de nivel 1 o dos parejas en Memorama).</>,
        <>Cuando el estudiante esté listo, pulsa <strong>Empezar</strong>. Si hay una fase de observación, memoriza los elementos antes de pulsar <strong>Ya lo recuerdo</strong> o de que termine el tiempo de observación.</>,
        <>Selecciona la respuesta y pulsa <strong>Comprobar</strong>. En Memorama, las parejas se verifican automáticamente al descubrir dos tarjetas.</>,
        <>Si necesitas ayuda, pulsa <strong>Volver a mirar</strong>, <strong>Una pista</strong> o <strong>Ver una pista</strong> en Memorama. Usa el botón de pausa <Pause className="guia-icono" aria-label="Pausa" /> para descansar.</>,
        <>Completa todas las rondas o parejas y pulsa <strong>Ver resultado</strong>. No hay un límite de tiempo para responder: valora el esfuerzo, no la rapidez.</>,
      ],
    },
    {
      titulo: 'Ajustar la experiencia',
      icono: <Settings className="guia-icono-ajustes" aria-hidden="true" />,
      puntos: [
        <>El icono de engranaje <Settings className="guia-icono" aria-label="Engranaje de ajustes" /> abre <strong>Configuración</strong>. Está en la parte superior de la plataforma y en la barra de cada juego.</>,
        <><strong>Audio:</strong> activa o desactiva la voz automática, la música y los efectos; ajusta su volumen y la velocidad de lectura. Puedes probar la voz y los aplausos.</>,
        <><strong>Pantalla:</strong> modifica el tamaño de las letras, el brillo visual y el contraste (normal, oscuro o alto).</>,
        <><strong>Acceso:</strong> activa la lectura de elementos señalados, el resaltado de botones y la reducción de animaciones. Cambia el tiempo de observación a normal, más tiempo o manual.</>,
        <>Los cambios se aplican al momento y se guardan para el estudiante seleccionado. Cierra la ventana para continuar.</>,
      ],
      accion: <button className="boton secundario guia-accion" onClick={abrirAjustes}><Settings /> Abrir ajustes</button>,
    },
    {
      titulo: 'Consultar los avances',
      puntos: [
        <>Al terminar una partida, pulsa <strong>Ver resultado</strong> y espera a que aparezca <strong>Guardado</strong>. Solo se registran partidas completas de un perfil seleccionado (no prácticas).</>,
        <>En el menú superior, entra en <strong>Progreso</strong> para ver el historial, las partidas completadas, los errores y las ayudas.</>,
        <>Usa <strong>Filtrar juego</strong> para revisar una actividad en particular.</>,
        <>En <strong>Docente → Estudiantes</strong>, pulsa el nombre del estudiante para consultar un resumen de sus partidas por juego.</>,
      ],
    },
    {
      titulo: 'Generar y descargar reportes Excel',
      puntos: [
        <>Abre <strong>Docente → Estudiantes</strong>.</>,
        <>Para un informe general, pulsa <strong>Excel general</strong>. Para uno individual, pulsa el icono de descarga <Download className="guia-icono" aria-label="Descargar" /> junto al nombre del estudiante.</>,
        <>Abre el archivo .xlsx descargado. Revisa el desempeño por juego, nivel, tema, modalidad y condiciones de observación, además de los errores y las ayudas.</>,
        <>Consulta la hoja <strong>Criterios</strong> para entender los indicadores y la hoja <strong>Seguimiento</strong> del reporte individual para anotar tus observaciones.</>,
        <>Usa los informes como apoyo pedagógico, no como diagnóstico clínico.</>,
      ],
    },
    {
      titulo: 'Proteger y respaldar los datos',
      puntos: [
        <>En <strong>Docente → Datos y seguridad</strong>, pulsa <strong>Descargar respaldo</strong> para guardar un archivo JSON con los perfiles y resultados.</>,
        <>Conserva el archivo en un lugar seguro. Los datos existen únicamente en este navegador y dominio, y el panel docente tiene acceso directo; no ingreses información sensible ni identificable.</>,
        <>Para recuperar una copia, selecciona el archivo JSON en <strong>Restaurar copia (JSON)</strong>, pulsa <strong>Restaurar</strong> y confirma. Esta operación reemplaza los datos actuales; descarga siempre un respaldo antes de hacerlo.</>,
        <>En caso de una restauración, puedes descargar la copia anterior con la opción correspondiente. Los archivos Excel son informes, no copias restaurables.</>,
      ],
    },
  ];
  return (
    <section className="pagina-guia guia-docente">
      <header className="bienvenida">
        <div>
          <p className="sobrelinea">MANUAL DE USO</p>
          <h1>Guía para el docente</h1>
          <p>Sigue estos pasos para preparar una sesión, acompañar al estudiante y consultar sus resultados.</p>
        </div>
      </header>
      <div className="guia-pasos">
        {pasos.map((paso, i) => (
          <article className="guia-paso" key={paso.titulo}>
            <span className="guia-numero">{i + 1}</span>
            <div className="guia-paso-contenido">
              <h2>{paso.icono}{paso.titulo}</h2>
              <ul className="guia-viñetas">
                {paso.puntos.map((punto, n) => <li key={n}>{punto}</li>)}
              </ul>
              {paso.accion}
            </div>
          </article>
        ))}
      </div>
      <aside className="guia-nota">
        <strong>Recuerda:</strong> las edades son orientativas. Adapta cada actividad a las necesidades del estudiante. Las partidas de invitado y las prácticas no se guardan.
      </aside>
      <div className="acciones">
        <Link className="boton principal" to="/docente">Ir al panel docente</Link>
        <Link className="boton secundario" to="/">Ver los juegos</Link>
      </div>
    </section>
  );
}
