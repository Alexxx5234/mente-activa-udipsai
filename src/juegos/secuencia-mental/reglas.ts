import { DIFICULTAD } from '../../datos/dificultad';
import type { CrearRonda } from '../tipos';

export const crearSecuencia: CrearRonda = (nivel, modo, azar = Math.random) => {
  const numeros = Array.from({ length: DIFICULTAD.secuencia[nivel - 1] }, () =>
    String(Math.floor(azar() * 9) + 1),
  );
  return {
    contenido: { tipo: 'secuencia', numeros, modo },
    objetivo: modo === 'inverso' ? [...numeros].reverse() : numeros,
    orden: true,
    observacionMs: numeros.length * 1600 + 1000,
    instruccion:
      modo === 'inverso'
        ? 'Selecciona los números desde el último hasta el primero.'
        : 'Selecciona los números en el mismo orden.',
    detalle: `${numeros.length} números · ${
      modo === 'inverso'
        ? 'orden inverso'
        : modo === 'paso'
          ? 'uno por uno'
          : 'mismo orden'
    }`,
  };
};
