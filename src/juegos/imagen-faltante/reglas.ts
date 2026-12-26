import { elegir, mezclar } from '../../compartido/azar';
import { FIGURAS } from '../../recursos/Ilustracion';
import { figurasInfantiles } from '../../datos/temas';
import { DIFICULTAD } from '../../datos/dificultad';
import type { CrearRonda } from '../tipos';

export const crearImagen: CrearRonda = (
  nivel,
  _modo,
  azar = Math.random,
  tema = 'dibujos',
) => {
  const grupo =
    tema === 'dibujos'
      ? elegir([FIGURAS.slice(0, 8), FIGURAS.slice(8)], azar)
      : figurasInfantiles(tema, nivel);
  const figuras = mezclar(grupo, azar).slice(0, DIFICULTAD.imagen.figuras[nivel - 1]);
  const faltante = elegir(figuras, azar);
  const opciones = mezclar(
    [
      faltante,
      ...mezclar(
        grupo.filter((f) => f !== faltante),
        azar,
      ).slice(0, DIFICULTAD.imagen.opciones[nivel - 1] - 1),
    ],
    azar,
  );
  return {
    contenido: { tipo: 'imagen', figuras, opciones },
    objetivo: [faltante],
    orden: false,
    observacionMs: 10000 + nivel * 1000,
    instruccion: '¿Cuál falta? Toca el que falta.',
    detalle: `${figuras.length} elementos · ${opciones.length} opciones · falta 1`,
  };
};
