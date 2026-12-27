import type { Ronda } from './tipos';
import { NOMBRES_FIGURAS } from '../recursos/Ilustracion';
export function narrarRonda(r: Ronda, observando: boolean, turno: number): string {
  const c = r.contenido,
    n = (ids: (keyof typeof NOMBRES_FIGURAS)[]) =>
      ids.map((id) => NOMBRES_FIGURAS[id]).join(', ');
  if (c.tipo === 'imagen')
    return observando
      ? 'Observa y recuerda: ' + n(c.figuras) + '.'
      : '¿Cuál falta? Opciones: ' + n(c.opciones) + '.';
  if (c.tipo === 'secuencia')
    return observando
      ? c.modo === 'paso'
        ? 'Número ' + c.numeros[turno] + '.'
        : 'Memoriza estos números: ' + c.numeros.join(', ') + '.'
      : r.instruccion;
  if (c.tipo === 'animal')
    return r.instruccion + ' Modelo: ' + NOMBRES_FIGURAS[c.animal] + '.';
  if (c.tipo === 'formas') {
    const forma = { circulo: 'círculo', cuadrado: 'cuadrado', triangulo: 'triángulo' }[c.modelo.forma];
    return (
      r.instruccion +
      ' ' +
      (c.criterio === 'forma'
        ? forma
        : c.criterio === 'color'
          ? c.modelo.color
          : 'Modelo: ' + forma + ' ' + c.modelo.color) +
      '.'
    );
  }
  if (c.tipo === 'historia')
    return (
      (observando
        ? 'Recuerda la historia: ' + c.escenas.map((e) => e.texto).join('. ')
        : r.instruccion.replace(/\.$/, '')) + '.'
    );
  if (c.tipo === 'codigo')
    return observando
      ? 'Recuerda las claves: ' +
          c.claves.map((f, i) => NOMBRES_FIGURAS[f] + ' es ' + (i + 1)).join('. ')
      : r.instruccion + ' ' + n(c.mensaje);
  if (c.tipo === 'detective')
    return observando ? 'Recuerda los elementos: ' + n(c.antes) : r.instruccion;
  if (c.tipo === 'ruta')
    return observando
      ? 'Observa el recorrido. ' +
          c.recorrido
            .map(
              (v, i) =>
                'Paso ' +
                (i + 1) +
                ', fila ' +
                (Math.floor(Number(v) / c.lado) + 1) +
                ', columna ' +
                ((Number(v) % c.lado) + 1),
            )
            .join('. ')
      : r.instruccion;
  return r.instruccion;
}
