import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from 'react';
import type { ReactNode } from 'react';
import { AJUSTES_INICIALES } from '../modelo/tipos';
import type { Ajustes, Perfil, Resultado } from '../modelo/tipos';
import { solicitar } from '../servicios/api';

interface Estado {
  perfiles: Perfil[];
  perfil: Perfil | null;
  resultados: Resultado[];
  ajustes: Ajustes;
  cargando: boolean;
  error: string;
  guardando: boolean;
  recargar: () => Promise<void>;
  elegirPerfil: (id: string | null) => void;
  actualizarAjustes: (a: Ajustes) => void;
  registrar: (r: Resultado) => Promise<Resultado>;
}
const Contexto = createContext<Estado | null>(null);
export function Proveedor({ children }: { children: ReactNode }) {
  const [perfiles, setPerfiles] = useState<Perfil[]>([]);
  const [activo, setActivo] = useState<string | null>(() =>
    sessionStorage.getItem('mente.perfil'),
  );
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [ajustes, setAjustes] = useState<Ajustes>(AJUSTES_INICIALES);
  const [cargando, setCargando] = useState(true),
    [error, setError] = useState(''),
    [guardando, setGuardando] = useState(false);
  const perfil = perfiles.find((p) => p.id === activo) ?? null;
  const cola = useRef(Promise.resolve());
  const preferencias = useRef(new Map<string, Ajustes>());
  const recargar = useCallback(async () => {
    try {
      setError('');
      const p = await solicitar<Perfil[]>('/perfiles');
      setPerfiles(p);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setCargando(false);
    }
  }, []);
  useEffect(() => {
    void recargar();
  }, [recargar]);
  useEffect(() => {
    let vigente = true;
    setResultados([]);
    if (perfil) {
      setAjustes({
        ...AJUSTES_INICIALES,
        ...perfil.ajustes,
        ...preferencias.current.get(perfil.id),
      });
      void solicitar<Resultado[]>('/resultados?perfil=' + encodeURIComponent(perfil.id))
        .then((r) => {
          if (vigente) setResultados(r);
        })
        .catch((e) => {
          if (vigente) setError(e.message);
        });
    } else setAjustes(AJUSTES_INICIALES);
    return () => {
      vigente = false;
    };
  }, [perfil]);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contraste = ajustes.contraste;
    root.dataset.movimiento = ajustes.movimientoReducido ? 'reducido' : 'normal';
    root.dataset.resaltar = String(ajustes.resaltar);
    root.style.setProperty('--escala', String(ajustes.texto / 100));
    root.style.setProperty('--brillo', String(ajustes.brillo / 100));
  }, [
    ajustes.contraste,
    ajustes.movimientoReducido,
    ajustes.resaltar,
    ajustes.texto,
    ajustes.brillo,
  ]);
  function elegirPerfil(id: string | null) {
    setActivo(id);
    if (id) sessionStorage.setItem('mente.perfil', id);
    else sessionStorage.removeItem('mente.perfil');
  }
  function actualizarAjustes(a: Ajustes) {
    setAjustes(a);
    if (perfil) {
      const id = perfil.id;
      preferencias.current.set(id, a);
      setGuardando(true);
      // Serializa cambios rápidos de sliders para no sobrescribir ajustes más recientes.
      cola.current = cola.current
        .catch(() => undefined)
        .then(async () => {
          await solicitar('/perfiles/' + id + '/ajustes', 'PUT', a);
        })
        .catch((e) => setError(e.message))
        .finally(() => setGuardando(false));
    }
  }
  async function registrar(r: Resultado) {
    const guardado = await solicitar<Resultado>('/resultados', 'POST', r);
    setResultados((prev) => [guardado, ...prev.filter((x) => x.id !== r.id)]);
    return guardado;
  }
  return (
    <Contexto.Provider
      value={{
        perfiles,
        perfil,
        resultados,
        ajustes,
        cargando,
        error,
        guardando,
        recargar,
        elegirPerfil,
        actualizarAjustes,
        registrar,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}
export function useAplicacion() {
  const c = useContext(Contexto);
  if (!c) throw new Error('Falta el proveedor.');
  return c;
}
