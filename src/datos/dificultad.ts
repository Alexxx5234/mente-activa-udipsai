import type { FichaJuego, Tema } from '../modelo/tipos';

// Una única fuente para las reglas de dificultad y sus etiquetas visibles.
export const DIFICULTAD = {
  imagen: { figuras: [2, 3, 3, 4], opciones: [2, 3, 3, 4] },
  encontrar: [2, 3, 4, 5],
  formas: [2, 3, 4, 5],
  parejas: [3, 4, 5, 6],
  historia: [2, 3, 4, 5],
  secuencia: [3, 4, 5, 6],
  codigo: { claves: [2, 2, 3, 4], simbolos: [2, 3, 4, 5] },
  detective: { objetos: [4, 6, 8, 9], cambios: [1, 1, 2, 2] },
  ruta: { lado: [3, 3, 4, 4], pasos: [2, 3, 4, 5] },
} as const;

const sustantivo: Record<Tema, string> = {
  dibujos: 'dibujos',
  vocales: 'vocales',
  numeros: 'números',
  matematicas: 'elementos matemáticos',
};

export function nivelesDeJuego(juego: Pick<FichaJuego, 'id'>, tema: Tema): string[] {
  switch (juego.id) {
    case 'imagen-faltante':
      return DIFICULTAD.imagen.figuras.map(
        (n, i) =>
          `${n} ${sustantivo[tema]} · ${DIFICULTAD.imagen.opciones[i]} opciones`,
      );
    case 'encuentra-animal':
      return DIFICULTAD.encontrar.map(
        (n) => `${n} ${tema === 'dibujos' ? 'animales' : sustantivo[tema]}`,
      );
    case 'colores-formas':
      return ['Misma forma', 'Mismo color', 'Forma y color', 'Ni forma ni color'].map(
        (nombre, i) => `${nombre} · ${DIFICULTAD.formas[i]} opciones`,
      );
    case 'memorama':
      return DIFICULTAD.parejas.map(
        (n) =>
          `${n} parejas de ${tema === 'matematicas' ? 'operaciones' : sustantivo[tema]}`,
      );
    case 'ordena-historia':
      return DIFICULTAD.historia.map((n) => `${n} escenas`);
    case 'codigo-secreto':
      return DIFICULTAD.codigo.claves.map(
        (n, i) => `${n} claves · ${DIFICULTAD.codigo.simbolos[i]} ${sustantivo[tema]}`,
      );
    case 'detective-visual':
      return DIFICULTAD.detective.objetos.map(
        (n, i) =>
          `${n} ${sustantivo[tema]} · ${DIFICULTAD.detective.cambios[i]} cambio${DIFICULTAD.detective.cambios[i] === 1 ? '' : 's'}`,
      );
    case 'rutas-memoria':
      return DIFICULTAD.ruta.pasos.map(
        (n, i) =>
          `${n} pasos · tablero ${DIFICULTAD.ruta.lado[i]} × ${DIFICULTAD.ruta.lado[i]}`,
      );
    case 'secuencia-mental':
      return DIFICULTAD.secuencia.map((n) => n + ' números');
  }
}
