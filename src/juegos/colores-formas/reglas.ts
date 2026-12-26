import { elegir, mezclar } from '../../compartido/azar';
import { DIFICULTAD } from '../../datos/dificultad';
import type { CrearRonda, Forma, Contenido } from '../tipos';

const FORMAS: Forma['forma'][] = ['circulo', 'cuadrado', 'triangulo'];
const COLORES: Forma['color'][] = ['rojo', 'azul', 'amarillo'];
type Criterio = Extract<Contenido, { tipo: 'formas' }>['criterio'];

export function cumpleCriterio(f: Forma, modelo: Forma, criterio: Criterio): boolean {
  const forma = f.forma === modelo.forma;
  const color = f.color === modelo.color;
  if (criterio === 'distintos') return !forma && !color;
  if (criterio === 'forma') return forma;
  if (criterio === 'color') return color;
  return forma && color;
}
export const crearFormas: CrearRonda = (nivel, _modo, azar = Math.random) => {
  const cantidad = DIFICULTAD.formas[nivel - 1];
  const modelo: Forma = {
    id: 'modelo',
    forma: elegir(FORMAS, azar),
    color: elegir(COLORES, azar),
  };
  const criterio: Criterio =
    nivel === 1 ? 'forma' : nivel === 2 ? 'color' : nivel === 4 ? 'distintos' : 'ambos';
  const combinaciones = FORMAS.flatMap((forma) =>
    COLORES.map((color) => ({ id: '', forma, color })),
  );
  const aciertos = combinaciones.filter((f) => cumpleCriterio(f, modelo, criterio));
  const distractores = combinaciones.filter(
    (f) => !cumpleCriterio(f, modelo, criterio),
  );
  // Una respuesta inequívoca. En exclusión incluimos distractores que comparten solo una propiedad.
  const correctas = [elegir(aciertos, azar)];
  const otras =
    criterio === 'distintos'
      ? [
          ...mezclar(
            distractores.filter(
              (f) => f.forma === modelo.forma && f.color !== modelo.color,
            ),
            azar,
          ).slice(0, 1),
          ...mezclar(
            distractores.filter(
              (f) => f.color === modelo.color && f.forma !== modelo.forma,
            ),
            azar,
          ).slice(0, 1),
        ]
      : [];
  const completar = mezclar(
    distractores.filter((f) => !otras.includes(f)),
    azar,
  ).slice(0, cantidad - 1 - otras.length);
  const figuras = mezclar([...correctas, ...otras, ...completar], azar).map((f, i) => ({
    ...f,
    id: String(i),
  }));
  const instrucciones: Record<Criterio, string> = {
    forma: 'Elige la misma forma.',
    color: 'Elige el mismo color.',
    ambos: 'Elige la misma forma y el mismo color.',
    distintos: 'Elige una figura que NO tenga esta forma NI este color.',
  };
  return {
    contenido: { tipo: 'formas', modelo, criterio, figuras },
    objetivo: figuras
      .filter((f) => cumpleCriterio(f, modelo, criterio))
      .map((f) => f.id),
    orden: false,
    observacionMs: 0,
    instruccion: instrucciones[criterio],
    detalle: `${cantidad} figuras · ${criterio === 'distintos' ? 'ni forma ni color' : criterio === 'ambos' ? 'forma y color' : criterio}`,
  };
};
