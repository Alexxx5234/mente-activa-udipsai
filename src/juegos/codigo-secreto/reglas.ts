import { DIFICULTAD } from '../../datos/dificultad';
import { elegir, mezclar } from '../../compartido/azar';
import { figurasDelTema } from '../../recursos/Ilustracion';
import type { CrearRonda } from '../tipos';

export const crearCodigo: CrearRonda = (
  nivel,
  _modo,
  azar = Math.random,
  tema = 'dibujos',
) => {
  const claves = mezclar(figurasDelTema(tema), azar).slice(
    0,
    DIFICULTAD.codigo.claves[nivel - 1],
  );
  // Cada clave aparece al menos una vez para evitar mensajes triviales.
  const mensaje = mezclar(
    [
      ...claves,
      ...Array.from(
        { length: DIFICULTAD.codigo.simbolos[nivel - 1] - claves.length },
        () => elegir(claves, azar),
      ),
    ],
    azar,
  );
  return {
    contenido: { tipo: 'codigo', claves, mensaje },
    objetivo: mensaje.map((f) => String(claves.indexOf(f) + 1)),
    orden: true,
    observacionMs: claves.length * 3500,
    instruccion: 'Selecciona el número de cada elemento, en el orden del mensaje.',
    detalle: `${claves.length} claves · ${mensaje.length} símbolos`,
  };
};
