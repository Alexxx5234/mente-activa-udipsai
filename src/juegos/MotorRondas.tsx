import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Check, Eye, Undo2, Volume2 } from 'lucide-react';
import { useAplicacion } from '../app/Contexto';
import { mismasRespuestas } from '../compartido/azar';
import { useTemporizador } from '../compartido/useTemporizador';
import { anunciar, celebrar, escuchar, reproducirEfecto } from '../servicios/audio';
import { NOMBRES_FIGURAS } from '../recursos/Ilustracion';
import type { FiguraId } from '../recursos/Ilustracion';
import { TableroRonda } from './TableroRonda';
import type { DefinicionRondas, Ronda } from './tipos';
import { narrarRonda } from './narracion';
import type { Balance, Modo, Nivel, Tema } from '../modelo/tipos';

function describirSeleccion(ronda: Ronda, valor: string, indice: number) {
  const contenido = ronda.contenido;
  if (contenido.tipo === 'imagen') return NOMBRES_FIGURAS[valor as FiguraId] ?? valor;
  if (contenido.tipo === 'animal') {
    const figura = contenido.tablero[Number(valor)];
    return figura ? NOMBRES_FIGURAS[figura] : `opción ${Number(valor) + 1}`;
  }
  if (contenido.tipo === 'formas') {
    const forma = contenido.figuras.find((figura) => figura.id === valor);
    if (!forma) return 'figura';
    const nombre =
      forma.forma === 'circulo'
        ? 'círculo'
        : forma.forma === 'triangulo'
          ? 'triángulo'
          : 'cuadrado';
    return `${nombre} ${forma.color}`;
  }
  if (contenido.tipo === 'secuencia') return `número ${valor}`;
  if (contenido.tipo === 'historia') {
    return contenido.escenas.find((escena) => escena.id === valor)?.texto ?? 'escena';
  }
  if (contenido.tipo === 'codigo') {
    const figura = contenido.mensaje[indice];
    return figura ? `${NOMBRES_FIGURAS[figura]}: número ${valor}` : `número ${valor}`;
  }
  if (contenido.tipo === 'detective') return `casilla ${Number(valor) + 1}`;
  return `casilla ${Number(valor) + 1}`;
}

interface Propiedades {
  definicion: DefinicionRondas;
  nivel: Nivel;
  modo: Modo;
  tema: Tema;
  practica: boolean;
  pausado: boolean;
  alFinalizar: (balance: Balance) => void;
}

