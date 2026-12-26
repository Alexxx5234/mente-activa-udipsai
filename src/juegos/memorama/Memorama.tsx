import { useEffect, useState } from 'react';
import { Eye, Check, Volume2 } from 'lucide-react';
import { useAplicacion } from '../../app/Contexto';
import { useTemporizador } from '../../compartido/useTemporizador';
import { Figura, NOMBRES_FIGURAS } from '../../recursos/Ilustracion';
import { anunciar, celebrar, reproducirEfecto, escuchar } from '../../servicios/audio';
import { crearTarjetas, sonPareja } from './reglas';
import type { Balance, Modo, Nivel, Tema } from '../../modelo/tipos';

interface Propiedades {
  nivel: Nivel;
  modo: Modo;
  tema: Tema;
  practica: boolean;
  pausado: boolean;
  alFinalizar: (balance: Balance) => void;
}
export function Memorama(p: Propiedades) {
  const { ajustes } = useAplicacion();
  const [tarjetas] = useState(() =>
    crearTarjetas(p.nivel, p.modo, p.practica, Math.random, p.tema),
  );
  const [elegidas, establecerElegidas] = useState<string[]>([]);
  const [encontradas, establecerEncontradas] = useState<string[]>([]);
  const [intentos, establecerIntentos] = useState(0);
  const [ayudas, establecerAyudas] = useState(0);
  const [pista, establecerPista] = useState(false);
  const [espera, establecerEspera] = useState(0);
  const [mensaje, establecerMensaje] = useState('Toca dos tarjetas para empezar.');
  const [evaluacion, establecerEvaluacion] = useState<
    'ninguna' | 'correcta' | 'incorrecta'
  >('ninguna');
  const parejas = tarjetas.length / 2;
  const instruccion = `Memorama. Hay ${parejas} parejas. ${p.tema === 'matematicas' ? 'Une cada operación con su resultado.' : p.modo === 'asociaciones' ? 'Une cada elemento con su nombre.' : 'Voltea dos tarjetas para encontrar elementos iguales.'} Cuando encuentres todas las parejas, pulsa el botón verde para ver el resultado.`;
  useEffect(() => {
    if (!p.pausado && ajustes.voz)
      void anunciar(
        instruccion,
        { reemplazar: true },
      );
  }, [instruccion, p.pausado, ajustes.voz]);
  const terminado = encontradas.length === tarjetas.length;
  const fallando = elegidas.length === 2;
  useTemporizador(fallando && !p.pausado, espera, 1300, () => establecerElegidas([]));
  useTemporizador(pista && !p.pausado, ayudas, 3000, () => establecerPista(false));

  function elegir(id: string) {
    if (
      p.pausado ||
      pista ||
      fallando ||
      encontradas.includes(id) ||
      elegidas.includes(id)
    )
      return;
    if (elegidas.length === 0) {
      establecerElegidas([id]);
      establecerEvaluacion('ninguna');
      const tarjeta = tarjetas.find((t) => t.id === id)!;
      const nombre = tarjeta.voz ?? NOMBRES_FIGURAS[tarjeta.figura];
      establecerMensaje(`Elegiste ${nombre}. Ahora busca su pareja.`);
      if (ajustes.voz) anunciar(`Elegiste ${nombre}. Ahora toca otra tarjeta para buscar su pareja.`, { reemplazar: true });
      return;
    }
    const a = tarjetas.find((t) => t.id === elegidas[0])!;
    const b = tarjetas.find((t) => t.id === id)!;
    establecerIntentos((n) => n + 1);
    const nombreA = a.voz ?? NOMBRES_FIGURAS[a.figura];
    const nombreB = b.voz ?? NOMBRES_FIGURAS[b.figura];
    if (sonPareja(a, b)) {
      establecerEncontradas((anteriores) => [...anteriores, a.id, b.id]);
      establecerElegidas([]);
      establecerEvaluacion('correcta');
      establecerMensaje(`¡Correcto! ${nombreA} y ${nombreB} forman una pareja.`);
      if (ajustes.voz) {
        anunciar(`¡Correcto! ${nombreA} y ${nombreB} forman una pareja. ` + (encontradas.length + 2 === tarjetas.length ? `Pulsa el botón verde ${p.practica ? 'Terminar práctica' : 'Ver resultado'}.` : 'Toca otra tarjeta para buscar la siguiente pareja.'), {
          reemplazar: true,
        });
      }
      celebrar();
    } else {
      reproducirEfecto('error');
      establecerElegidas([a.id, b.id]);
      establecerEspera((n) => n + 1);
      establecerEvaluacion('incorrecta');
      establecerMensaje(
        `${nombreA} y ${nombreB} no forman una pareja. Intenta otra vez.`,
      );
      if (ajustes.voz) {
        anunciar('No es pareja. Espera a que se oculten y toca otras dos tarjetas.', { reemplazar: true });
      }
    }
  }

  return (
    <section className="panel-partida" data-evaluacion={evaluacion}>
      <div className="cabecera-ronda">
        <span className="etiqueta-fase">
          {p.practica ? 'Práctica guiada' : 'Encuentra las parejas'}
        </span>
        <span>
          {encontradas.length / 2} de {parejas} parejas
        </span>
      </div>
      <div className="consigna">
        <h2>
          {terminado
            ? '¡Todas las parejas juntas!'
            : p.tema === 'matematicas'
              ? 'Une la operación con su resultado'
              : p.modo === 'asociaciones'
                ? 'Une el elemento con su palabra'
                : 'Dos elementos, una pareja'}
        </h2>
        <p>
          {p.practica
            ? 'Prueba con dos parejas. Esta partida no se guarda.'
            : 'Las tarjetas conservan su lugar. Juega a tu ritmo.'}
        </p>
        <button className="boton-icono voz-consigna" title="Escuchar instrucción" aria-label="Escuchar instrucción" onClick={() => void escuchar(terminado ? `Pulsa el botón verde ${p.practica ? 'Terminar práctica' : 'Ver resultado'}.` : instruccion)}><Volume2 size={21} /></button>
      </div>
      <div
        className={`tablero-memorama ${tarjetas.length <= 8 ? 'pequeno' : ''}`}
        data-cantidad={tarjetas.length}
        aria-label="Tablero de Memorama"
      >
        {tarjetas.map((t, i) => {
          const hallada = encontradas.includes(t.id);
          const visible = hallada || elegidas.includes(t.id) || pista;
          return (
            <button
              key={t.id}
              className={`tarjeta-memoria ${visible ? 'visible' : ''}`}
              data-encontrada={hallada}
              data-fallo={fallando && elegidas.includes(t.id)}
              disabled={
                p.pausado || hallada || elegidas.includes(t.id) || fallando || pista
              }
              aria-label={`Tarjeta ${i + 1}: ${
                visible
                  ? `${t.palabra ? 'palabra ' : ''}${t.voz ?? NOMBRES_FIGURAS[t.figura]}`
                  : 'oculta'
              }`}
              aria-pressed={visible}
              onClick={() => elegir(t.id)}
            >
              {visible ? (
                t.palabra ? (
                  <strong className="palabra-pareja">
                    {t.texto ?? NOMBRES_FIGURAS[t.figura]}
                  </strong>
                ) : (
                  <Figura id={t.figura} tamano={85} />
                )
              ) : (
                <span className="reverso-tarjeta" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
              )}
              {hallada && <Check size={19} className="marca-pareja" />}
            </button>
          );
        })}
      </div>
      {elegidas.length > 0 && (
        <p
          className="resumen-seleccion memorama-seleccion"
          aria-live="polite"
          aria-atomic="true"
        >
          <strong>Tarjetas elegidas:</strong>{' '}
          {elegidas
            .map((id) => {
              const tarjeta = tarjetas.find((t) => t.id === id)!;
              return tarjeta.voz ?? NOMBRES_FIGURAS[tarjeta.figura];
            })
            .join(' y ')}
        </p>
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
        aria-atomic="true"
      >
        {pista ? 'Mira las posiciones. Se ocultarán en un momento.' : mensaje}
      </p>
      {terminado ? (
        <button
          className="boton principal"
          onClick={() =>
            p.alFinalizar({
              total: parejas,
              aciertos: parejas,
              errores: intentos - parejas,
              ayudas,
              primera: 0,
              detalle: `${parejas} parejas · ${intentos} intentos`,
            })
          }
        >
          {p.practica ? 'Terminar práctica' : 'Ver resultado'}
        </button>
      ) : (
        <div className="acciones-partida">
          <span className="texto-pequeno">
            {intentos} intentos · {ayudas} pistas
          </span>
          <button
            className="boton secundario"
            disabled={pista || p.pausado || fallando}
            onClick={() => {
              establecerAyudas((n) => n + 1);
              establecerPista(true);
              establecerEvaluacion('ninguna');
              void anunciar('Observa las tarjetas. Se ocultarán en un momento.', { reemplazar: true });
            }}
          >
            <Eye size={18} />
            Ver una pista
          </button>
        </div>
      )}
    </section>
  );
}
