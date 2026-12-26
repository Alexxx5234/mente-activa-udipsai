import { useEffect, useState } from 'react';
import {
  Download,
  Plus,
  Archive,
  LogOut,
  Shield,
  Undo2,
  Edit3,
} from 'lucide-react';
import { solicitar, descargar } from '../servicios/api';
import type { Perfil, Resultado } from '../modelo/tipos';
import { useAplicacion } from '../app/Contexto';
import { FIGURAS, Figura } from '../recursos/Ilustracion';
import type { FiguraId } from '../recursos/Ilustracion';
import { Modal } from '../compartido/Modal';
import { Paginador } from '../compartido/Paginador';
import { useCapacidad } from '../compartido/useCapacidad';
import { JUEGOS } from '../datos/catalogo';

export function Docente() {
  const { recargar } = useAplicacion();
  const [autorizado, setAutorizado] = useState(false),
    [cargando, setCargando] = useState(true),
    [clave, setClave] = useState(''),
    [error, setError] = useState(''),
    [aviso, setAviso] = useState('');
  const [perfiles, setPerfiles] = useState<Perfil[]>([]),
    [seleccion, setSeleccion] = useState<Perfil | null>(null),
    [resultados, setResultados] = useState<Resultado[]>([]);
  const [pagina, setPagina] = useState(0),
    [tab, setTab] = useState<'perfiles' | 'datos'>('perfiles'),
    [editor, setEditor] = useState<Perfil | 'nuevo' | null>(null);
  const [nombre, setNombre] = useState(''),
    [edad, setEdad] = useState(''),
    [avatar, setAvatar] = useState('zorro'),
    [archivo, setArchivo] = useState<File | null>(null),
    [confirmar, setConfirmar] = useState(false),
    [ocupado, setOcupado] = useState(false);
  const cantidad = useCapacidad(5, 3, 2),
    total = Math.max(1, Math.ceil(perfiles.length / cantidad)),
    p = Math.min(pagina, total - 1);
  async function cargar() {
    const ps = await solicitar<Perfil[]>('/docente/perfiles');
    setPerfiles(ps);
    await recargar();
  }
  useEffect(() => {
    let vigente = true;
    void solicitar<{ autorizado: boolean }>('/docente/estado')
      .then(async (r) => {
        if (vigente) {
          setAutorizado(r.autorizado);
          if (r.autorizado) setPerfiles(await solicitar('/docente/perfiles'));
        }
      })
      .catch((e) => {
        if (vigente) setError(e.message);
      })
      .finally(() => {
        if (vigente) setCargando(false);
      });
    return () => {
      vigente = false;
    };
  }, []);
  async function accion(fn: () => Promise<void>) {
    setError('');
    setAviso('');
    setOcupado(true);
    try {
      await fn();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setOcupado(false);
    }
  }
  function editar(perfil: Perfil | 'nuevo') {
    setEditor(perfil);
    setNombre(perfil === 'nuevo' ? '' : perfil.nombre);
    setEdad(perfil === 'nuevo' || perfil.edad === null ? '' : String(perfil.edad));
    setAvatar(perfil === 'nuevo' ? 'zorro' : perfil.avatar);
  }
  async function ver(perfil: Perfil) {
    setSeleccion(perfil);
    setResultados(await solicitar('/resultados?perfil=' + perfil.id));
  }
  if (cargando) return <div className="estado-vacio">Cargando…</div>;
  if (!autorizado)
    return (
      <section className="estado-vacio docente-login">
        <Shield size={54} />
        <h1>Acceso docente</h1>
        <p>Administra perfiles, informes y respaldos.</p>
        <small>Acceso local, no es autenticación institucional. Usa apodos, no datos sensibles.</small>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void accion(async () => {
              await solicitar('/docente/entrar', 'POST', { clave });
              setAutorizado(true);
              setClave('');
              await cargar();
            });
          }}
        >
          <label>
            Contraseña
            <input
              type="password"
              autoComplete="current-password"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              required
            />
          </label>
          <button className="boton principal" disabled={ocupado}>
            Ingresar
          </button>
        </form>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </section>
    );
  return (
    <section className="pagina-docente">
      <header className="cabecera-docente">
        <div>
          <h1>Panel docente</h1>
          <p>Perfiles e informes de este navegador</p>
        </div>
        <button
          className="boton secundario"
          onClick={() =>
            void accion(async () => {
              await solicitar('/docente/salir', 'POST', {});
              setAutorizado(false);
              setSeleccion(null);
            })
          }
        >
          <LogOut /> Salir
        </button>
      </header>
      <div className="segmentos">
        <button aria-pressed={tab === 'perfiles'} onClick={() => setTab('perfiles')}>
          Estudiantes
        </button>
        <button aria-pressed={tab === 'datos'} onClick={() => setTab('datos')}>
          Datos y seguridad
        </button>
      </div>
      {tab === 'perfiles' ? (
        <>
          <div className="cabecera-lista">
            <b>{perfiles.length} perfiles</b>
            <div className="acciones-docente">
              <button className="boton secundario" disabled={ocupado} onClick={() => void accion(() => descargar("/docente/reporte-general"))}>
                <Download /> Excel general
              </button>
              <button className="boton principal" onClick={() => editar('nuevo')}>
                <Plus /> Nuevo perfil
              </button>
            </div>
          </div>
          <div className="lista-perfiles-docente">
            {perfiles.slice(p * cantidad, (p + 1) * cantidad).map((perfil) => (
              <article className="fila-perfil" key={perfil.id}>
                <Figura id={perfil.avatar as FiguraId} tamano={42} />
                <button
                  className="texto-enlace perfil-nombre"
                  onClick={() => void accion(() => ver(perfil))}
                >
                  <b>{perfil.nombre}</b>
                  <small>
                    {perfil.id} · {perfil.activo ? 'Activo' : 'Archivado'}
                  </small>
                </button>
                <button
                  className="icono"
                  aria-label={'Editar ' + perfil.nombre}
                  onClick={() => editar(perfil)}
                >
                  <Edit3 />
                </button>
                <button
                  className="icono"
                  aria-label={'Descargar reporte de ' + perfil.nombre}
                  disabled={ocupado}
                  onClick={() => void accion(() => descargar('/docente/reporte/' + perfil.id))}
                >
                  <Download />
                </button>
              </article>
            ))}
            {!perfiles.length && (
              <p className="estado-vacio">Crea el primer perfil para comenzar.</p>
            )}
          </div>
          <Paginador pagina={p} total={total} cambiar={setPagina} />
        </>
      ) : (
        <div className="datos-docente">
          <section>
            <h2>Respaldos</h2>
            <button className="boton principal" disabled={ocupado} onClick={() => void accion(() => descargar("/docente/respaldo"))}>
              <Download /> Descargar respaldo
            </button>
            <button className="boton secundario" disabled={ocupado} onClick={() => void accion(() => descargar("/docente/respaldo-previo"))}>Descargar copia anterior a restauración</button>
            <label>
              Restaurar copia (JSON)
              <input
                type="file"
                accept=".json,application/json"
                onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
              />
            </label>
            <button
              className="boton secundario"
              disabled={!archivo || ocupado}
              onClick={() => setConfirmar(true)}
            >
              <Undo2 /> Restaurar
            </button>
            <small>
              Los datos se guardan en este navegador, no en un servidor. Descarga copias JSON periódicas y guárdalas en un lugar seguro. Los reportes Excel no son respaldos restaurables.
            </small>
          </section>
        </div>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {aviso && <p role="status">{aviso}</p>}
      {editor && (
        <Modal
          titulo={editor === 'nuevo' ? 'Crear perfil' : 'Editar perfil'}
          alCerrar={() => setEditor(null)}
        >
          <form
            className="form-perfil"
            onSubmit={(e) => {
              e.preventDefault();
              void accion(async () => {
                await solicitar(
                  '/docente/perfiles' + (editor === 'nuevo' ? '' : '/' + editor.id),
                  editor === 'nuevo' ? 'POST' : 'PUT',
                  { nombre, edad: edad === '' ? null : Number(edad), avatar },
                );
                setEditor(null);
                await cargar();
              });
            }}
          >
            <label>
              Apodo
              <input
                maxLength={35}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </label>
            <label>
              Edad (opcional)
              <input
                type="number"
                min={3}
                max={18}
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
              />
            </label>
            <div className="avatares">
              {FIGURAS.slice(0, 8).map((id) => (
                <button
                  type="button"
                  aria-label={'Avatar ' + id}
                  aria-pressed={avatar === id}
                  key={id}
                  onClick={() => setAvatar(id)}
                >
                  <Figura id={id} tamano={40} />
                </button>
              ))}
            </div>
            <button className="boton principal" disabled={ocupado}>
              Guardar perfil
            </button>
            {editor !== 'nuevo' && (
              <button
                type="button"
                className="boton secundario"
                disabled={ocupado}
                onClick={() => {
                  if (
                    !window.confirm(
                      editor.activo
                        ? '¿Archivar este perfil? Se conservarán sus resultados.'
                        : '¿Reactivar este perfil?',
                    )
                  )
                    return;
                  void accion(async () => {
                    await solicitar('/docente/perfiles/' + editor.id, 'PUT', {
                      activo: !editor.activo,
                    });
                    setEditor(null);
                    await cargar();
                  });
                }}
              >
                <Archive /> {editor.activo ? 'Archivar' : 'Reactivar'}
              </button>
            )}
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
          </form>
        </Modal>
      )}
      {seleccion && (
        <Modal
          titulo={'Progreso de ' + seleccion.nombre}
          alCerrar={() => setSeleccion(null)}
        >
          <div className="metricas-resultado">
            <div>
              <strong>{resultados.length}</strong>
              <span>Partidas</span>
            </div>
            <div>
              <strong>{resultados.reduce((a, r) => a + r.errores, 0)}</strong>
              <span>Errores</span>
            </div>
            <div>
              <strong>{resultados.reduce((a, r) => a + r.ayudas, 0)}</strong>
              <span>Ayudas</span>
            </div>
          </div>
          <div className="barras-docente">
            {JUEGOS.map((j) => {
              const n = resultados.filter((r) => r.juego === j.id).length;
              return (
                <div key={j.id}>
                  <span>{j.nombre}</span>
                  <div>
                    <i
                      style={{
                        width: (n / Math.max(1, resultados.length)) * 100 + '%',
                      }}
                    />
                  </div>
                  <b>{n}</b>
                </div>
              );
            })}
          </div>
          <button className="boton principal" disabled={ocupado} onClick={() => void accion(() => descargar("/docente/reporte/" + seleccion.id))}>
            <Download /> Excel actualizado
          </button>
        </Modal>
      )}
      {confirmar && (
        <Modal titulo="Restaurar respaldo" alCerrar={() => setConfirmar(false)}>
          <p>
            Se reemplazarán los perfiles y resultados actuales. Primero se guardará una copia local recuperable; descarga también un respaldo JSON antes de continuar.
          </p>
          <button
            className="boton principal"
            disabled={ocupado}
            onClick={() =>
              void accion(async () => {
                if (!archivo) return;
                await solicitar(
                  '/docente/restaurar',
                  'POST',
                  JSON.parse(await archivo.text()),
                );
                setConfirmar(false);
                setArchivo(null);
                setAviso('Respaldo restaurado.');
                await cargar();
              })
            }
          >
            Confirmar restauración
          </button>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </Modal>
      )}
    </section>
  );
}
