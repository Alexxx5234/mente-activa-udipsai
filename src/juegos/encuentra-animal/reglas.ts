import { elegir, mezclar } from '../../compartido/azar';
import { figurasInfantiles } from '../../datos/temas';
import { DIFICULTAD } from '../../datos/dificultad';
import type { FiguraId } from '../../recursos/Ilustracion';
import type { CrearRonda } from '../tipos';

const ANIMALES: FiguraId[] = [
  'zorro',
  'conejo',
  'oso',
  'gato',
  'buho',
  'tortuga',
  'pez',
  'pajaro',
];
export const crearAnimal: CrearRonda = (
  nivel,
  _modo,
  azar = Math.random,
  tema = 'dibujos',
) => {
  const cantidad = DIFICULTAD.encontrar[nivel - 1];
  const grupo = tema === 'dibujos' ? ANIMALES : figurasInfantiles(tema, nivel);
  const animal = elegir(grupo, azar);
  const otros = mezclar(
    grupo.filter((a) => a !== animal),
    azar,
  ).slice(0, cantidad - 1);
  const tablero = mezclar([animal, ...otros], azar);
  return {
    contenido: { tipo: 'animal', animal, tablero },
    objetivo: [String(tablero.indexOf(animal))],
    orden: false,
    observacionMs: 0,
    instruccion: 'Toca el que es igual al modelo.',
    detalle: `${cantidad} elementos en el tablero`,
  };
};
