import { useEffect, useState, useRef } from 'react';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  House,
  ArrowRight,
  RotateCcw,
  Layers,
  Settings,
  Pause,
  Play,
  Volume2,
  Trophy,
  Check,
} from 'lucide-react';
import { nivelesDeJuego } from '../datos/dificultad';
import { rutaCatalogo } from '../datos/navegacionCatalogo';
import { buscarJuego } from '../datos/catalogo';
import { temasDeJuego, NOMBRES_TEMAS } from '../datos/temas';
import { DEFINICIONES } from '../juegos/registro';
import { MotorRondas } from '../juegos/MotorRondas';
import { Memorama } from '../juegos/memorama/Memorama';
import { PortadaJuego } from '../recursos/Ilustracion';
import { Modal } from '../compartido/Modal';
import { PanelAjustes } from '../compartido/Preferencias';
import { useTemporizador } from '../compartido/useTemporizador';
import { identificador } from '../compartido/azar';
import { useAplicacion } from '../app/Contexto';
import {
  anunciar,
  celebrar,
  detenerVoz,
  escuchar,
  iniciarMusica,
  detenerMusica,
  prepararEfectos,
  detenerEfectos,
} from '../servicios/audio';
import type {
  Balance,
  FichaJuego,
  Modo,
  Nivel,
  Resultado,
  Tema,
} from '../modelo/tipos';

