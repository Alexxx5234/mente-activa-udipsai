import { DIFICULTAD } from '../../datos/dificultad';
import { mezclar } from '../../compartido/azar';
import type { Azar } from '../../compartido/azar';
import { figurasDelTema, NUMEROS } from '../../recursos/Ilustracion';
import type { FiguraId } from '../../recursos/Ilustracion';
import type { Modo, Nivel, Tema } from '../../modelo/tipos';

export interface Tarjeta {
  id: string;
  figura: FiguraId;
  palabra: boolean;
  texto?: string;
  voz?: string;
}
// Las asociaciones matemáticas tienen un resultado único por pareja.
export function crearTarjetas(
  nivel: Nivel,
  modo: Modo,
  practica = false,
  azar: Azar = Math.random,
  tema: Tema = 'dibujos',
): Tarjeta[] {
  const parejas = practica ? 2 : DIFICULTAD.parejas[nivel - 1];
  const grupo = tema === 'matematicas' ? NUMEROS : figurasDelTema(tema);
  return mezclar(
    mezclar(grupo, azar)
      .slice(0, parejas)
      .flatMap((figura) => {
        if (tema === 'matematicas') {
          const n = Number(figura.split('-')[1]);
          const a = nivel >= 3 ? n + 1 : Math.floor(n / 2),
            b = nivel >= 3 ? 1 : n - a;
          const operacion = nivel >= 3 ? `${a} − ${b}` : `${a} + ${b}`;
          return [
            { id: figura + '-a', figura, palabra: false },
            {
              id: figura + '-b',
              figura,
              palabra: true,
              texto: operacion,
              voz: `${a} ${nivel >= 3 ? 'menos' : 'más'} ${b}`,
            },
          ];
        }
        return [
          { id: figura + '-a', figura, palabra: false },
          { id: figura + '-b', figura, palabra: modo === 'asociaciones' },
        ];
      }),
    azar,
  );
}
export function sonPareja(a: Tarjeta, b: Tarjeta) {
  return a.id !== b.id && a.figura === b.figura;
}
