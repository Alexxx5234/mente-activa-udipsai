import { DIFICULTAD } from '../../datos/dificultad';
import { elegir, mezclar } from '../../compartido/azar';
import { figurasDelTema } from '../../recursos/Ilustracion';
import type { CrearRonda } from '../tipos';

export const crearDetective: CrearRonda = (
  nivel,
  _modo,
  azar = Math.random,
  tema = 'dibujos',
) => {
  const cantidad = DIFICULTAD.detective.objetos[nivel - 1];
  const cambios = DIFICULTAD.detective.cambios[nivel - 1];
  const grupo = figurasDelTema(tema);
  const antes = mezclar(grupo, azar).slice(0, cantidad);
  while (antes.length < cantidad) antes.push(elegir(grupo, azar));
  const lugares = mezclar(
    antes.map((_, i) => i),
    azar,
  ).slice(0, cambios);
  const despues = antes.map((f, i) =>
    lugares.includes(i)
      ? elegir(
          figurasDelTema(tema).filter((otro) => otro !== f),
          azar,
        )
      : f,
  );
  return {
    contenido: { tipo: 'detective', antes, despues, columnas: nivel === 1 ? 2 : 3 },
    objetivo: lugares.map(String),
    orden: false,
    observacionMs: 8000 + nivel * 1500,
    instruccion: `Marca ${
      cambios === 1 ? 'el lugar que cambió' : `los ${cambios} lugares que cambiaron`
    }.`,
    detalle: `${cantidad} objetos · ${cambios} cambios`,
  };
};
