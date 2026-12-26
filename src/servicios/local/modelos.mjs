export const AVATARES = [
  'zorro',
  'conejo',
  'oso',
  'gato',
  'buho',
  'tortuga',
  'pez',
  'pajaro',
];
export const JUEGOS = [
  'imagen-faltante',
  'memorama',
  'secuencia-mental',
  'encuentra-animal',
  'colores-formas',
  'ordena-historia',
  'codigo-secreto',
  'detective-visual',
  'rutas-memoria',
];
export const NOMBRES = [
  '¿Qué imagen falta?',
  'Memorama',
  'Secuencia mental',
  'Encuentra el elemento',
  'Colores y formas',
  'Ordena la historia',
  'Código secreto',
  'Detective visual',
  'Rutas de memoria',
];
export const AJUSTES = Object.freeze({
  sonido: true,
  voz: true,
  musica: true,
  volumenSonido: 75,
  volumenVoz: 90,
  volumenMusica: 25,
  velocidad: 0.85,
  brillo: 100,
  texto: 100,
  contraste: 'normal',
  narrarPuntero: false,
  resaltar: true,
  movimientoReducido: false,
  observacion: 'normal',
});
export function normalizarAjustes(a = {}) {
  if (!a || typeof a !== 'object') a = {};
  const r = { ...AJUSTES };
  for (const k of [
    'sonido',
    'voz',
    'musica',
    'narrarPuntero',
    'resaltar',
    'movimientoReducido',
  ])
    if (typeof a[k] === 'boolean') r[k] = a[k];
  for (const [k, min, max] of [
    ['volumenSonido', 0, 100],
    ['volumenVoz', 0, 100],
    ['volumenMusica', 0, 100],
    ['velocidad', 0.6, 1.3],
    ['brillo', 55, 100],
    ['texto', 90, 150],
  ])
    if (Number.isFinite(a[k])) r[k] = Math.min(max, Math.max(min, a[k]));
  if (['normal', 'oscuro', 'alto'].includes(a.contraste)) r.contraste = a.contraste;
  if (['normal', 'amplia', 'manual'].includes(a.observacion))
    r.observacion = a.observacion;
  return r;
}
export function validarPerfil(p) {
  if (!p || typeof p.nombre !== 'string') throw new Error('Escribe un apodo.');
  const nombre = p.nombre.trim();
  if (
    !nombre ||
    nombre.length > 35 ||
    /^[=+\-@]/.test(nombre) ||
    /[\u0000-\u001f]/.test(nombre)
  )
    throw new Error('Usa un apodo de 1 a 35 caracteres, sin fórmulas.');
  const edad = p.edad === '' || p.edad == null ? null : Number(p.edad);
  if (edad !== null && (!Number.isInteger(edad) || edad < 3 || edad > 18))
    throw new Error('Edad entre 3 y 18, o déjala vacía.');
  return {
    nombre,
    edad,
    avatar: AVATARES.includes(p.avatar) ? p.avatar : 'zorro',
    ajustes: normalizarAjustes(p.ajustes),
  };
}
export function validarResultado(r) {
  if (
    !r ||
    !/^[a-zA-Z0-9_-]{1,100}$/.test(r.id) ||
    !/^[a-zA-Z0-9_-]{1,100}$/.test(r.perfil) ||
    !JUEGOS.includes(r.juego) ||
    ![1, 2, 3, 4].includes(r.nivel) ||
    !['clasico', 'asociaciones', 'paso', 'inverso'].includes(r.modo) ||
    !['dibujos', 'vocales', 'numeros', 'matematicas'].includes(r.tema) ||
    !['normal', 'amplia', 'manual', 'mixta'].includes(r.observacion)
  )
    throw new Error('Partida inválida.');
  const numeros = ['aciertos', 'errores', 'ayudas', 'primera', 'total', 'segundos'];
  if (
    !numeros.every((k) => Number.isSafeInteger(r[k]) && r[k] >= 0 && r[k] <= 1000000) ||
    r.total < 1 ||
    r.total > 20 ||
    r.aciertos !== r.total ||
    r.primera > r.aciertos
  )
    throw new Error('Solo se guardan partidas completas válidas.');
  const resultado = {
    version: 2,
    id: r.id,
    perfil: r.perfil,
    juego: r.juego,
    nivel: r.nivel,
    modo: r.modo,
    tema: r.tema,
    observacion: r.observacion,
    fecha: new Date().toISOString(),
    detalle: String(r.detalle ?? '').slice(0, 180),
  };
  for (const k of numeros) resultado[k] = r[k];
  // Impide que una descripción se interprete como fórmula al abrir el CSV.
  if (/^[=+\-@\t\r]/.test(resultado.detalle))
    resultado.detalle = "'" + resultado.detalle;
  return resultado;
}
