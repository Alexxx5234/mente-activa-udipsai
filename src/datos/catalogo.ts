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
      'Uno se esconde. Selecciona el elemento que falta.',
      'Pulsa el botón verde Comprobar. Puedes volver a mirar si lo necesitas.',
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
      'Mira el modelo.',
      'Toca el que es igual.',
      'Pulsa el botón verde Comprobar para revisar tu respuesta.',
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
      'Mira la figura del modelo.',
      'Toca la figura que cumple la consigna.',
      'En el último nivel, busca una forma y un color diferentes. Pulsa Comprobar.',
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
      'Toca dos tarjetas para descubrir sus elementos.',
      'Si forman una pareja, quedan descubiertas.',
      'Encuentra todas las parejas. Puedes pedir una pista.',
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
      'Las escenas se mezclarán. Tócalas en el orden que viste.',
      'Puedes quitar la última escena antes de comprobar.',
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
      'Cuando la clave se oculte, mira los elementos del mensaje.',
      'Selecciona sus números en orden y pulsa el botón verde Comprobar.',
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
      'Cuando se oculten, toca los números en el orden indicado.',
      'Puedes borrar el último número antes de comprobar.',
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
      'Observa los elementos y el lugar donde está cada uno.',
      'Al ocultarse la escena, algunos elementos cambiarán.',
      'Marca todos los lugares que cambiaron y comprueba.',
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
      'Cuando las huellas se oculten, toca las casillas en ese orden.',
      'Puedes borrar el último paso antes de comprobar.',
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
