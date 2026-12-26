import { describe, it, expect } from 'vitest';
import { crearTarjetas, sonPareja } from './memorama/reglas';
import { DEFINICIONES } from './registro';
import { figurasDelTema } from '../recursos/Ilustracion';
import { DIFICULTAD, nivelesDeJuego } from '../datos/dificultad';
import { JUEGOS } from '../datos/catalogo';
import { leerCatalogo, rutaCatalogo } from '../datos/navegacionCatalogo';
import type { Nivel, Tema } from '../modelo/tipos';
describe('Variantes educativas', () => {
  for (const tema of ['vocales', 'numeros', 'matematicas'] as Tema[])
    for (const nivel of [1, 2, 3, 4] as Nivel[])
      it(tema + ' nivel ' + nivel, () => {
        for (const id of [
          'imagen-faltante',
          'encuentra-animal',
          'codigo-secreto',
          'detective-visual',
        ]) {
          const d = DEFINICIONES.find((x) => x.id === id)!;
          const r = d.crear(nivel, 'clasico', Math.random, tema);
          expect(r.objetivo.length).toBeGreaterThan(0);
          if (r.contenido.tipo === 'imagen')
            expect(
              r.contenido.figuras.every((x) => figurasDelTema(tema).includes(x)),
            ).toBe(true);
        }
        const tarjetas = crearTarjetas(nivel, 'asociaciones', false, Math.random, tema);
        expect(tarjetas).toHaveLength(DIFICULTAD.parejas[nivel - 1] * 2);
        for (const t of tarjetas)
          expect(tarjetas.filter((x) => sonPareja(t, x))).toHaveLength(1);
        if (tema === 'matematicas') {
          for (const t of tarjetas.filter((x) => x.texto)) {
            const [a, op, b] = t.texto!.split(' ');
            expect(op === '+' ? Number(a) + Number(b) : Number(a) - Number(b)).toBe(
              Number(t.figura.split('-')[1]),
            );
          }
        }
      });
});

it('dificultades dependen del tema', () => {
  const juego = JUEGOS.find((j) => j.id === 'encuentra-animal')!;
  expect(nivelesDeJuego(juego, 'vocales')[0]).toBe('2 vocales');
  expect(nivelesDeJuego(juego, 'matematicas')[3]).toBe('5 elementos matemáticos');
});
it('recuerda rango y página de catálogo', () => {
  const params = new URLSearchParams('edad=9-12&pagina=1');
  expect(leerCatalogo(params)).toEqual({ edad: '9-12', pagina: 1 });
  expect(rutaCatalogo(params)).toBe('/?edad=9-12&pagina=1');
  expect(leerCatalogo(new URLSearchParams('edad=invalida&pagina=-3'))).toEqual({
    edad: 'todas',
    pagina: 0,
  });
});
