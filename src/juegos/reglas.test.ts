import { describe, expect, it } from 'vitest';
import { DEFINICIONES } from './registro';
import { mismasRespuestas } from '../compartido/azar';
import { crearTarjetas, sonPareja } from './memorama/reglas';
import { crearSecuencia } from './secuencia-mental/reglas';
import { DIFICULTAD } from '../datos/dificultad';
import { cumpleCriterio } from './colores-formas/reglas';
import type { Nivel } from '../modelo/tipos';

function semilla(inicial: number) {
  let estado = inicial;
  return () => {
    estado = (estado * 1664525 + 1013904223) >>> 0;
    return estado / 4294967296;
  };
}

describe.each(DEFINICIONES)('$id: retos resolubles', (definicion) => {
  it.each([1, 2, 3, 4] as Nivel[])('nivel %i, con 40 variantes', (nivel) => {
    for (let n = 1; n <= 40; n += 1) {
      const ronda = definicion.crear(nivel, 'clasico', semilla(n));
      const c = ronda.contenido;
      expect(ronda.objetivo.length).toBeGreaterThan(0);
      expect(mismasRespuestas(ronda.objetivo, ronda.objetivo, ronda.orden)).toBe(true);
      expect(mismasRespuestas([], ronda.objetivo, ronda.orden)).toBe(false);
      expect(mismasRespuestas(['imposible'], ronda.objetivo, ronda.orden)).toBe(false);
      if (c.tipo === 'imagen') {
        expect(new Set(c.figuras).size).toBe(c.figuras.length);
        expect(new Set(c.opciones).size).toBe(c.opciones.length);
        for (const faltante of ronda.objetivo) {
          expect(c.figuras).toContain(faltante);
          expect(c.opciones).toContain(faltante);
        }
        expect(ronda.objetivo).toHaveLength(1);
        expect(c.figuras).toHaveLength(DIFICULTAD.imagen.figuras[nivel - 1]);
        expect(c.opciones).toHaveLength(DIFICULTAD.imagen.opciones[nivel - 1]);
      }
      if (c.tipo === 'animal') {
        expect(c.tablero.filter((a) => a === c.animal)).toHaveLength(1);
        expect(c.tablero[Number(ronda.objetivo[0])]).toBe(c.animal);
      }
      if (c.tipo === 'formas') {
        expect(c.figuras.some((f) => !ronda.objetivo.includes(f.id))).toBe(true);
        for (const f of c.figuras) {
          const cumple =
            c.criterio === 'distintos'
              ? f.forma !== c.modelo.forma && f.color !== c.modelo.color
              : (c.criterio === 'color' || f.forma === c.modelo.forma) &&
                (c.criterio === 'forma' || f.color === c.modelo.color);
          expect(ronda.objetivo.includes(f.id)).toBe(cumple);
        }
      }
      if (c.tipo === 'historia') {
        expect(c.mezcladas.map((e) => e.id).sort()).toEqual(
          c.escenas.map((e) => e.id).sort(),
        );
        expect(c.mezcladas.map((e) => e.id)).not.toEqual(ronda.objetivo);
      }
      if (c.tipo === 'codigo') {
        expect(new Set(c.mensaje).size).toBe(c.claves.length);
        expect(ronda.objetivo.map((numero) => c.claves[+numero - 1])).toEqual(
          c.mensaje,
        );
      }
      if (c.tipo === 'detective') {
        const cambios = c.antes.flatMap((f, i) =>
          f !== c.despues[i] ? [String(i)] : [],
        );
        expect([...ronda.objetivo].sort()).toEqual(cambios.sort());
      }
      if (c.tipo === 'ruta') {
        expect(new Set(c.recorrido).size).toBe(c.recorrido.length);
        expect(c.recorrido).toHaveLength(DIFICULTAD.ruta.pasos[nivel - 1]);
        c.recorrido.forEach((casilla, i) => {
          expect(+casilla).toBeGreaterThanOrEqual(0);
          expect(+casilla).toBeLessThan(c.lado ** 2);
          if (i === 0) return;
          const anterior = +c.recorrido[i - 1];
          const distancia =
            Math.abs(Math.floor(+casilla / c.lado) - Math.floor(anterior / c.lado)) +
            Math.abs((+casilla % c.lado) - (anterior % c.lado));
          expect(distancia).toBe(1);
        });
      }
    }
  });
});

describe('Memorama', () => {
  it.each([1, 2, 3, 4] as Nivel[])('conserva parejas válidas en nivel %i', (nivel) => {
    for (const modo of ['clasico', 'asociaciones'] as const) {
      const tarjetas = crearTarjetas(nivel, modo, false, semilla(42));
      expect(tarjetas).toHaveLength(DIFICULTAD.parejas[nivel - 1] * 2);
      expect(new Set(tarjetas.map((t) => t.id)).size).toBe(tarjetas.length);
      for (const tarjeta of tarjetas) {
        const pareja = tarjetas.filter((t) => sonPareja(t, tarjeta));
        expect(pareja).toHaveLength(1);
        expect(sonPareja(tarjeta, tarjeta)).toBe(false);
        if (modo === 'asociaciones')
          expect(pareja[0].palabra).not.toBe(tarjeta.palabra);
      }
    }
  });
  it('la práctica siempre contiene dos parejas', () => {
    expect(crearTarjetas(4, 'asociaciones', true)).toHaveLength(4);
  });
});

describe('Comparación de respuestas', () => {
  it('rechaza duplicados cuando se selecciona un conjunto', () => {
    expect(mismasRespuestas(['a', 'a'], ['a', 'b'], false)).toBe(false);
    expect(mismasRespuestas(['b', 'a'], ['a', 'b'], false)).toBe(true);
  });
  it('distingue el orden y permite números repetidos en secuencias', () => {
    expect(mismasRespuestas(['2', '1'], ['1', '2'], true)).toBe(false);
    expect(mismasRespuestas(['2', '2'], ['2', '2'], true)).toBe(true);
  });
  it('la modalidad inversa exige realmente invertir', () => {
    const normal = crearSecuencia(4, 'clasico', semilla(94));
    const inversa = crearSecuencia(4, 'inverso', semilla(94));
    expect(inversa.objetivo).toEqual([...normal.objetivo].reverse());
    expect(inversa.objetivo).not.toEqual(normal.objetivo);
  });
});

describe('Criterio de exclusión', () => {
  it('rechaza cualquier coincidencia de forma O de color', () => {
    const modelo = { id: 'm', forma: 'cuadrado', color: 'azul' } as const;
    expect(
      cumpleCriterio({ ...modelo, id: 'a', forma: 'circulo' }, modelo, 'distintos'),
    ).toBe(false);
    expect(
      cumpleCriterio({ ...modelo, id: 'b', color: 'rojo' }, modelo, 'distintos'),
    ).toBe(false);
    expect(
      cumpleCriterio(
        { ...modelo, id: 'c', forma: 'circulo', color: 'rojo' },
        modelo,
        'distintos',
      ),
    ).toBe(true);
  });
});