export function Jugar() {
  const { id } = useParams();
  const juego = buscarJuego(id);
  return juego ? <Sesion key={juego.id} juego={juego} /> : <Navigate to="/" replace />;
}
function Sesion({ juego }: { juego: FichaJuego }) {
  const navegar = useNavigate(),
    { perfil, ajustes, registrar } = useAplicacion();
  const [parametros] = useSearchParams();
  const regreso = rutaCatalogo(parametros, juego.edad);
  const temas = temasDeJuego(juego.id);
  const [nivel, setNivel] = useState<Nivel>(1),
    [modo, setModo] = useState<Modo>('clasico'),
    [tema, setTema] = useState<Tema>(temas[0]);
  const [fase, setFase] = useState<'preparar' | 'jugar' | 'resultado'>('preparar'),
    [practica, setPractica] = useState(false);
  const [modal, setModal] = useState<
    'ajustes' | 'pausa' | 'nivel' | 'salir' | 'instrucciones' | null
  >(null);
  const [sesion, setSesion] = useState('inicio'),
    [resultado, setResultado] = useState<Resultado | null>(null);
  const [guardado, setGuardado] = useState<'pendiente' | 'ok' | 'error' | 'no'>('no'),
    [mensaje, setMensaje] = useState('');
  const [observacion, setObservacion] = useState<Resultado['observacion']>(
    ajustes.observacion,
  );
  const enPartida = fase === 'jugar',
    pausado = modal !== null;
  const tiempo = useTemporizador(enPartida && !pausado, sesion, 0, () => {});
  const perfilPartida = useRef<{ id: string; nombre: string } | null>(null);
  const niveles = nivelesDeJuego(juego, tema);
  const definicion = DEFINICIONES.find((d) => d.id === juego.id);
  const instrucciones = juego.id === 'memorama' && tema === 'matematicas'
    ? ['Toca una tarjeta para descubrir una operación o un resultado.', 'Busca la tarjeta que completa la pareja de operación y resultado.', 'Encuentra todas las parejas y pulsa el botón verde para ver el resultado.']
    : juego.id === 'memorama' && modo === 'asociaciones'
      ? ['Toca dos tarjetas para descubrir sus elementos.', 'Relaciona cada elemento con su nombre.', 'Encuentra todas las parejas y pulsa el botón verde para ver el resultado.']
      : juego.id === 'secuencia-mental' && modo === 'inverso'
        ? ['Observa los números y memoriza su orden.', 'Selecciónalos desde el último hasta el primero.', 'Pulsa el botón verde Comprobar.']
        : juego.instrucciones;
  const instruccionesVoz = instrucciones.join(' ') + ' Elige el nivel y pulsa Empezar para jugar, o Practicar para ensayar.';
  useEffect(() => {
    document.title = juego.nombre + ' · Mente Activa';
    void anunciar(`${juego.nombre}. Elige el nivel y el tema si está disponible. Pulsa el altavoz para escuchar cómo jugar.`, { reemplazar: true });
    prepararEfectos();
    return () => {
      detenerVoz();
      detenerMusica();
      detenerEfectos();
    };
  }, [juego.nombre]);
  useEffect(() => {
    if (enPartida && !pausado && ajustes.musica) iniciarMusica();
    else detenerMusica();
    return detenerMusica;
  }, [enPartida, pausado, ajustes.musica, sesion]);
  useEffect(() => {
    if (enPartida && ajustes.observacion !== observacion) setObservacion('mixta');
  }, [enPartida, ajustes.observacion, observacion]);
  useEffect(() => {
    if (!enPartida) return;
    const oculto = () => {
      if (document.hidden) {
        detenerVoz();
        setModal((m) => m ?? 'pausa');
      }
    };
    const abandonar = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', abandonar);
    document.addEventListener('visibilitychange', oculto);
    return () => {
      window.removeEventListener('beforeunload', abandonar);
      document.removeEventListener('visibilitychange', oculto);
    };
  }, [enPartida]);
  function abrir(m: typeof modal) {
    detenerVoz();
    setModal(m);
  }
  function comenzar(esPractica = false, nuevoNivel = nivel) {
    detenerVoz();
    detenerEfectos();
    perfilPartida.current = perfil ? { id: perfil.id, nombre: perfil.nombre } : null;
    setPractica(esPractica);
    setNivel(nuevoNivel);
    setSesion(identificador());
    setResultado(null);
    setGuardado('no');
    setMensaje('');
    setObservacion(ajustes.observacion);
    setModal(null);
    setFase('jugar');
    if (ajustes.musica) iniciarMusica();
  }
  async function guardar(r: Resultado) {
    if (!r.perfil) {
      setGuardado('no');
      return;
    }
    setGuardado('pendiente');
    try {
      const g = await registrar(r);
      setResultado(g);
      setGuardado('ok');
    } catch (e) {
      setGuardado('error');
      setMensaje((e as Error).message);
    }
  }
  function finalizar(balance: Balance) {
    detenerVoz();
    detenerMusica();
    const r: Resultado = {
      ...balance,
      version: 2,
      id: sesion,
      perfil: practica ? '' : (perfilPartida.current?.id ?? ''),
      juego: juego.id,
      nivel: practica ? 1 : nivel,
      modo,
      tema,
      segundos: Math.round(tiempo / 1000),
      fecha: new Date().toISOString(),
      observacion,
    };
    setResultado(r);
    setFase('resultado');
    celebrar(true);
    void anunciar(
      '¡Excelente trabajo' +
        (perfilPartida.current ? ', ' + perfilPartida.current.nombre : '') +
        '! ' +
        (practica
          ? 'Práctica completada. Pulsa el botón verde Empezar para jugar de verdad, el azul Repetir o Menú para salir.'
          : 'Nivel completado. Pulsa el botón azul Repetir, Elegir nivel para cambiar de dificultad, Menú para salir o el botón verde ' + (nivel < 4 ? 'Siguiente para avanzar.' : 'Finalizar para volver a los juegos.')),
      { reemplazar: true },
    );
    void guardar(r);
  }
  function volver() {
    if (enPartida) abrir('salir');
    else if (guardado === 'error') abrir('salir');
    else if (guardado !== 'pendiente') navegar(regreso);
  }
  function elegirNivel(n: Nivel) {
    detenerVoz();
    setNivel(n);
    setModal(null);
    setFase('preparar');
    setResultado(null);
    setGuardado('no');
    void anunciar(`Nivel ${n} elegido. Pulsa el botón verde Empezar para jugar.`, { reemplazar: true });
  }
  const bloqueado = guardado === 'pendiente' || guardado === 'error';
  return (
    <div className="pagina-juego">
      <div className="barra-juego">
        <button
          className="boton discreto"
          onClick={volver}
          disabled={guardado === 'pendiente'}
          data-voz="Menú principal"
        >
          <House />
          <span>Menú</span>
        </button>
        <button
          className="boton secundario"
          onClick={() => abrir('nivel')}
          disabled={bloqueado}
        >
          <Layers />
          <span>Elegir nivel · {nivel}</span>
        </button>
        <button
          className="boton icono"
          aria-label="Ajustes"
          title="Ajustes"
          onClick={() => abrir('ajustes')}
        >
          <Settings />
        </button>
        {enPartida && (
          <button
            className="boton icono"
            aria-label="Pausa"
            title="Pausa"
            onClick={() => abrir('pausa')}
          >
            <Pause />
          </button>
        )}
      </div>
      <header className="titulo-juego">
        <h1>{juego.nombre}</h1>
        <span>
          {fase === 'jugar'
            ? (practica ? 'Práctica · ' : 'Nivel ' + nivel + ' · ') +
              NOMBRES_TEMAS[tema]
            : juego.habilidad + ' · ' + juego.edad.replace('-', '–') + ' años'}
        </span>
      </header>
      {fase === 'preparar' ? (
        <section className="preparacion-juego">
          <div className={'presentacion-juego tono-' + juego.color}>
            <PortadaJuego juego={juego.id} />
            <p>{juego.descripcion}</p>
          </div>
          <div className="configurar-partida">
            <div className="instruccion-breve">
              <p>{instrucciones[0]}</p>
              <button
                className="icono"
                aria-label="Escuchar instrucciones"
                onClick={() => void escuchar(instruccionesVoz)}
              >
                <Volume2 />
              </button>
              <button className="texto-enlace" onClick={() => abrir('instrucciones')}>
                Cómo jugar
              </button>
            </div>
            <div className="selectores">
              {temas.length > 1 && (
                <label>
                  Tema
                  <select
                    aria-label="Tema"
                    value={tema}
                    onChange={(e) => {
                      const nuevo = e.target.value as Tema;
                      setTema(nuevo);
                      void anunciar(`Tema ${NOMBRES_TEMAS[nuevo]}. Elige el nivel o pulsa Empezar.`, { reemplazar: true });
                      if (juego.id === 'memorama' && nuevo === 'matematicas')
                        setModo('asociaciones');
                    }}
                  >
                    {temas.map((t) => (
                      <option value={t} key={t}>
                        {NOMBRES_TEMAS[t]}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {juego.modos && !(juego.id === 'memorama' && tema === 'matematicas') && (
                <label>
                  Forma de jugar
                  <select
                    aria-label="Forma de jugar"
                    value={modo}
                    onChange={(e) => setModo(e.target.value as Modo)}
                  >
                    {juego.modos.map((m) => (
                      <option key={m.id} value={m.id}>
                        {juego.id === 'memorama' &&
                        tema !== 'dibujos' &&
                        m.id === 'clasico'
                          ? 'Elementos iguales'
                          : juego.id === 'memorama' &&
                              tema !== 'dibujos' &&
                              m.id === 'asociaciones'
                            ? 'Elemento y su nombre'
                            : m.nombre}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
            <fieldset className="elegir-nivel">
              <legend>Elige dificultad</legend>
              <div>
                {niveles.map((t, i) => (
                  <button
                    key={t}
                    aria-pressed={nivel === i + 1}
                    data-elegido={nivel === i + 1}
                    onClick={() => { setNivel((i + 1) as Nivel); void anunciar(`Nivel ${i + 1}. ${t}. Pulsa el botón verde Empezar para jugar.`, { reemplazar: true }); }}
                  >
                    <b>{i + 1}</b>
                    <span>{t}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="acciones">
              <button className="boton principal" onClick={() => comenzar()}>
                <Play /> Empezar
              </button>
              <button className="boton secundario" onClick={() => comenzar(true)}>
                Practicar
              </button>
            </div>
            {!perfil && <small>Invitado · Las partidas no se guardan.</small>}
          </div>
        </section>
      ) : fase === 'jugar' ? (
        <div
          className="zona-tablero"
          inert={pausado || undefined}
          aria-hidden={pausado || undefined}
        >
          {juego.id === 'memorama' ? (
            <Memorama
              key={sesion}
              nivel={practica ? 1 : nivel}
              modo={modo}
              tema={tema}
              practica={practica}
              pausado={pausado}
              alFinalizar={finalizar}
            />
          ) : (
            definicion && (
              <MotorRondas
                key={sesion}
                definicion={definicion}
                nivel={practica ? 1 : nivel}
                modo={modo}
                tema={tema}
                practica={practica}
                pausado={pausado}
                alFinalizar={finalizar}
              />
            )
          )}
        </div>
      ) : (
        resultado && (
          <section className="resultado-partida">
            <div className="trofeo-celebracion">
              <div className="confeti" aria-hidden="true">
                {Array.from({ length: 16 }, (_, i) => (
                  <i key={i} style={{ '--i': i } as React.CSSProperties} />
                ))}
              </div>
              <Trophy size={64} />
            </div>
            <h2>¡{practica ? 'Práctica' : 'Nivel ' + nivel} completado!</h2>
            <p>
              ¡Excelente trabajo
              {perfilPartida.current ? ', ' + perfilPartida.current.nombre : ''}!
            </p>
            <div className="estrellas" aria-label="Felicitaciones">
              ★ ★ ★
            </div>
            <div className="metricas-resultado">
              <div>
                <strong>{resultado.aciertos}</strong>
                <span>{juego.id === 'memorama' ? 'Parejas' : 'Rondas'}</span>
              </div>
              <div>
                <strong>{resultado.errores}</strong>
                <span>Errores</span>
              </div>
              <div>
                <strong>{resultado.ayudas}</strong>
                <span>Ayudas</span>
              </div>
              <div>
                <strong>
                  {Math.floor(resultado.segundos / 60)}:
                  {String(resultado.segundos % 60).padStart(2, '0')}
                </strong>
                <span>Tiempo activo</span>
              </div>
            </div>
            <div className="acciones-resultado">
              <button
                className="boton menu"
                data-voz="Regresar al menú principal"
                disabled={guardado === 'pendiente'}
                onClick={volver}
              >
                <House />
                <span>Menú</span>
              </button>
              <button
                className="boton azul"
                data-voz="Pulsa el botón azul para repetir el nivel"
                disabled={bloqueado}
                onClick={() => comenzar(practica)}
              >
                <RotateCcw />
                <span>Repetir</span>
              </button>
              <button
                className="boton principal"
                data-voz={
                  practica
                    ? 'Pulsa el botón verde para empezar'
                    : nivel === 4
                      ? 'Pulsa el botón verde para finalizar'
                      : 'Pulsa el botón verde para pasar al siguiente nivel'
                }
                disabled={bloqueado}
                onClick={() =>
                  practica
                    ? comenzar(false, 1)
                    : nivel < 4
                      ? comenzar(false, (nivel + 1) as Nivel)
                      : navegar(regreso)
                }
              >
                <ArrowRight />
                <span>
                  {practica ? 'Empezar' : nivel < 4 ? 'Siguiente' : 'Finalizar'}
                </span>
              </button>
            </div>
            <p className="estado-guardado" role="status">
              {guardado === 'ok' ? (
                <>
                  {' '}
                  <Check size={16} /> Guardado{' '}
                </>
              ) : guardado === 'pendiente' ? (
                'Guardando…'
              ) : guardado === 'error' ? (
                <>
                  No se guardó: {mensaje}{' '}
                  <button
                    className="boton secundario"
                    onClick={() => void guardar(resultado)}
                  >
                    Reintentar
                  </button>
                </>
              ) : (
                'Sin registro (práctica o invitado).'
              )}
            </p>
          </section>
        )
      )}
      {modal === 'ajustes' && (
        <Modal titulo="Configuración" alCerrar={() => setModal(null)}>
          <PanelAjustes />
        </Modal>
      )}
      {modal === 'pausa' && (
        <Modal titulo="Un momento de descanso" alCerrar={() => setModal(null)}>
          <p>Tu juego está en pausa.</p>
          <div className="acciones">
            <button className="boton principal" onClick={() => setModal(null)}>
              <Play /> Continuar
            </button>
            <button className="boton secundario" onClick={() => setModal('salir')}>
              Salir
            </button>
          </div>
          <button className="boton secundario" onClick={() => setModal('ajustes')}>
            <Settings /> Configuración
          </button>
        </Modal>
      )}
      {modal === 'nivel' && (
        <Modal titulo="Elegir nivel" alCerrar={() => setModal(null)}>
          {enPartida && (
            <p>Si eliges otro nivel, la partida incompleta se descartará.</p>
          )}
          <div className="niveles-modal">
            {niveles.map((t, i) => (
              <button
                className="boton secundario"
                key={t}
                onClick={() => elegirNivel((i + 1) as Nivel)}
              >
                Nivel {i + 1} · {t}
                <ArrowRight />
              </button>
            ))}
          </div>
        </Modal>
      )}
      {modal === 'salir' && (
        <Modal titulo="¿Regresar al menú?" alCerrar={() => setModal(null)}>
          <p>
            {guardado === 'error'
              ? 'El resultado no se ha guardado. Si sales, se perderá.'
              : 'La partida incompleta se descartará. Los niveles ya completados se conservan.'}
          </p>
          <div className="acciones">
            <button className="boton principal" onClick={() => setModal(null)}>
              Continuar
            </button>
            <button className="boton secundario" onClick={() => navegar(regreso)}>
              Salir al menú
            </button>
          </div>
        </Modal>
      )}
      {modal === 'instrucciones' && (
        <Modal
          titulo="Cómo jugar"
          alCerrar={() => {
            detenerVoz();
            setModal(null);
          }}
        >
          <ol>
            {instrucciones.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
          <button
            className="boton secundario"
            onClick={() => void escuchar(instruccionesVoz)}
          >
            <Volume2 /> Escuchar
          </button>
        </Modal>
      )}
    </div>
  );
}
