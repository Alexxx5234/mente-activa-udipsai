import { describe, expect, it } from 'vitest';
import { JUEGOS, buscarJuego } from './catalogo';
import { instruccionesDeJuego } from './instrucciones';
import type { Nivel } from '../modelo/tipos';

describe('instrucciones detalladas', () => {
  it('incluye al menos cuatro pasos para cada uno de los nueve juegos', () => {
    expect(JUEGOS).toHaveLength(9);
    for (const juego of JUEGOS) {
      expect(instruccionesDeJuego(juego, 'dibujos', 'clasico', 1).length).toBeGreaterThanOrEqual(4);
    }
  });
  it('explica el criterio correspondiente a cada nivel de colores y formas', () => {
    const juego = buscarJuego('colores-formas')!;
    const textos = ['misma forma', 'mismo color', 'misma forma y el mismo color', 'forma y un color diferentes'];
    for (let i = 0; i < 4; i++) {
      expect(instruccionesDeJuego(juego, 'dibujos', 'clasico', (i + 1) as Nivel)[1]).toContain(textos[i]);
    }
  });
  it('distingue los modos de memoria y secuencias', () => {
    const memoria = buscarJuego('memorama')!;
    const secuencia = buscarJuego('secuencia-mental')!;
    expect(instruccionesDeJuego(memoria, 'numeros', 'asociaciones', 1)[1]).toContain('Tres');
    expect(instruccionesDeJuego(memoria, 'matematicas', 'clasico', 3)[1]).toContain('6 − 1');
    expect(instruccionesDeJuego(secuencia, 'numeros', 'paso', 1)[0]).toContain('uno por uno');
    expect(instruccionesDeJuego(secuencia, 'numeros', 'inverso', 1)[2]).toContain('orden inverso');
  });
});
