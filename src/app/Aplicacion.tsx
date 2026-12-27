import { useEffect, useState, Component } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  Settings,
  House,
  BarChart3,
  GraduationCap,
  UserCircle,
  Maximize,
  Minimize,
  HeartHandshake,
} from 'lucide-react';
import { useAplicacion } from './Contexto';
import { Inicio } from '../paginas/Inicio';
import { Jugar } from '../paginas/Jugar';
import { Progreso } from '../paginas/Progreso';
import { Guia } from '../paginas/Guia';
import { Docente } from '../paginas/Docente';
import { Modal } from '../compartido/Modal';
import { PanelAjustes } from '../compartido/Preferencias';
import { Figura } from '../recursos/Ilustracion';
import type { FiguraId } from '../recursos/Ilustracion';
import { useAccesibilidad } from '../compartido/useAccesibilidad';
import { PantallaCarga } from '../compartido/PantallaCarga';
import { Paginador } from '../compartido/Paginador';
import { useCapacidad } from '../compartido/useCapacidad';

export class LimiteErrores extends Component<
  { children: ReactNode },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <div className="estado-vacio">
        <h1>No se pudo continuar</h1>
        <p>Los resultados ya guardados se conservan.</p>
        <button
          className="boton principal"
          onClick={() => {
            window.location.hash = '/';
            window.location.reload();
          }}
        >
          Volver al menú
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
export function Aplicacion() {
  const { pathname } = useLocation(),
    { perfil, perfiles, ajustes, cargando, error, recargar, elegirPerfil } =
      useAplicacion();
  const [modal, setModal] = useState<'ajustes' | 'perfiles' | null>(null),
    [pagina, setPagina] = useState(0),
    [pantalla, setPantalla] = useState(false);
  const enJuego = pathname.startsWith('/jugar/');
  const cantidad = useCapacidad(6, 5, 3);
  const total = Math.max(1, Math.ceil(perfiles.length / cantidad)),
    p = Math.min(pagina, total - 1);
  useAccesibilidad(ajustes);
  useEffect(() => {
    const contenido = document.getElementById('contenido');
    if (contenido) { contenido.scrollTop = 0; contenido.focus({ preventScroll: true }); }
  }, [pathname]);
  useEffect(() => {
    function cambio() {
      setPantalla(Boolean(document.fullscreenElement));
    }
    document.addEventListener('fullscreenchange', cambio);
    return () => document.removeEventListener('fullscreenchange', cambio);
  }, []);
  return (
    <div className="app-shell">
      <header className="cabecera-app">
        <Link to={enJuego ? pathname : '/'} aria-label="Mente Activa" className="marca">
          <span className="simbolo-marca">
            <i />
            <i />
            <i />
            <i />
          </span>
          <b>
            mente<span>activa</span>
          </b>
        </Link>
        {!enJuego && (
          <nav aria-label="Navegación principal">
            <NavLink to="/" end>
              <House />
              <span>Juegos</span>
            </NavLink>
            <NavLink to="/progreso">
              <BarChart3 />
              <span>Progreso</span>
            </NavLink>
            <NavLink to="/guia">
              <HeartHandshake />
              <span>Guía</span>
            </NavLink>
            <NavLink to="/docente">
              <GraduationCap />
              <span>Docente</span>
            </NavLink>
          </nav>
        )}
        <div className="acciones-cabecera">
          {document.fullscreenEnabled && (
            <button
              className="icono pantalla-completa"
              aria-label={pantalla ? 'Salir de pantalla completa' : 'Pantalla completa'}
              onClick={() => {
                void (
                  pantalla
                    ? document.exitFullscreen()
                    : document.documentElement.requestFullscreen()
                ).catch(() => undefined);
              }}
            >
              {pantalla ? <Minimize /> : <Maximize />}
            </button>
          )}
          {!enJuego && (
            <button
              className="icono"
              aria-label="Ajustes"
              onClick={() => setModal('ajustes')}
            >
              <Settings />
            </button>
          )}
          {enJuego ? (
            <span className="perfil-compacto">{perfil?.nombre ?? 'Invitado'}</span>
          ) : (
            <button
              className="boton-perfil"
              aria-label={'Elegir perfil: ' + (perfil?.nombre ?? 'Invitado')}
              onClick={() => {
                void recargar();
                setPagina(0);
                setModal('perfiles');
              }}
            >
              {perfil ? (
                <Figura id={perfil.avatar as FiguraId} tamano={30} />
              ) : (
                <UserCircle />
              )}
              <span>{perfil?.nombre ?? 'Invitado'}</span>
            </button>
          )}
        </div>
      </header>
      {error && (
        <div className="aviso-error" role="alert">
          {error} <button onClick={() => void recargar()}>Reintentar</button>
        </div>
      )}
      <main id="contenido" tabIndex={-1} className="contenido-app">
        {cargando ? (
          <PantallaCarga />
        ) : (
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/jugar/:id" element={<Jugar />} />
            <Route path="/progreso" element={<Progreso />} />
            <Route path="/guia" element={<Guia abrirAjustes={() => setModal('ajustes')} />} />
            <Route path="/docente" element={<Docente />} />
            <Route path="*" element={<Inicio />} />
          </Routes>
        )}
      </main>
      {modal === 'ajustes' && (
        <Modal titulo="Configuración" alCerrar={() => setModal(null)}>
          <PanelAjustes />
        </Modal>
      )}
      {modal === 'perfiles' && (
        <Modal titulo="¿Quién va a jugar?" alCerrar={() => setModal(null)}>
          <div className="lista-perfiles">
            <button
              className="perfil-opcion"
              onClick={() => {
                elegirPerfil(null);
                setModal(null);
              }}
            >
              <UserCircle /> Invitado (sin registro)
            </button>
            {perfiles.slice(p * cantidad, (p + 1) * cantidad).map((x) => (
              <button
                className="perfil-opcion"
                key={x.id}
                aria-pressed={perfil?.id === x.id}
                onClick={() => {
                  elegirPerfil(x.id);
                  setModal(null);
                }}
              >
                <Figura id={x.avatar as FiguraId} tamano={36} />
                {x.nombre}
              </button>
            ))}
          </div>
          <Paginador pagina={p} total={total} cambiar={setPagina} />
          {!perfiles.length && <p>El docente debe crear los perfiles.</p>}
        </Modal>
      )}
    </div>
  );
}
