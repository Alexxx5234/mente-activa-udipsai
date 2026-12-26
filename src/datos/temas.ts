import type { JuegoId, Tema } from '../modelo/tipos';
export const NOMBRES_TEMAS: Record<Tema, string> = {
  dibujos: 'Dibujos',
  vocales: 'Vocales',
  numeros: 'Números',
  matematicas: 'Matemáticas',
};
export function temasDeJuego(id: JuegoId): Tema[] {
  if (
    [
      'imagen-faltante',
      'encuentra-animal',
      'memorama',
      'codigo-secreto',
      'detective-visual',
    ].includes(id)
  )
    return ['dibujos', 'vocales', 'numeros', 'matematicas'];
  if (id === 'secuencia-mental') return ['numeros'];
  return ['dibujos'];
}

import { figurasDelTema, VOCALES, NUMEROS } from '../recursos/Ilustracion';
import type { Nivel } from '../modelo/tipos';
import type { FiguraId } from '../recursos/Ilustracion';

export function figurasInfantiles(tema: Tema, nivel: Nivel): readonly FiguraId[] {
  if (tema === 'vocales') return VOCALES.slice(0, 5);
  if (tema === 'numeros') return NUMEROS.slice(0, nivel <= 2 ? 6 : 10);
  if (tema === 'matematicas')
    return [
      'signo-suma',
      'signo-resta',
      'signo-igual',
      'numero-1',
      'numero-2',
      'numero-3',
      'numero-4',
      'numero-5',
    ];
  return figurasDelTema(tema);
}
