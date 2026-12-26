import { Link, useSearchParams } from 'react-router-dom';
import { Play, BookOpen } from 'lucide-react';
import { JUEGOS } from '../datos/catalogo';
import { PortadaJuego } from '../recursos/Ilustracion';
import { leerCatalogo, parametrosCatalogo } from '../datos/navegacionCatalogo';
import { useAplicacion } from '../app/Contexto';
export function Inicio() {
  const { perfil, resultados, ajustes } = useAplicacion();
  const [parametros, actualizarParametros] = useSearchParams();
  const { edad } = leerCatalogo(parametros);
  const juegos = JUEGOS.filter((j) => edad === 'todas' || j.edad === edad);
  return (
    <section className="pagina-inicio">
      <header className="bienvenida">
        <div>
          <p className="sobrelinea">APRENDE A TU RITMO</p>
          <h1>{perfil ? '¡Hola, ' + perfil.nombre + '!' : '¿A qué jugamos hoy?'}</h1>
          <p>Elige una aventura y descubre algo nuevo.</p>
        </div>
        <div className="bienvenida-icono">
          <BookOpen size={38} />
        </div>
      </header>
      <div className="barra-catalogo">
        <h2>
          Los juegos <span>{juegos.length}</span>
        </h2>
        <div className="segmentos filtros" aria-label="Edad orientativa">
          {(['todas', '3-5', '6-8', '9-12'] as const).map((e) => (
            <button
              key={e}
              aria-pressed={edad === e}
              onClick={() => {
                actualizarParametros(parametrosCatalogo(e, 0), { replace: true });
              }}
            >
              {e === 'todas' ? 'Todos' : e.replace('-', '–') + ' años'}
            </button>
          ))}
        </div>
      </div>
      <div className="catalogo-juegos" data-texto-amplio={ajustes.texto >= 135}>
        {juegos.map((j) => (
          <Link
            className={'tarjeta-juego tono-' + j.color}
            key={j.id}
            to={'/jugar/' + j.id + '?' + parametrosCatalogo(edad, 0)}
          >
            <div className="portada-juego">
              <PortadaJuego juego={j.id} />
              <span className="edad-juego">{j.edad.replace('-', '–')}</span>
            </div>
            <div className="texto-tarjeta">
              <small>{j.habilidad}</small>
              <h3>{j.nombre}</h3>
              <p>{j.descripcion}</p>
              <div className="pie-tarjeta">
                <span>
                  <Play size={17} fill="currentColor" /> Jugar
                </span>
                <small>
                  {resultados.some((r) => r.juego === j.id)
                    ? '✓ Explorado'
                    : '4 niveles'}
                </small>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
