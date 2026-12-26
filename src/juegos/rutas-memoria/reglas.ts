import { DIFICULTAD } from '../../datos/dificultad';
import { elegir, mezclar } from '../../compartido/azar';
import type { Azar } from '../../compartido/azar';
import type { CrearRonda } from '../tipos';

export function crearCamino(lado: number, longitud: number, azar: Azar) {
  const explorar = (camino: number[]): number[] | null => {
    if (camino.length === longitud) return camino;
    const actual = camino[camino.length - 1];
    const fila = Math.floor(actual / lado),
      columna = actual % lado;
    const vecinos = [
      fila > 0 ? actual - lado : -1,
      fila < lado - 1 ? actual + lado : -1,
      columna > 0 ? actual - 1 : -1,
      columna < lado - 1 ? actual + 1 : -1,
    ].filter((n) => n >= 0 && !camino.includes(n));
    for (const siguiente of mezclar(vecinos, azar)) {
      const resultado = explorar([...camino, siguiente]);
      if (resultado) return resultado;
    }
    return null;
  };
  const inicio = elegir(
    Array.from({ length: lado * lado }, (_, i) => i),
    azar,
  );
  const camino = explorar([inicio]);
  if (!camino) throw new Error('No se pudo construir el recorrido.');
  return camino.map(String);
}

export const crearRuta: CrearRonda = (nivel, _modo, azar = Math.random) => {
  const lado = DIFICULTAD.ruta.lado[nivel - 1];
  const recorrido = crearCamino(lado, DIFICULTAD.ruta.pasos[nivel - 1], azar);
  return {
    contenido: { tipo: 'ruta', lado, recorrido },
    objetivo: recorrido,
    orden: true,
    observacionMs: recorrido.length * 2800,
    instruccion: 'Toca las casillas siguiendo el camino, desde el primer paso.',
    detalle: `${recorrido.length} pasos · cuadrícula ${lado} × ${lado}`,
  };
};
