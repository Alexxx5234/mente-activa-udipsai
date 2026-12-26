import { Figura, NOMBRES_FIGURAS } from '../recursos/Ilustracion';
import { Check, X } from 'lucide-react';
import type { FiguraId } from '../recursos/Ilustracion';
import type { Forma, Escena, Ronda } from './tipos';

interface Propiedades {
  ronda: Ronda;
  observando: boolean;
  respuesta: string[];
  elegir: (valor: string) => void;
  bloqueado: boolean;
  transcurrido: number;
  factorTiempo: number;
  evaluacion: 'ninguna' | 'correcta' | 'incorrecta';
}

export function DibujoForma({ forma }: { forma: Forma }) {
  const colores = { rojo: '#c84d40', azul: '#2978a2', amarillo: '#e4b744' };
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g fill={colores[forma.color]} stroke="#263e36" strokeWidth="3">
        {forma.forma === 'circulo' && <circle cx="50" cy="50" r="34" />}
        {forma.forma === 'cuadrado' && (
          <rect x="18" y="18" width="64" height="64" rx="7" />
        )}
        {forma.forma === 'triangulo' && <path d="M50 13 90 83H10Z" />}
      </g>
      <path d="M40 45h20" stroke="white" strokeWidth="5" strokeLinecap="round" />
      {forma.color === 'azul' && <circle cx="50" cy="61" r="4" fill="white" />}
      {forma.color === 'amarillo' && (
        <path d="M40 60h20" stroke="white" strokeWidth="5" strokeLinecap="round" />
      )}
    </svg>
  );
}

const nombreForma = (f: Forma) =>
  `${
    f.forma === 'circulo'
      ? 'círculo'
      : f.forma === 'triangulo'
        ? 'triángulo'
        : 'cuadrado'
  } ${f.color}`;

function DibujoEscena({ escena }: { escena: Escena }) {
  const p = escena.paso;
  if (escena.historia === 'De oruga a mariposa') {
    return (
      <svg viewBox="0 0 140 100" aria-hidden="true">
        <path d="M15 80Q80 8 125 62Q77 115 15 80" fill="#a8bd72" />
        <path d="M22 81 115 61" stroke="#54744c" strokeWidth="3" />
        {p === 0 && (
          <ellipse
            cx="66"
            cy="61"
            rx="10"
            ry="14"
            fill="#fff7df"
            stroke="#456343"
            strokeWidth="2"
          />
        )}
        {p >= 1 && p <= 3 && (
          <g fill="#e3b850" stroke="#49674a" strokeWidth="2">
            {Array.from({ length: p + 2 }, (_, i) => (
              <circle key={i} cx={36 + i * 13} cy={65 - Math.sin(i) * 5} r={10} />
            ))}
            <circle cx="38" cy="61" r="2" fill="#263e36" />
          </g>
        )}
        {p === 4 && (
          <path
            d="M70 20Q43 38 63 76Q88 63 80 35Z"
            fill="#d5a55d"
            stroke="#6c593a"
            strokeWidth="3"
          />
        )}
        {p === 5 && (
          <g fill="#d66c4e" stroke="#6f493a" strokeWidth="2">
            <ellipse cx="51" cy="41" rx="20" ry="24" transform="rotate(-30 51 41)" />
            <ellipse cx="89" cy="41" rx="20" ry="24" transform="rotate(30 89 41)" />
            <ellipse cx="54" cy="69" rx="16" ry="17" />
            <ellipse cx="86" cy="69" rx="16" ry="17" />
            <path
              d="M70 30V80M70 35 62 22M70 35 78 22"
              fill="none"
              stroke="#263e36"
              strokeWidth="4"
            />
          </g>
        )}
      </svg>
    );
  }
  const arbol = escena.historia === 'Una manzana crece';
  return (
    <svg viewBox="0 0 140 100" aria-hidden="true">
      <ellipse cx="70" cy="91" rx="43" ry="5" fill="#263e3615" />
      <path d="M39 63H101L93 90H47Z" fill="#ce7559" stroke="#7d493d" strokeWidth="2" />
      <rect x="35" y="59" width="70" height="10" rx="3" fill="#e58f70" />
      {p > 0 && <ellipse cx="70" cy="61" rx="29" ry="4" fill="#6c513b" />}
      {((!arbol && p === 2) || (arbol && p === 0)) && (
        <ellipse cx="70" cy="46" rx="5" ry="8" fill="#80603b" />
      )}
      {!arbol && p === 3 && (
        <g fill="#438ba1">
          <path d="M55 20Q43 40 55 40Q67 40 55 20M75 29Q63 49 75 49Q87 49 75 29" />
        </g>
      )}
      {(arbol ? p >= 1 : p >= 4) && (
        <g stroke="#466d45" strokeWidth="4">
          <path d="M70 60V30" />
          <path
            d="M70 47Q42 47 49 31Q67 31 70 47M71 41Q96 37 92 24Q73 23 71 41"
            fill="#84a86b"
          />
        </g>
      )}
      {arbol && p >= 2 && (
        <>
          <path d="M70 62V26" stroke="#8a6545" strokeWidth="7" />
          <path
            d="M41 30Q35 6 61 8Q80 -3 93 15Q116 27 98 43Q57 58 41 30"
            fill="#799967"
            stroke="#466d45"
            strokeWidth="2"
          />
        </>
      )}
      {!arbol && p === 5 && (
        <g fill="#e4b746" stroke="#b68c39">
          <circle cx="70" cy="17" r="9" />
          <circle cx="58" cy="25" r="9" />
          <circle cx="82" cy="25" r="9" />
          <circle cx="63" cy="38" r="9" />
          <circle cx="77" cy="38" r="9" />
          <circle cx="70" cy="27" r="8" fill="#88533d" />
        </g>
      )}
      {arbol && p === 3 && (
        <g fill="#fae4db">
          <circle cx="54" cy="25" r="5" />
          <circle cx="85" cy="30" r="5" />
        </g>
      )}
      {arbol && p >= 4 && (
        <g fill="#cc5343">
          <circle cx="54" cy="25" r="7" />
          <circle cx="85" cy="30" r="7" />
          {p === 5 && <circle cx="112" cy="75" r="10" />}
        </g>
      )}
    </svg>
  );
}