export function MotorRondas(p: Propiedades) {
  const { ajustes } = useAplicacion();
  const [ronda, establecerRonda] = useState(() =>
    p.definicion.crear(p.nivel, p.modo, Math.random, p.tema),
  );
  const [fase, establecerFase] = useState<'observar' | 'responder' | 'acierto'>(
    ronda.observacionMs > 0 ? 'observar' : 'responder',
  );
  const [numero, establecerNumero] = useState(1);
  const [respuesta, establecerRespuesta] = useState<string[]>([]);
  const [errores, establecerErrores] = useState(0);
  const [ayudas, establecerAyudas] = useState(0);
  const [primera, establecerPrimera] = useState(0);
  const [limpia, establecerLimpia] = useState(true);
  const [mensaje, establecerMensaje] = useState('');
  const [evaluacion, establecerEvaluacion] = useState<
    'ninguna' | 'correcta' | 'incorrecta'
  >('ninguna');
  const [reloj, establecerReloj] = useState(0);
  const [leyendo, setLeyendo] = useState(false);
  const total = p.practica ? 1 : p.definicion.rondas;
  const factor = ajustes.observacion === 'amplia' ? 2 : 1;
  const manual = p.practica || ajustes.observacion === 'manual';
  const observando = fase === 'observar';
  const bloqueado = fase !== 'responder' || p.pausado;
  const ocultar = () => {
    establecerFase('responder');
    establecerMensaje('');
    establecerEvaluacion('ninguna');
  };
  const transcurrido = useTemporizador(
    observando && !p.pausado && !leyendo,
    reloj,
    manual ? 0 : ronda.observacionMs * factor,
    ocultar,
  );
  const numerico =
    ronda.contenido.tipo === 'codigo' || ronda.contenido.tipo === 'secuencia';
  const maxNumero =
    ronda.contenido.tipo === 'codigo' ? ronda.contenido.claves.length : 9;
  const turno =
    ronda.contenido.tipo === 'secuencia' && ronda.contenido.modo === 'paso'
      ? Math.min(
          ronda.contenido.numeros.length - 1,
          Math.floor(transcurrido / (1200 * factor)),
        )
      : 0;
  useEffect(() => {
    if (p.pausado || fase === 'acierto' || !ajustes.voz) {
      setLeyendo(false);
      return;
    }
    let vigente = true;
    setLeyendo(observando);
    const texto = narrarRonda(ronda, observando, turno) + (observando
      ? (manual && (ronda.contenido.tipo !== 'secuencia' || ronda.contenido.modo !== 'paso' || turno === ronda.contenido.numeros.length - 1) ? ' Cuando estés listo, pulsa el botón verde Ya lo recuerdo.' : '')
      : ' Selecciona tu respuesta y pulsa el botón verde Comprobar.');
    void anunciar(texto, { reemplazar: true }).finally(
      () => {
        if (vigente) setLeyendo(false);
      },
    );
    return () => {
      vigente = false;
    };
  }, [ronda, fase, observando, turno, p.pausado, ajustes.voz, reloj, manual]);
  const listoPaso =
    ronda.contenido.tipo !== 'secuencia' ||
    ronda.contenido.modo !== 'paso' ||
    transcurrido >= (ronda.contenido.numeros.length - 1) * 1200 * factor;

  const elegir = useCallback(
    (valor: string) => {
      if (bloqueado) return;
      establecerMensaje('');
      establecerEvaluacion('ninguna');
      const anterior = respuesta;
      let siguiente = anterior;
      let agregado: string | undefined;
      let quitado: string | undefined;
      if (ronda.orden) {
        if (anterior.length < ronda.objetivo.length) {
          siguiente = [...anterior, valor];
          agregado = valor;
        }
      } else if (anterior.includes(valor)) {
        siguiente = anterior.filter((v) => v !== valor);
        quitado = valor;
      } else if (ronda.objetivo.length === 1) {
        siguiente = [valor];
        agregado = valor;
      } else {
        siguiente = [...anterior, valor];
        agregado = valor;
      }
      establecerRespuesta(siguiente);
      const indicacion = siguiente.length >= ronda.objetivo.length
        ? ' Pulsa el botón verde Comprobar para revisar tu respuesta.'
        : ' Continúa seleccionando los elementos que faltan.';
      if (ajustes.voz && agregado) {
        void anunciar(`Elegiste ${describirSeleccion(ronda, agregado, Math.max(0, siguiente.length - 1))}.` + indicacion, { reemplazar: true });
      } else if (ajustes.voz && quitado) {
        void anunciar(`Quitaste ${describirSeleccion(ronda, quitado, Math.max(0, anterior.indexOf(quitado)))}.` + indicacion, { reemplazar: true });
      }
    },
    [bloqueado, ajustes.voz, respuesta, ronda],
  );

  useEffect(() => {
    if (!numerico || bloqueado) return;
    const tecla = (evento: KeyboardEvent) => {
      if (
        evento.repeat ||
        (evento.target as HTMLElement).matches('input,select,textarea')
      )
        return;
      if (/^[1-9]$/.test(evento.key) && +evento.key <= maxNumero) {
        elegir(evento.key);
      }
      if (evento.key === 'Backspace') {
        evento.preventDefault();
        establecerMensaje('');
        establecerEvaluacion('ninguna');
        establecerRespuesta((r) => r.slice(0, -1));
      }
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [numerico, bloqueado, maxNumero, ronda.objetivo.length, elegir]);

  function comprobar() {
    if (bloqueado || respuesta.length === 0) return;
    if (mismasRespuestas(respuesta, ronda.objetivo, ronda.orden)) {
      establecerFase('acierto');
      establecerEvaluacion('correcta');
      establecerMensaje('¡Correcto! ¡Muy bien!');
      if (limpia) establecerPrimera((n) => n + 1);
      if (ajustes.voz) anunciar('¡Correcto! ¡Muy bien! Pulsa el botón verde ' + (numero === total ? (p.practica ? 'Terminar práctica.' : 'Ver resultado.') : 'Siguiente ronda.'), { reemplazar: true });
      celebrar();
    } else {
      establecerErrores((n) => n + 1);
      establecerLimpia(false);
      establecerEvaluacion('incorrecta');
      establecerMensaje(
        ronda.orden
          ? '¡Ups! El orden no es correcto. Intenta otra vez.'
          : '¡Ups! Esa no es la respuesta. Intenta otra vez.',
      );
      reproducirEfecto('error');
      if (ajustes.voz) anunciar('Intenta otra vez. Tú puedes. Cambia tu respuesta o usa una pista y pulsa Comprobar de nuevo.', { reemplazar: true });
    }
  }

  function siguiente() {
    if (numero === total) {
      p.alFinalizar({
        aciertos: total,
        total,
        errores,
        ayudas,
        primera,
        detalle: ronda.detalle,
      });
      return;
    }
    const nueva = p.definicion.crear(p.nivel, p.modo, Math.random, p.tema);
    establecerRonda(nueva);
    establecerRespuesta([]);
    establecerMensaje('');
    establecerEvaluacion('ninguna');
    establecerLimpia(true);
    establecerNumero((n) => n + 1);
    establecerReloj((n) => n + 1);
    establecerFase(nueva.observacionMs > 0 ? 'observar' : 'responder');
  }

  function pista() {
    establecerAyudas((n) => n + 1);
    establecerLimpia(false);
    establecerRespuesta([]);
    establecerEvaluacion('ninguna');
    establecerMensaje('Observa otra vez. Tómate tu tiempo.');
    if (ronda.observacionMs > 0) {
      establecerReloj((n) => n + 1);
      establecerFase('observar');
    } else {
      establecerRespuesta([ronda.objetivo[0]]);
      establecerMensaje('Seleccioné una opción correcta. Revisa si faltan otras.');
      void anunciar('Seleccioné una opción correcta. Revisa tu respuesta y pulsa Comprobar cuando esté lista.', { reemplazar: true });
    }
  }

  return (
    <section
      className="panel-partida"
      data-evaluacion={evaluacion}
      data-juego={p.definicion.id}
    >
      <div className="cabecera-ronda">
        <span className="etiqueta-fase">
          {p.practica ? 'Práctica guiada' : `Ronda ${numero} de ${total}`}
        </span>
        <div
          className="puntos-progreso"
          aria-label={`${
            numero - 1 + (fase === 'acierto' ? 1 : 0)
          } de ${total} rondas completadas`}
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={
                i < numero - 1 || (i === numero - 1 && fase === 'acierto')
                  ? 'completo'
                  : i === numero - 1
                    ? 'actual'
                    : ''
              }
            >
              {(i < numero - 1 || (i === numero - 1 && fase === 'acierto')) && (
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              )}
            </span>
          ))}
        </div>
      </div>
      <div className="consigna">
        <h2>
          {fase === 'acierto'
            ? '¡Bien hecho!'
            : observando
              ? 'Observa y recuerda'
              : ronda.instruccion}
        </h2>
        <p>
          {fase === 'acierto'
            ? 'Puedes continuar cuando estés listo.'
            : observando
              ? 'Mira con calma antes de empezar.'
              : ronda.orden
                ? `Completa ${ronda.objetivo.length} posiciones.`
                : 'Selecciona tu respuesta y pulsa Comprobar.'}
        </p>
        <button
          className="boton-icono voz-consigna"
          title="Escuchar instrucción"
          aria-label="Escuchar instrucción"
          onClick={() => {
            void escuchar(fase === 'acierto' ? 'Pulsa el botón verde ' + (numero === total ? (p.practica ? 'Terminar práctica.' : 'Ver resultado.') : 'Siguiente ronda.') : narrarRonda(ronda, observando, turno) + (observando ? ' Cuando estés listo, pulsa Ya lo recuerdo.' : ' Selecciona tu respuesta y pulsa el botón verde Comprobar.'));
          }}
        >
          <Volume2 size={21} />
        </button>
      </div>
      {p.practica && (
        <p className="aviso-practica">
          Esta ronda es para aprender. Puedes pedir ayuda y no se guarda en tu progreso.
        </p>
      )}
      <TableroRonda
        ronda={ronda}
        observando={observando}
        respuesta={respuesta}
        elegir={elegir}
        bloqueado={bloqueado}
        transcurrido={transcurrido}
        factorTiempo={factor}
        evaluacion={evaluacion}
      />
      {!observando && respuesta.length > 0 && (
        <p className="resumen-seleccion" aria-live="polite" aria-atomic="true">
          <strong>
            {ronda.contenido.tipo === 'secuencia' ? 'Tu secuencia:' : 'Elegiste:'}
          </strong>{' '}
          {ronda.contenido.tipo === 'secuencia'
            ? respuesta.join(' → ')
            : respuesta
                .map((valor, indice) => describirSeleccion(ronda, valor, indice))
                .join(ronda.orden ? ' → ' : ', ')}
        </p>
      )}
      {observando ? (
        <div className="acciones-observacion">
          {!manual && (
            <div className="barra-observacion" aria-hidden="true">
              <span
                style={{
                  width: `${Math.max(
                    0,
                    100 - (transcurrido / (ronda.observacionMs * factor)) * 100,
                  )}%`,
                }}
              />
            </div>
          )}
          <button
            className="boton principal"
            onClick={ocultar}
            disabled={!listoPaso || p.pausado || leyendo}
          >
            Ya lo recuerdo
          </button>
          <span className="texto-pequeno">
            {manual
              ? 'Tú decides cuándo continuar.'
              : leyendo
                ? 'Escucha la narración.'
                : 'Observa antes de continuar.'}
          </span>
        </div>
      ) : (
        <>
          {numerico && fase !== 'acierto' && (
            <div
              className="teclado-numerico"
              aria-label="Teclado de respuesta"
              style={{
                gridTemplateColumns: `repeat(${maxNumero}, minmax(0, 1fr))`,
                maxWidth: Math.min(600, maxNumero * 65),
              }}
            >
              {Array.from({ length: maxNumero }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => elegir(String(n))}
                  disabled={bloqueado || respuesta.length >= ronda.objetivo.length}
                  aria-label={`Número ${n}`}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
          <p
            className={`mensaje-juego ${
              evaluacion === 'correcta'
                ? 'exito'
                : evaluacion === 'incorrecta'
                  ? 'error'
                  : ''
            }`}
            role="status"
            aria-live="polite"
          >
            {mensaje || '\u00a0'}
          </p>
          {fase === 'acierto' ? (
            <button
              className="boton principal"
              data-voz="Pulsa el botón verde para continuar"
              onClick={siguiente}
            >
              {numero === total ? (
                p.practica ? (
                  'Terminar práctica'
                ) : (
                  'Ver resultado'
                )
              ) : (
                <>
                  Siguiente ronda <ArrowRight size={18} />
                </>
              )}
            </button>
          ) : (
            <div className="acciones-partida">
              <button className="boton discreto" onClick={pista} disabled={bloqueado}>
                <Eye size={18} />
                {ronda.observacionMs > 0 ? 'Volver a mirar' : 'Una pista'}
              </button>
              <button
                className="boton secundario"
                disabled={bloqueado || respuesta.length === 0}
                onClick={() => {
                  establecerRespuesta((r) => (ronda.orden ? r.slice(0, -1) : []));
                  establecerMensaje('');
                  establecerEvaluacion('ninguna');
                  void anunciar(ronda.orden ? 'Última selección eliminada. Continúa.' : 'Respuesta borrada. Selecciona otra vez.', { reemplazar: true });
                }}
              >
                <Undo2 size={18} />
                {ronda.orden ? 'Borrar último' : 'Limpiar'}
              </button>
              <button
                className="boton principal"
                data-voz="Pulsa el botón verde Comprobar para revisar tu respuesta"
                onClick={comprobar}
                disabled={
                  bloqueado ||
                  respuesta.length === 0 ||
                  (ronda.orden && respuesta.length !== ronda.objetivo.length)
                }
              >
                <Check size={18} />
                Comprobar
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
