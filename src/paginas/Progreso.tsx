import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAplicacion } from '../app/Contexto';
import { JUEGOS, buscarJuego } from '../datos/catalogo';
import { Paginador } from '../compartido/Paginador';
import { useCapacidad } from '../compartido/useCapacidad';
export function Progreso() {
  const { perfil, resultados } = useAplicacion();
  const [juego, setJuego] = useState('todos'),
    [pagina, setPagina] = useState(0);
  const cantidad = useCapacidad(5, 3, 2);
  const filtrados = resultados.filter((r) => juego === 'todos' || r.juego === juego);
  const total = Math.max(1, Math.ceil(filtrados.length / cantidad)),
    p = Math.min(pagina, total - 1);
  return (
    <section className="pagina-progreso">
      <header>
        <h1>{perfil ? 'Progreso de ' + perfil.nombre : 'Mi progreso'}</h1>
        <p>
          {perfil
            ? 'Cada partida es una oportunidad para aprender.'
            : 'Selecciona un perfil para ver su historial.'}
        </p>
      </header>
      <div className="metricas-resultado">
        <div>
          <strong>{resultados.length}</strong>
          <span>Partidas</span>
        </div>
        <div>
          <strong>{new Set(resultados.map((r) => r.juego)).size}/9</strong>
          <span>Juegos</span>
        </div>
        <div>
          <strong>
            {resultados.length ? Math.max(...resultados.map((r) => r.nivel)) : '—'}
          </strong>
          <span>Nivel máximo</span>
        </div>
      </div>
      <label>
        Filtrar juego
        <select
          value={juego}
          onChange={(e) => {
            setJuego(e.target.value);
            setPagina(0);
          }}
        >
          <option value="todos">Todos</option>
          {JUEGOS.map((j) => (
            <option key={j.id} value={j.id}>
              {j.nombre}
            </option>
          ))}
        </select>
      </label>
      <div className="lista-resultados">
        {filtrados.slice(p * cantidad, (p + 1) * cantidad).map((r) => (
          <article className="fila-resultado" key={r.id}>
            <div>
              <b>{buscarJuego(r.juego)?.nombre}</b>
              <small>
                Nivel {r.nivel} · {new Date(r.fecha).toLocaleDateString('es-EC')}
              </small>
            </div>
            <span>
              {r.aciertos}/{r.total} <small>completados</small>
            </span>
            <span>
              {r.errores} <small>errores</small>
            </span>
            <span>
              {r.ayudas} <small>ayudas</small>
            </span>
          </article>
        ))}
        {!filtrados.length && (
          <div className="estado-vacio">
            <h2>No hay partidas registradas</h2>
            <Link className="boton principal" to="/">
              Elegir un juego
            </Link>
          </div>
        )}
      </div>
      <Paginador pagina={p} total={total} cambiar={setPagina} />
      <small>Resultados de actividades educativas; no constituyen una evaluación clínica.</small>
    </section>
  );
}