export function TableroRonda(p: Propiedades) {
  const c = p.ronda.contenido;
  const seleccionado = (valor: string) => p.respuesta.includes(valor);
  const marca = (valor: string) =>
    seleccionado(valor) && (
      <span className="marca-elegida" aria-hidden="true">
        {p.evaluacion === 'correcta' ? (
          <Check />
        ) : p.evaluacion === 'incorrecta' ? (
          <X />
        ) : (
          '•'
        )}
      </span>
    );
  const figura = (id: FiguraId, valor: string, extra = '') => (
    <button
      key={valor}
      className={`ficha ${extra}`}
      disabled={p.bloqueado}
      aria-pressed={seleccionado(valor)}
      aria-label={
        Number.isInteger(Number(valor))
          ? `${NOMBRES_FIGURAS[id]}, opción ${Number(valor) + 1}`
          : `Elegir ${NOMBRES_FIGURAS[id]}`
      }
      onClick={() => p.elegir(valor)}
    >
      <Figura id={id} />
      <span>{NOMBRES_FIGURAS[id]}</span>
      {marca(valor)}
    </button>
  );

  if (c.tipo === 'imagen')
    return (
      <>
        <div className="bandeja-dibujos" aria-label="Elementos para recordar">
          {c.figuras.map((id) => (
            <div className="dibujo-observado" key={id}>
              {!p.observando && p.ronda.objetivo.includes(id) ? (
                <span className="interrogacion" aria-label="Dibujo escondido">
                  ?
                </span>
              ) : (
                <>
                  <Figura id={id} />
                  <span>{NOMBRES_FIGURAS[id]}</span>
                </>
              )}
            </div>
          ))}
        </div>
        {!p.observando && (
          <div
            className="opciones-figuras"
            data-cantidad={c.opciones.length}
            aria-label="Opciones"
          >
            {c.opciones.map((id) => figura(id, id))}
          </div>
        )}
      </>
    );

  if (c.tipo === 'animal')
    return (
      <>
        <div className="modelo-animal">
          Busca <Figura id={c.animal} tamano={64} />
          <strong>{NOMBRES_FIGURAS[c.animal]}</strong>
        </div>
        <div className="tablero-animales" data-cantidad={c.tablero.length}>
          {c.tablero.map((id, i) => figura(id, String(i)))}
        </div>
      </>
    );

  if (c.tipo === 'formas')
    return (
      <>
        <div className="modelo-forma">
          <div>
            <DibujoForma forma={c.modelo} />
          </div>
          <p>
            {c.criterio === 'forma'
              ? 'Misma forma'
              : c.criterio === 'color'
                ? 'Mismo color'
                : c.criterio === 'distintos'
                  ? 'Evita esta forma y este color'
                  : 'Misma forma y color'}
            <strong>
              {c.criterio === 'forma'
                ? nombreForma(c.modelo).split(' ')[0]
                : c.criterio === 'color'
                  ? c.modelo.color
                  : nombreForma(c.modelo)}
            </strong>
          </p>
        </div>
        <div className="tablero-formas" data-cantidad={c.figuras.length}>
          {c.figuras.map((f) => (
            <button
              className="ficha ficha-forma"
              key={f.id}
              disabled={p.bloqueado}
              aria-pressed={seleccionado(f.id)}
              aria-label={`${nombreForma(f)}, figura ${+f.id + 1}`}
              onClick={() => p.elegir(f.id)}
            >
              <DibujoForma forma={f} />
              <span>{nombreForma(f)}</span>
              {marca(f.id)}
            </button>
          ))}
        </div>
        <p className="seleccion-contador" aria-live="polite">
          Elige una figura
        </p>
      </>
    );

  if (c.tipo === 'secuencia') {
    const turno = Math.min(
      c.numeros.length - 1,
      Math.floor(p.transcurrido / (1200 * p.factorTiempo)),
    );
    return (
      <div className="secuencia-grande" aria-label="Secuencia">
        {c.numeros.map((n, i) => (
          <div
            className="casilla-numero"
            data-elegida={!p.observando && p.respuesta[i] !== undefined}
            key={i}
          >
            {p.observando && (c.modo !== 'paso' || i === turno)
              ? n
              : !p.observando
                ? (p.respuesta[i] ?? '·')
                : '·'}
          </div>
        ))}
      </div>
    );
  }

  if (c.tipo === 'historia') {
    const escenas = p.observando ? c.escenas : c.mezcladas;
    return (
      <>
        <p className="nombre-historia">{c.escenas[0].historia}</p>
        <div className="escenas-historia">
          {escenas.map((e, i) => (
            <button
              className="escena"
              key={e.id}
              disabled={p.bloqueado || seleccionado(e.id)}
              aria-label={e.texto}
              aria-pressed={seleccionado(e.id)}
              onClick={() => p.elegir(e.id)}
            >
              <DibujoEscena escena={e} />
              <span>{e.texto}</span>
              {(p.observando || seleccionado(e.id)) && (
                <b className="orden-escena">
                  {p.observando ? i + 1 : p.respuesta.indexOf(e.id) + 1}
                </b>
              )}
            </button>
          ))}
        </div>
        {!p.observando && (
          <ol className="orden-elegido" aria-label="Tu historia">
            {p.respuesta.map((id, i) => (
              <li key={id}>
                <b>{i + 1}</b>
                {c.escenas.find((e) => e.id === id)?.texto}
              </li>
            ))}
          </ol>
        )}
      </>
    );
  }

  if (c.tipo === 'codigo')
    return (
      <>
        {p.observando ? (
          <div className="claves-codigo" aria-label="Clave del código">
            {c.claves.map((id, i) => (
              <div key={id}>
                <Figura id={id} />
                <span>{NOMBRES_FIGURAS[id]}</span>
                <b>= {i + 1}</b>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="mensaje-codigo" aria-label="Mensaje por descifrar">
              {c.mensaje.map((id, i) => (
                <div key={i} data-elegida={p.respuesta[i] !== undefined}>
                  <Figura id={id} tamano={64} />
                  <span>{NOMBRES_FIGURAS[id]}</span>
                  <b>{p.respuesta[i] ?? '·'}</b>
                </div>
              ))}
            </div>
          </>
        )}
      </>
    );

  if (c.tipo === 'detective')
    return (
      <div
        className="estanteria"
        style={{ gridTemplateColumns: `repeat(${c.columnas}, 1fr)` }}
        aria-label={
          p.observando ? 'El taller antes del cambio' : 'El taller después del cambio'
        }
      >
        {(p.observando ? c.antes : c.despues).map((id, i) => figura(id, String(i)))}
      </div>
    );

  if (c.tipo === 'ruta')
    return (
      <div
        className="mapa-ruta"
        style={{ gridTemplateColumns: `repeat(${c.lado}, 1fr)` }}
        aria-label="Mapa del recorrido"
      >
        {Array.from({ length: c.lado * c.lado }, (_, i) => {
          const orden = (p.observando ? c.recorrido : p.respuesta).indexOf(String(i));
          return (
            <button
              key={i}
              className="casilla-ruta"
              aria-pressed={orden >= 0}
              disabled={p.bloqueado || (!p.observando && orden >= 0)}
              aria-label={`Fila ${Math.floor(i / c.lado) + 1}, columna ${(i % c.lado) + 1}`}
              onClick={() => p.elegir(String(i))}
            >
              {orden >= 0 ? <span>{orden + 1}</span> : <span className="punto-mapa" />}
            </button>
          );
        })}
      </div>
    );
}
