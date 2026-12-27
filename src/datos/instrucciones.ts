import type { FichaJuego, Tema, Modo, Nivel } from '../modelo/tipos';

export function instruccionesDeJuego(
  juego: FichaJuego,
  tema: Tema,
  modo: Modo,
  nivel: Nivel,
): string[] {
  const pasos = [...juego.instrucciones];
  if (juego.id === 'colores-formas') {
    pasos[1] = [
      'Nivel 1: elige una figura con la misma forma del modelo, aunque tenga otro color.',
      'Nivel 2: elige una figura del mismo color del modelo, aunque tenga otra forma.',
      'Nivel 3: elige una figura que tenga exactamente la misma forma y el mismo color.',
      'Nivel 4: elige una figura que tenga una forma y un color diferentes a los del modelo.',
    ][nivel - 1];
  }
  if (juego.id === 'memorama') {
    if (tema === 'matematicas') {
      pasos[0] = 'Toca una tarjeta para descubrir una operación matemática o un resultado.';
      pasos[1] = nivel <= 2
        ? 'Toca otra tarjeta y busca la pareja de operación y resultado. Por ejemplo, 2 + 3 forma pareja con 5.'
        : 'Toca otra tarjeta y busca la pareja de operación y resultado. Por ejemplo, 6 − 1 forma pareja con 5.';
    } else if (modo === 'asociaciones') {
      const ejemplo = tema === 'vocales' ? 'la vocal A forma pareja con A mayúscula' : tema === 'numeros' ? 'el número 3 forma pareja con Tres' : 'un gato forma pareja con Gato';
      pasos[1] = 'Toca otra tarjeta para relacionar cada elemento con su nombre. Por ejemplo, ' + ejemplo + '.';
    }
  }
  if (juego.id === 'secuencia-mental') {
    if (modo === 'paso') {
      pasos[0] = 'Observa los números a medida que aparecen uno por uno y memoriza el orden.';
      pasos[1] = 'Espera hasta ver el último número. Después pulsa Ya lo recuerdo o espera a que se oculte.';
    } else if (modo === 'inverso') {
      pasos[2] = 'Pulsa los números del teclado del juego en orden inverso, desde el último hasta el primero. Por ejemplo, si viste 2, 5, 7, responde 7, 5, 2.';
    }
  }
  return pasos;
}
