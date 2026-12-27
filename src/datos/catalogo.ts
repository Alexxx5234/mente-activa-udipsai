import { nivelesDeJuego } from './dificultad';
import type { FichaJuego } from '../modelo/tipos';

const CATALOGO: Omit<FichaJuego, 'niveles'>[] = [
  {
    id: 'imagen-faltante',
    nombre: '¿Qué imagen falta?',
    edad: '3-5',
    habilidad: 'Memoria visual',
    color: 'melocoton',
    descripcion: 'Observa los elementos. Descubre cuál se escondió.',
    instrucciones: [
      'Mira los elementos y recuérdalos.',
      'Cuando hayas memorizado los elementos, pulsa Ya lo recuerdo o espera a que termine el tiempo de observación.',
      'Observa los elementos que quedaron. Identifica cuál desapareció y selecciónalo entre las opciones.',
      'Pulsa Comprobar. Si no aciertas, selecciona otra opción. Usa Volver a mirar si necesitas recordar los elementos.',
      'Cuando aciertes, pulsa Siguiente ronda; al completar la última, pulsa Ver resultado.',
    ],
  },
  {
    id: 'encuentra-animal',
    nombre: 'Encuentra el elemento',
    edad: '3-5',
    habilidad: 'Atención visual',
    color: 'verde',
    descripcion: 'Localiza el dibujo, vocal, número o símbolo del modelo.',
    instrucciones: [
      'Mira el modelo que aparece en la parte superior.',
      'Compara el modelo con todas las opciones del tablero. Busca exactamente el mismo dibujo, vocal, número o símbolo.',
      'Toca una sola opción y pulsa Comprobar.',
      'Si no aciertas, intenta con otra opción o pulsa Una pista. Cuando aciertes, pulsa Siguiente ronda o Ver resultado.',
    ],
  },
  {
    id: 'colores-formas',
    nombre: 'Colores y formas',
    edad: '3-5',
    habilidad: 'Clasificación',
    color: 'amarillo',
    descripcion: 'Cada figura tiene su lugar. Encuentra las indicadas.',
    instrucciones: [
      'Mira la figura del modelo y lee la consigna.',
      'Busca una figura que cumpla la consigna del nivel: misma forma, mismo color, ambos o ninguno.',
      'Selecciona una opción y pulsa Comprobar. Si no aciertas, cambia la respuesta o solicita Una pista.',
      'Cuando aciertes, pulsa Siguiente ronda o Ver resultado.',
    ],
  },
  {
    id: 'memorama',
    nombre: 'Memorama',
    edad: '6-8',
    habilidad: 'Memoria visual',
    color: 'azul',
    descripcion: 'Da la vuelta a las tarjetas y reúne cada pareja.',
    instrucciones: [
      'Toca una tarjeta para descubrir su elemento.',
      'Toca otra tarjeta y compara los dos elementos: deben ser iguales.',
      'Si forman una pareja, quedan descubiertas. Si no, espera a que se oculten y recuerda su posición.',
      'Si necesitas ayuda, pulsa Ver una pista para ver las tarjetas por unos segundos.',
      'Repite hasta encontrar todas las parejas y pulsa Ver resultado.',
    ],
    modos: [
      {
        id: 'clasico',
        nombre: 'Dibujos iguales',
        descripcion: 'Encuentra dos dibujos iguales.',
      },
      {
        id: 'asociaciones',
        nombre: 'Dibujo y palabra',
        descripcion: 'Une cada dibujo con la palabra que lo nombra.',
      },
    ],
  },
  {
    id: 'ordena-historia',
    nombre: 'Ordena la historia',
    edad: '6-8',
    habilidad: 'Orden temporal',
    color: 'rosa',
    descripcion: 'Una pequeña historia necesita recuperar su orden.',
    instrucciones: [
      'Observa la historia completa, de izquierda a derecha.',
      'Recuerda qué sucede primero, después y al final. Pulsa Ya lo recuerdo o espera a que termine la observación.',
      'Las escenas se mezclarán. Toca primero la escena inicial y luego las demás en el orden que viste.',
      'Si te equivocas al seleccionar, pulsa Borrar último. Si necesitas recordar la historia, pulsa Volver a mirar.',
      'Cuando hayas ordenado todas las escenas, pulsa Comprobar y continúa con Siguiente ronda o Ver resultado.',
    ],
  },
  {
    id: 'codigo-secreto',
    nombre: 'Código secreto',
    edad: '6-8',
    habilidad: 'Memoria asociativa',
    color: 'lila',
    descripcion: 'Cada elemento tiene una clave numérica. Descifra el mensaje.',
    instrucciones: [
      'Recuerda el número que corresponde a cada elemento.',
      'Pulsa Ya lo recuerdo o espera a que se oculte la tabla de claves.',
      'Lee los elementos del mensaje de izquierda a derecha. Por ejemplo, si la estrella vale 1 y el sol vale 2, sol–estrella se escribe 2–1.',
      'Pulsa los números correspondientes en ese mismo orden. Puedes repetir números si el elemento aparece varias veces.',
      'Usa Borrar último para corregir un número o Volver a mirar para consultar la clave. Al completar el mensaje, pulsa Comprobar y continúa.',
    ],
  },
  {
    id: 'secuencia-mental',
    nombre: 'Secuencia mental',
    edad: '9-12',
    habilidad: 'Memoria secuencial',
    color: 'amarillo',
    descripcion: 'Recuerda los números y reconstruye la secuencia.',
    instrucciones: [
      'Observa los números y recuerda su posición.',
      'Pulsa Ya lo recuerdo o espera a que se oculten.',
      'Pulsa los números del teclado del juego en el mismo orden en el que aparecieron, de primero a último.',
      'Usa Borrar último para corregir la última selección o Volver a mirar si necesitas recordar los números.',
      'Cuando completes todas las posiciones, pulsa Comprobar y continúa con Siguiente ronda o Ver resultado.',
    ],
    modos: [
      {
        id: 'clasico',
        nombre: 'Mismo orden',
        descripcion: 'Mira todos los números y repítelos en el mismo orden.',
      },
      {
        id: 'paso',
        nombre: 'Uno por uno',
        descripcion: 'Los números aparecen por turnos. Repítelos en ese orden.',
      },
      {
        id: 'inverso',
        nombre: 'Orden inverso',
        descripcion: 'Repite desde el último hasta el primero. Ejemplo: 2, 5 → 5, 2.',
      },
    ],
  },
  {
    id: 'detective-visual',
    nombre: 'Detective visual',
    edad: '9-12',
    habilidad: 'Observación y memoria',
    color: 'verde',
    descripcion: 'Algo cambió en el taller. Encuentra las diferencias.',
    instrucciones: [
      'Observa los elementos y recuerda el lugar de cada uno.',
      'Pulsa Ya lo recuerdo o espera a que finalice la observación. Uno o varios elementos cambiarán.',
      'Compara la nueva escena con la que recuerdas y toca únicamente las casillas donde cambió el elemento. La consigna indica cuántas debes encontrar.',
      'Si marcas una casilla por error, vuelve a tocarla o pulsa Limpiar. Si necesitas ayuda, pulsa Volver a mirar.',
      'Pulsa Comprobar y continúa con Siguiente ronda o Ver resultado al acertar.',
    ],
  },
  {
    id: 'rutas-memoria',
    nombre: 'Rutas de memoria',
    edad: '9-12',
    habilidad: 'Memoria espacial',
    color: 'azul',
    descripcion: 'Sigue las huellas y recuerda el camino completo.',
    instrucciones: [
      'Observa el recorrido: empieza en el 1 y sigue los números.',
      'Recuerda la ubicación de cada paso. Pulsa Ya lo recuerdo o espera a que se oculten las huellas.',
      'Toca primero la casilla donde estaba el 1, luego la del 2 y así sucesivamente hasta completar el recorrido.',
      'Pulsa Borrar último para corregir un paso o Volver a mirar para repasar el camino.',
      'Cuando completes todos los pasos, pulsa Comprobar y continúa con Siguiente ronda o Ver resultado.',
    ],
  },
];

export const JUEGOS = CATALOGO.map((juego) => ({
  ...juego,
  niveles: nivelesDeJuego(
    juego,
    juego.id === 'secuencia-mental' ? 'numeros' : 'dibujos',
  ),
}));

export const buscarJuego = (id: string | undefined) =>
  JUEGOS.find((juego) => juego.id === id);

// Todos los juegos comparten el mismo flujo de preparación y resultados.
export const JUEGOS_AVANCE = JUEGOS;
export const buscarJuegoAvance = buscarJuego;
