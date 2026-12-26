import { DIFICULTAD } from '../../datos/dificultad';
import { elegir, mezclar } from '../../compartido/azar';
import type { CrearRonda } from '../tipos';

export const HISTORIAS = [
  {
    nombre: 'Una flor en casa',
    escenas: [
      'Preparo la maceta',
      'Lleno con tierra',
      'Siembro la semilla',
      'Riego con agua',
      'Aparece un brote',
      'Se abre la flor',
    ],
  },
  {
    nombre: 'De oruga a mariposa',
    escenas: [
      'Un huevo en la hoja',
      'Nace la oruga',
      'La oruga come hojas',
      'La oruga crece',
      'Se forma la crisálida',
      'Sale la mariposa',
    ],
  },
  {
    nombre: 'Una manzana crece',
    escenas: [
      'Siembro una semilla',
      'La semilla germina',
      'Crece el arbolito',
      'El árbol florece',
      'Crece una manzana',
      'Recojo la manzana',
    ],
  },
];
export const crearHistoria: CrearRonda = (nivel, _modo, azar = Math.random) => {
  const historia = elegir(HISTORIAS, azar);
  const cantidad = DIFICULTAD.historia[nivel - 1];
  const indices = Array.from({ length: cantidad }, (_, i) =>
    Math.round((i * (historia.escenas.length - 1)) / (cantidad - 1)),
  );
  const escenas = indices.map((paso) => ({
    id: String(paso),
    texto: historia.escenas[paso],
    paso,
    historia: historia.nombre,
  }));
  let mezcladas = mezclar(escenas, azar);
  if (mezcladas.every((e, i) => e.id === escenas[i].id)) {
    mezcladas = [...mezcladas.slice(1), mezcladas[0]];
  }
  return {
    contenido: { tipo: 'historia', escenas, mezcladas },
    objetivo: escenas.map((e) => e.id),
    orden: true,
    observacionMs: escenas.length * 2500,
    instruccion: 'Toca las escenas para reconstruir la historia en orden.',
    detalle: `${escenas.length} escenas · ${historia.nombre}`,
  };
};
