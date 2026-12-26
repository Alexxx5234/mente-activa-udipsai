import { validarPerfil, validarResultado, normalizarAjustes } from './modelos.mjs';

// Un único documento por navegador y origen; no se envía ningún dato a la red.
export const CLAVE_DATOS = 'udipsai.mente-activa.v1.datos';
// Clave de demostración original, compartida en todos los navegadores.
// No constituye seguridad: cualquier persona puede inspeccionar el código cliente.
const CLAVE_DOCENTE_DEMO = 'Docente123';
const CLAVE_SESION = 'udipsai.mente-activa.v1.sesion-demo';
const DURACION_SESION = 4 * 60 * 60 * 1000;
const CLAVE_RECUPERACION = 'udipsai.mente-activa.v1.antes-restaurar';
const error = (mensaje) => { throw new Error(mensaje); };
function leer() {
  const texto = localStorage.getItem(CLAVE_DATOS);
  if (texto === null) return { version: 1, perfiles: [], resultados: [] };
  const b = JSON.parse(texto);
  if (b.version !== 1 || !Array.isArray(b.perfiles) || !Array.isArray(b.resultados))
    error('Los datos locales no se pueden leer. Conserva una copia antes de restaurar.');
  return b;
}
function guardar(b) {
  try { localStorage.setItem(CLAVE_DATOS, JSON.stringify(b)); }
  catch { error('No se pudo guardar en este navegador. Descarga un respaldo y libera espacio; no borres los datos sin respaldo.'); }
}
function autorizado() {
  const vence = Number(sessionStorage.getItem(CLAVE_SESION));
  if (vence > Date.now()) return true;
  sessionStorage.removeItem(CLAVE_SESION);
  return false;
}
function requiereDocente() { if (!autorizado()) error('Inicia sesión como docente.'); }
function validarRespaldo(b) {
  if (b?.version !== 1 || !Array.isArray(b.perfiles) || !Array.isArray(b.resultados)) error('Respaldo incompatible.');
  const perfiles = b.perfiles.map(p => {
    if (typeof p?.id !== 'string' || !/^[\w-]{1,100}$/.test(p.id) || !Number.isFinite(Date.parse(p.fecha))) error('Perfil inválido en el respaldo.');
    return {...validarPerfil(p), id:p.id, fecha:p.fecha, activo:p.activo === true};
  });
  const ids = new Set(perfiles.map(p=>p.id));
  if (ids.size !== perfiles.length || new Set(perfiles.map(p=>p.nombre.toLowerCase())).size !== perfiles.length) error('Perfiles o apodos duplicados.');
  const resultados = b.resultados.map(r=>{
    const v = validarResultado(r);
    if (!ids.has(r.perfil) || !Number.isFinite(Date.parse(r.fecha))) error('Partida inválida en el respaldo.');
    return {...v, fecha:r.fecha};
  });
  if (new Set(resultados.map(r=>r.id)).size !== resultados.length) error('Partidas duplicadas.');
  return {version:1,perfiles,resultados};
}
export async function solicitarLocal(ruta, metodo='GET', datos) {
  const url = new URL(ruta,'https://local.invalid');
  const path = url.pathname;
  if (path === '/docente/estado' && metodo === 'GET') return {autorizado:autorizado()};
  if (path === '/docente/entrar' && metodo === 'POST') {
    if (datos?.clave !== CLAVE_DOCENTE_DEMO) error('Contraseña incorrecta.');
    sessionStorage.setItem(CLAVE_SESION,String(Date.now() + DURACION_SESION));
    return {ok:true};
  }
  if (path.startsWith('/docente/')) requiereDocente();
  if (path === '/docente/salir' && metodo === 'POST') { sessionStorage.removeItem(CLAVE_SESION); return {ok:true}; }
  const b = leer();
  const perfil = id => b.perfiles.find(p=>p.id === id);
  if (path === '/perfiles' && metodo === 'GET') return b.perfiles.filter(p=>p.activo);
  if (path === '/docente/perfiles' && metodo === 'GET') return b.perfiles;
  if (path === '/resultados' && metodo === 'GET') {
    const id = url.searchParams.get('perfil');
    if (!perfil(id)?.activo && !autorizado()) error('Perfil no disponible.');
    return b.resultados.filter(r=>r.perfil===id).sort((a,b)=>b.fecha.localeCompare(a.fecha));
  }
  if (path === '/resultados' && metodo === 'POST') {
    const r=validarResultado(datos);
    if (!perfil(r.perfil)?.activo) error('Selecciona un perfil activo.');
    const anterior=b.resultados.find(x=>x.id===r.id);
    if (anterior) { if (anterior.perfil!==r.perfil) error('ID de partida duplicado.'); return anterior; }
    b.resultados.push(r); guardar(b); return r;
  }
  const ajuste=path.match(/^\/perfiles\/([\w-]+)\/ajustes$/);
  if (ajuste && metodo==='PUT') {
    const p=perfil(ajuste[1]); if (!p?.activo) error('Perfil no disponible.');
    p.ajustes=normalizarAjustes(datos); guardar(b); return {ok:true};
  }
  if (path==='/docente/perfiles' && metodo==='POST') {
    const p=validarPerfil(datos);
    if (b.perfiles.some(x=>x.nombre.toLowerCase()===p.nombre.toLowerCase())) error('Ese apodo ya existe.');
    const nuevo={...p,id:'EST-'+crypto.randomUUID(),fecha:new Date().toISOString(),activo:true};
    b.perfiles.push(nuevo); guardar(b); return nuevo;
  }
  const cambio=path.match(/^\/docente\/perfiles\/([\w-]+)$/);
  if (cambio && metodo==='PUT') {
    const p=perfil(cambio[1]); if (!p) error('Perfil no encontrado.');
    const cambios=validarPerfil({...p,...datos,ajustes:p.ajustes});
    if (b.perfiles.some(x=>x.id!==p.id && x.nombre.toLowerCase()===cambios.nombre.toLowerCase())) error('Ese apodo ya existe.');
    Object.assign(p,cambios,{activo:typeof datos?.activo==='boolean'?datos.activo:p.activo}); guardar(b); return p;
  }
  if (path==='/docente/restaurar' && metodo==='POST') {
    const nuevo=validarRespaldo(datos);
    // Si no se logra guardar la copia previa, no se reemplaza nada.
    localStorage.setItem(CLAVE_RECUPERACION,JSON.stringify({...b,fecha:new Date().toISOString()}));
    guardar(nuevo); return {ok:true};
  }
  error('Acción no encontrada.');
}
export async function prepararDescarga(ruta) {
  requiereDocente();
  const b=leer();
  if (ruta==='/docente/respaldo') return {nombre:'Respaldo_Mente_Activa.json',tipo:'application/json',bytes:JSON.stringify({...b,fecha:new Date().toISOString()},null,2)};
  if (ruta==='/docente/respaldo-previo') {
    const bytes=localStorage.getItem(CLAVE_RECUPERACION); if (!bytes) error('Todavía no hay una copia anterior a una restauración.');
    return {nombre:'Respaldo_Antes_Restaurar.json',tipo:'application/json',bytes};
  }
  const tipo='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  if (ruta==='/docente/reporte-general') {
    const {crearReporteGeneral}=await import('./reportes.mjs');
    return {nombre:'Reporte_General_Mente_Activa.xlsx',tipo,bytes:await crearReporteGeneral(b.perfiles,b.resultados)};
  }
  const m=ruta.match(/^\/docente\/reporte\/([\w-]+)$/);
  if (m) {
    const p=b.perfiles.find(p=>p.id===m[1]); if (!p) error('Perfil no encontrado.');
    const {crearReporte}=await import('./reportes.mjs');
    return {nombre:'Reporte_'+p.id+'.xlsx',tipo,bytes:await crearReporte(p,b.resultados.filter(r=>r.perfil===p.id))};
  }
  error('Descarga no encontrada.');
}
