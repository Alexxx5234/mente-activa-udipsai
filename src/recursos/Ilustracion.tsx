import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import type { Tema } from '../modelo/tipos';

export type FiguraId =
  | 'zorro'
  | 'conejo'
  | 'oso'
  | 'gato'
  | 'buho'
  | 'tortuga'
  | 'pez'
  | 'pajaro'
  | 'manzana'
  | 'pera'
  | 'fresa'
  | 'zanahoria'
  | 'flor'
  | 'hoja'
  | 'sol'
  | 'estrella'
  | `vocal-${'A' | 'E' | 'I' | 'O' | 'U' | 'a' | 'e' | 'i' | 'o' | 'u'}`
  | `numero-${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`
  | 'signo-suma'
  | 'signo-resta'
  | 'signo-multiplica'
  | 'signo-divide'
  | 'signo-igual'
  | 'signo-mayor'
  | 'signo-menor'
  | 'signo-diferente';

export const FIGURAS: readonly FiguraId[] = [
  'zorro',
  'conejo',
  'oso',
  'gato',
  'buho',
  'tortuga',
  'pez',
  'pajaro',
  'manzana',
  'pera',
  'fresa',
  'zanahoria',
  'flor',
  'hoja',
  'sol',
  'estrella',
];

export const NOMBRES_FIGURAS: Record<FiguraId, string> = {
  zorro: 'Zorro',
  conejo: 'Conejo',
  oso: 'Oso',
  gato: 'Gato',
  buho: 'Búho',
  tortuga: 'Tortuga',
  pez: 'Pez',
  pajaro: 'Pájaro',
  manzana: 'Manzana',
  pera: 'Pera',
  fresa: 'Fresa',
  zanahoria: 'Zanahoria',
  flor: 'Flor',
  hoja: 'Hoja',
  sol: 'Sol',
  estrella: 'Estrella',
  'vocal-A': 'A mayúscula',
  'vocal-E': 'E mayúscula',
  'vocal-I': 'I mayúscula',
  'vocal-O': 'O mayúscula',
  'vocal-U': 'U mayúscula',
  'vocal-a': 'a minúscula',
  'vocal-e': 'e minúscula',
  'vocal-i': 'i minúscula',
  'vocal-o': 'o minúscula',
  'vocal-u': 'u minúscula',
  'numero-0': 'Cero',
  'numero-1': 'Uno',
  'numero-2': 'Dos',
  'numero-3': 'Tres',
  'numero-4': 'Cuatro',
  'numero-5': 'Cinco',
  'numero-6': 'Seis',
  'numero-7': 'Siete',
  'numero-8': 'Ocho',
  'numero-9': 'Nueve',
  'signo-suma': 'Suma',
  'signo-resta': 'Resta',
  'signo-multiplica': 'Multiplicación',
  'signo-divide': 'División',
  'signo-igual': 'Igual',
  'signo-mayor': 'Mayor que',
  'signo-menor': 'Menor que',
  'signo-diferente': 'Distinto de',
};

export const VOCALES: readonly FiguraId[] = [
  'vocal-A',
  'vocal-E',
  'vocal-I',
  'vocal-O',
  'vocal-U',
  'vocal-a',
  'vocal-e',
  'vocal-i',
  'vocal-o',
  'vocal-u',
];
export const NUMEROS: readonly FiguraId[] = [
  'numero-0',
  'numero-1',
  'numero-2',
  'numero-3',
  'numero-4',
  'numero-5',
  'numero-6',
  'numero-7',
  'numero-8',
  'numero-9',
];
export const SIGNOS: readonly FiguraId[] = [
  'signo-suma',
  'signo-resta',
  'signo-multiplica',
  'signo-divide',
  'signo-igual',
  'signo-mayor',
  'signo-menor',
  'signo-diferente',
];
export function figurasDelTema(tema: Tema): readonly FiguraId[] {
  return tema === 'vocales'
    ? VOCALES
    : tema === 'numeros'
      ? NUMEROS
      : tema === 'matematicas'
        ? [...SIGNOS, ...NUMEROS]
        : FIGURAS;
}
function simbolo(id: FiguraId): string | undefined {
  if (id.startsWith('vocal-') || id.startsWith('numero-')) return id.split('-')[1];
  const signos: Record<string, string> = {
    'signo-suma': '+',
    'signo-resta': '−',
    'signo-multiplica': '×',
    'signo-divide': '÷',
    'signo-igual': '=',
    'signo-mayor': '>',
    'signo-menor': '<',
    'signo-diferente': '≠',
  };
  return signos[id];
}

const TINTA = '#293f38';
const CREMA = '#fff3d6';

function Ojos({ y = 58 }: { y?: number }) {
  return (
    <g fill={TINTA} stroke="none">
      <ellipse cx="44" cy={y} rx="3.1" ry="4" />
      <ellipse cx="76" cy={y} rx="3.1" ry="4" />
      <circle cx="43.3" cy={y - 1.3} r="0.8" fill="white" />
      <circle cx="75.3" cy={y - 1.3} r="0.8" fill="white" />
    </g>
  );
}

function Dibujo({ id }: { id: FiguraId }): ReactNode {
  switch (id) {
    case 'zorro':
      return (
        <>
          <path d="M20 52 16 15 47 31M73 31 104 15 100 55" fill="#ca7049" />
          <path d="m24 28 3 22 15-12m36 0 15 12 3-22" fill="#533d36" stroke="none" />
          <path d="M17 50Q22 27 60 28q38-1 43 22L91 83 60 106 29 83Z" fill="#d67c45" />
          <path
            d="M20 53q21-4 40 23 19-27 40-23L88 81 60 101 32 81Z"
            fill={CREMA}
            stroke="none"
          />
          <Ojos y={55} />
          <path d="M53 80q7-6 14 0l-7 8Z" fill={TINTA} />
          <path d="M60 89v6" fill="none" />
          <path d="m20 60-8 6m86-6 10 6" stroke="#b75938" />
        </>
      );
    case 'conejo':
      return (
        <>
          <path
            d="M33 49Q9 8 28 7q19-1 22 40M68 45Q71 3 89 7q17 8-5 44"
            fill="#e5d3b6"
          />
          <path
            d="M33 35Q21 12 29 14q8 6 10 24m37 0q5-25 10-23 5 5-4 23"
            fill="#db9e8b"
            stroke="none"
          />
          <path
            d="M24 66q0-26 36-27 36 1 36 27v10q0 28-36 29-36-1-36-29Z"
            fill="#f0dfc3"
          />
          <path d="M30 81q5 20 30 20 25 0 30-20" fill={CREMA} stroke="none" />
          <Ojos y={65} />
          <path d="m55 79 5-3 5 3-5 6Z" fill="#b86e65" stroke="none" />
          <path d="M60 85q-5 8-11 2m11-2q5 8 11 2" fill="none" />
          <path d="M32 78h-9m10 7-9 3m64-10h9m-10 7 9 3" fill="none" strokeWidth="2" />
        </>
      );
    case 'oso':
      return (
        <>
          <circle cx="28" cy="29" r="16" fill="#a76b4e" />
          <circle cx="92" cy="29" r="16" fill="#a76b4e" />
          <circle cx="28" cy="29" r="8" fill="#d6a37b" stroke="none" />
          <circle cx="92" cy="29" r="8" fill="#d6a37b" stroke="none" />
          <path d="M20 62q0-40 40-40t40 40v9q0 34-40 35-40-1-40-35Z" fill="#b67c54" />
          <path d="M27 76q2 26 33 26 31 0 33-26" fill="#ad714e" stroke="none" />
          <Ojos y={57} />
          <ellipse cx="60" cy="78" rx="22" ry="17" fill="#e5bd8d" stroke="none" />
          <path d="M51 72q9-7 18 0l-9 9Z" fill={TINTA} />
          <path d="M60 81v6m0 0q-5 4-9 0m9 0q5 4 9 0" fill="none" />
        </>
      );
    case 'gato':
      return (
        <>
          <path
            d="M22 52 18 14 49 31q11-3 22 0l31-17-4 38q10 33-9 46-29 20-58 0Q12 85 22 52Z"
            fill="#d6b274"
          />
          <path d="m25 27 3 21 14-12m36 0 14 12 3-21" fill="#ce8e7a" stroke="none" />
          <path d="m49 32 3 13m8-15v16m11-14-3 13" stroke="#86653f" strokeWidth="4" />
          <Ojos y={61} />
          <path d="m55 75 5-3 5 3-5 6Z" fill="#9a6359" stroke="none" />
          <path d="M60 81q-5 8-11 2m11-2q5 8 11 2" fill="none" />
          <path d="m34 73-22-3m23 10-22 3m73-10 22-3m-23 10 22 3" strokeWidth="2" />
          <path d="M38 93q22 16 44 0" fill={CREMA} stroke="none" />
        </>
      );
    case 'buho':
      return (
        <>
          <path
            d="M25 39 19 14 48 27q12-4 24 0l29-13-6 25q11 14 9 35-3 29-44 32-41-3-44-32-2-21 9-35Z"
            fill="#7a8990"
          />
          <path
            d="M21 59q5 26 19 34M99 59q-5 26-19 34"
            fill="none"
            stroke="#4c6369"
            strokeWidth="6"
          />
          <path
            d="M60 36Q32 22 25 50q-2 24 23 25l12-9 12 9q25-1 23-25-7-28-35-14"
            fill={CREMA}
            stroke="none"
          />
          <circle cx="43" cy="52" r="10" fill="#caa554" stroke="none" />
          <circle cx="77" cy="52" r="10" fill="#caa554" stroke="none" />
          <Ojos y={52} />
          <path d="m53 66 7-7 7 7-7 12Z" fill="#ce8342" stroke="none" />
          <path
            d="m47 85 4 4 4-4m10 0 4 4 4-4m-17 8 4 4 4-4"
            fill="none"
            stroke="#d7ded5"
            strokeWidth="2"
          />
          <path d="M45 106v6m30-6v6" strokeWidth="4" />
        </>
      );
    case 'tortuga':
      return (
        <>
          <path
            d="m28 77-9 17q-2 8 10 7l12-19m25 0 10 19q12 1 10-7L76 77"
            fill="#8eaa6e"
          />
          <path d="m19 64-12-4 12-6" fill="#8eaa6e" />
          <path d="M80 60q1-20 18-22 19 1 16 20-1 17-28 14Z" fill="#aac285" />
          <circle cx="103" cy="48" r="3" fill={TINTA} stroke="none" />
          <path d="M105 62q6 2 9-2" fill="none" strokeWidth="2" />
          <path d="M18 69q-1-39 35-42 34 3 34 42-30 20-69 0Z" fill="#527e5d" />
          <path
            d="m53 28-14 20 8 23h20l7-23-21-20M19 65l20-17m35 0 12 17m-39 6-7 9m27-9 7 9"
            fill="none"
            stroke="#b4ca90"
            strokeWidth="3"
          />
          <path d="M18 69q34 15 69 0v8q-34 15-69 0Z" fill="#c2cf94" />
        </>
      );
    case 'pez':
      return (
        <>
          <path d="m77 55 29-23 1 57-30-24" fill="#cf794b" />
          <path d="m43 34 14-17 14 24M44 84l14 18 15-24" fill="#e8b453" />
          <path
            d="M10 60Q32 22 64 33q22 7 28 27-6 20-28 27Q32 98 10 60Z"
            fill="#e8a24e"
          />
          <path d="M44 35q-13 23 0 50" fill="none" stroke="#c7793a" />
          <circle cx="29" cy="54" r="4" fill={TINTA} stroke="none" />
          <path d="m59 51 16 9-16 11Z" fill="#ce7444" stroke="none" />
          <path d="M12 64h8" fill="none" strokeWidth="2" />
          <circle cx="17" cy="25" r="4" fill="#bfd4d0" stroke="none" />
          <circle cx="7" cy="39" r="2.5" fill="#bfd4d0" stroke="none" />
        </>
      );
    case 'pajaro':
      return (
        <>
          <path d="m28 74-19 8 8-29 20 11" fill="#436f79" />
          <path
            d="M27 66q-1-25 20-29 8-30 36-19 22 8 15 35-3 35-32 42-29 6-39-29Z"
            fill="#5f9199"
          />
          <path
            d="M36 67q5 29 30 25 14-3 21-17-23 9-29-7Z"
            fill="#c5d5bd"
            stroke="none"
          />
          <path d="M45 49q30-10 35 15-21 20-35-15Z" fill="#2e6671" stroke="none" />
          <circle cx="79" cy="31" r="3.5" fill={TINTA} stroke="none" />
          <path d="m98 34 16 10-17 5Z" fill="#dc9c40" />
          <path d="m57 96-3 14m18-17 2 15M48 110h12m8-2h12" fill="none" />
        </>
      );
    case 'manzana':
      return (
        <>
          <path d="M61 35q-3-15 4-24" fill="none" stroke="#74573b" strokeWidth="5" />
          <path d="M66 26Q80 7 99 14 91 33 66 26Z" fill="#658258" />
          <path
            d="M60 37Q37 23 23 39 9 57 26 88q13 24 34 13 21 11 34-13 17-31 3-49-14-16-37-2Z"
            fill="#cf624d"
          />
          <path
            d="M71 37q28 15 12 52-4 10-14 12 15 5 25-13 17-31 3-49-10-11-26-2"
            fill="#b64b3f"
            stroke="none"
          />
          <path d="M33 46q-9 11-7 23" fill="none" stroke="#f0b49a" strokeWidth="5" />
          <path d="m53 100 7-4 7 4" fill="none" stroke="#a64e40" strokeWidth="2" />
        </>
      );
    case 'pera':
      return (
        <>
          <path d="M60 25q-2-13 6-20" fill="none" stroke="#735940" strokeWidth="5" />
          <path d="M63 17Q80 3 93 13 84 28 63 17Z" fill="#5f8055" />
          <path
            d="M44 36q3-17 16-17t16 17q1 16 15 30 20 30-5 40-26 10-52 0-25-10-5-40 14-14 15-30Z"
            fill="#b6bc62"
          />
          <path
            d="M68 23q7 15 4 32-3 19 7 35 5 9-4 18 40-4 16-42-14-14-15-30-2-9-8-13"
            fill="#8f9c4d"
            stroke="none"
          />
          <path d="M44 64q-13 14-11 25" fill="none" stroke="#e2d89a" strokeWidth="5" />
          <g fill="#7c8b41" stroke="none">
            <circle cx="45" cy="93" r="1.4" />
            <circle cx="55" cy="83" r="1.4" />
            <circle cx="60" cy="99" r="1.4" />
          </g>
        </>
      );
    case 'fresa':
      return (
        <>
          <path
            d="M23 33Q58 15 96 33q16 22-17 61-19 26-38 0Q8 55 23 33Z"
            fill="#ca5962"
          />
          <path
            d="M76 29q20 28-8 70-4 7-8 10 10-1 19-15 33-39 17-61Z"
            fill="#af4652"
            stroke="none"
          />
          <path
            d="m60 12 8 13 20-7-8 17 20 4-24 8-16-12-16 12-24-8 20-4-8-17 20 7Z"
            fill="#62845b"
          />
          <g fill="#ffe2aa" stroke="none">
            <ellipse cx="36" cy="55" rx="2.1" ry="3.5" />
            <ellipse cx="58" cy="52" rx="2.1" ry="3.5" />
            <ellipse cx="81" cy="55" rx="2.1" ry="3.5" />
            <ellipse cx="44" cy="74" rx="2.1" ry="3.5" />
            <ellipse cx="69" cy="74" rx="2.1" ry="3.5" />
            <ellipse cx="57" cy="93" rx="2.1" ry="3.5" />
          </g>
        </>
      );
    case 'zanahoria':
      return (
        <>
          <path
            d="M68 39Q46 13 59 8q14 0 19 28-2-31 11-31 12 7-3 34 24-20 28-6-3 12-28 17"
            fill="#68885b"
          />
          <path
            d="M66 33q26-2 28 21 0 15-18 26L21 111q-9 4-5-7l25-51q8-19 25-20Z"
            fill="#df9145"
          />
          <path
            d="M88 42q3 19-20 34l-47 35 55-31q18-11 18-26-1-7-6-12"
            fill="#c97535"
            stroke="none"
          />
          <path
            d="m45 51 14 8m-24 9 11 6m-21 9 9 5m31-15 9 4"
            fill="none"
            stroke="#a75c32"
            strokeWidth="3"
          />
        </>
      );
    case 'flor':
      return (
        <>
          <path d="M60 65v48" stroke="#4e7656" strokeWidth="5" />
          <path
            d="M60 96Q32 98 30 78q23-4 30 18m0-7q26 0 31-20-23-3-31 20"
            fill="#75965c"
          />
          <path
            d="M44 37Q20 24 30 10q15-15 30 11Q75-5 90 10q10 14-14 27 29 0 27 19-5 21-31 10 6 28-12 30-18-2-12-30-26 11-31-10-2-19 27-19Z"
            fill="#cf7966"
          />
          <circle cx="60" cy="46" r="18" fill="#e9bd5d" />
          <g fill="#9f742e" stroke="none">
            <circle cx="55" cy="42" r="2" />
            <circle cx="65" cy="42" r="2" />
            <circle cx="60" cy="51" r="2" />
          </g>
        </>
      );
    case 'hoja':
      return (
        <>
          <path
            d="M22 95Q8 51 45 25q19-13 56-16-4 35-15 58-17 34-64 28Z"
            fill="#65845e"
          />
          <path
            d="M22 95Q63 77 101 9q-4 35-15 58-17 34-64 28Z"
            fill="#8da36c"
            stroke="none"
          />
          <path
            d="M13 110Q38 78 86 29M36 80l-8-27m23 9-2-26m0 27 28 3m-41 14 29 6"
            fill="none"
            stroke="#d9dcb4"
            strokeWidth="2.5"
          />
        </>
      );
    case 'sol':
      return (
        <>
          <g stroke="#ba842f" strokeWidth="5">
            <path d="M60 7v13m0 80v13M7 60h13m80 0h13M22 22l10 10m56 56 10 10M22 98l10-10m56-56 10-10" />
          </g>
          <circle cx="60" cy="60" r="31" fill="#e5b952" />
          <circle cx="53" cy="50" r="18" fill="#efca65" stroke="none" />
          <path d="M47 61h1m24 0h1" strokeWidth="5" />
          <path d="M51 73q9 8 18 0" fill="none" />
        </>
      );
    case 'estrella':
      return (
        <>
          <path
            d="m60 9 15 31 35 5-25 25 6 35-31-17-31 17 6-35-25-25 35-5Z"
            fill="#e7b75b"
          />
          <path d="m60 9 1 51 49-15-35-5Z" fill="#f3d68a" stroke="none" />
          <path d="m61 60 30 45-6-35 25-25Z" fill="#d49b40" stroke="none" />
          <path d="M48 61h1m23 0h1" strokeWidth="4.5" />
          <path d="M52 73q8 6 16 0" fill="none" />
        </>
      );
  }
}

export function Figura({ id, tamano = 80 }: { id: FiguraId; tamano?: number }) {
  const valor = simbolo(id);
  if (valor !== undefined)
    return (
      <svg
        viewBox="0 0 120 120"
        width={tamano}
        height={tamano}
        role="img"
        aria-label={NOMBRES_FIGURAS[id]}
      >
        <rect x="9" y="9" width="102" height="102" rx="24" fill="#dcedfa" />
        <text
          x="60"
          y="83"
          textAnchor="middle"
          fill="#234c73"
          fontSize="68"
          fontWeight="800"
        >
          {valor}
        </text>
      </svg>
    );
  return (
    <svg
      viewBox="0 0 120 120"
      width={tamano}
      height={tamano}
      fill="none"
      stroke={TINTA}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, maxWidth: '100%', verticalAlign: 'middle' }}
    >
      <Dibujo id={id} />
    </svg>
  );
}

function Miniatura({
  id,
  x,
  y,
  lado = 72,
}: {
  id: FiguraId;
  x: number;
  y: number;
  lado?: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${lado / 120})`}
      stroke={TINTA}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Dibujo id={id} />
    </g>
  );
}

function Ficha({
  x,
  y,
  id,
  giro = 0,
  oculta = false,
}: {
  x: number;
  y: number;
  id?: FiguraId;
  giro?: number;
  oculta?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro} 42 49)`}>
      <rect x="2" y="6" width="84" height="98" rx="12" fill="#233f3520" />
      <rect width="84" height="98" rx="12" fill={oculta ? '#365f52' : '#fffaf0'} />
      {id ? <Miniatura id={id} x={8} y={13} lado={68} /> : null}
      {oculta ? (
        <>
          <rect
            x="9"
            y="9"
            width="66"
            height="80"
            rx="7"
            fill="none"
            stroke="#82a792"
            strokeWidth="1.5"
          />
          <path d="M42 25 60 49 42 73 24 49Z" fill="#dbbe73" />
          <path d="M42 34v30M31 49h22" stroke="#365f52" strokeWidth="2" />
        </>
      ) : null}
    </g>
  );
}

const FONDOS: Record<string, string> = {
  'imagen-faltante': '#e8bfa2',
  memorama: '#b9cbb6',
  'secuencia-mental': '#b9c9d4',
  'encuentra-animal': '#c9cf9f',
  'colores-formas': '#e7cf9c',
  'ordena-historia': '#c7d6d3',
  'codigo-secreto': '#d2bfd1',
  'detective-visual': '#d6c79e',
  'rutas-memoria': '#adc5bc',
};

function EscenaJuego({ juego }: { juego: string }): ReactNode {
  switch (juego) {
    case 'imagen-faltante':
      return (
        <>
          <path d="M0 207q88-34 200-5t200-3v51H0Z" fill="#d9a689" />
          <Ficha x={56} y={72} id="zorro" giro={-10} />
          <Ficha x={157} y={58} oculta giro={3} />
          <Ficha x={258} y={75} id="conejo" giro={10} />
          <path
            d="m180 43 2-12m39 14 8-9m-72 21-11-6"
            stroke="#9b6148"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      );
    case 'memorama':
      return (
        <>
          <path d="M-20 211 371-12l51 111L54 275Z" fill="#a8bea8" />
          <g transform="translate(69 21) scale(.86)">
            <Ficha x={0} y={1} id="fresa" giro={-5} />
            <Ficha x={108} y={-2} oculta giro={4} />
            <Ficha x={215} y={8} id="fresa" giro={8} />
            <Ficha x={0} y={128} oculta giro={2} />
            <Ficha x={108} y={123} id="pajaro" giro={-4} />
            <Ficha x={215} y={128} oculta giro={3} />
          </g>
        </>
      );
    case 'secuencia-mental':
      return (
        <>
          <circle cx="316" cy="56" r="87" fill="#a4bac7" />
          <path
            d="M70 149q130 63 260-7"
            fill="none"
            stroke="#7f9dac"
            strokeWidth="3"
            strokeDasharray="5 8"
          />
          {[3, 7, 2].map((numero, i) => <g key={numero} transform={`translate(${52 + i * 106} ${i === 1 ? 59 : 73}) rotate(${i * 7 - 7} 42 49)`}><rect width="84" height="98" rx="14" fill="#fffaf0"/><text x="42" y="66" textAnchor="middle" fill="#275c82" fontSize="56" fontWeight="800">{numero}</text></g>)}
          <g fill="#4c697b">
            <circle cx="176" cy="207" r="5" />
            <circle cx="200" cy="207" r="5" />
            <circle cx="224" cy="207" r="5" />
          </g>
        </>
      );
    case 'encuentra-animal':
      return (
        <>
          <path d="M0 171q90-40 194 0t206-13v92H0Z" fill="#a5b480" />
          <path
            d="M30 250q-24-64 6-76 20 14 9 46 11-45 34-34 1 30-22 64m300 0q-15-59 11-76 19 22 7 50 7-34 25-39v65"
            fill="#6f895f"
          />
          <Miniatura id="conejo" x={35} y={51} lado={80} />
          <Miniatura id="buho" x={156} y={22} lado={80} />
          <Miniatura id="tortuga" x={262} y={70} lado={85} />
          <Miniatura id="zorro" x={142} y={133} lado={92} />
          <circle
            cx="190"
            cy="180"
            r="58"
            fill="none"
            stroke="#fff9df"
            strokeWidth="5"
          />
          <path
            d="m232 221 19 19"
            stroke="#fff9df"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </>
      );
    case 'colores-formas':
      return (
        <>
          <rect x="43" y="47" width="144" height="166" rx="22" fill="#fff8e7" />
          <rect x="210" y="47" width="144" height="166" rx="22" fill="#fff8e7" />
          <circle cx="114" cy="92" r="23" fill="#cb7059" />
          <circle cx="86" cy="156" r="20" fill="#577e69" />
          <circle cx="139" cy="160" r="20" fill="#d3a64b" />
          <rect
            x="257"
            y="68"
            width="46"
            height="46"
            rx="7"
            fill="#55778c"
            transform="rotate(8 280 91)"
          />
          <rect
            x="238"
            y="139"
            width="40"
            height="40"
            rx="6"
            fill="#cb7059"
            transform="rotate(-9 258 159)"
          />
          <rect
            x="295"
            y="145"
            width="37"
            height="37"
            rx="5"
            fill="#577e69"
            transform="rotate(8 313 163)"
          />
          <path d="m167 17 14 25-29 1Z" fill="#cb7059" />
        </>
      );
    case 'ordena-historia':
      return (
        <>
          {[43, 157, 271].map((x, indice) => (
            <g key={x} transform={`translate(${x} ${66 - indice * 7})`}>
              <rect x="3" y="6" width="87" height="123" rx="12" fill="#8ea9a320" />
              <rect width="87" height="123" rx="12" fill="#fffaf0" />
              <path d="M26 88h36l-6 25H32Z" fill="#bf7657" />
              <path d="M24 87h40v7H24Z" fill="#a9634b" />
              {indice === 0 ? (
                <ellipse cx="44" cy="77" rx="7" ry="4" fill="#81674a" />
              ) : null}
              {indice === 1 ? (
                <>
                  <path d="M44 87V57" stroke="#587958" strokeWidth="3" />
                  <path
                    d="M44 73Q25 73 25 58q18 0 19 15m0-7q18 0 18-16-17 0-18 16"
                    fill="#86a16a"
                  />
                </>
              ) : null}
              {indice === 2 ? <Miniatura id="flor" x={12} y={11} lado={67} /> : null}
            </g>
          ))}
          <path
            d="M88 212h225"
            stroke="#78928b"
            strokeWidth="2"
            strokeDasharray="3 8"
          />
          {[88, 201, 314].map((x) => (
            <circle key={x} cx={x} cy="212" r="5" fill="#517264" />
          ))}
        </>
      );
    case 'codigo-secreto':
      return (
        <>
          <rect
            x="51"
            y="38"
            width="298"
            height="174"
            rx="17"
            fill="#fbf5e7"
            transform="rotate(-3 200 125)"
          />
          <path d="M85 129h230" stroke="#e0d4c3" strokeWidth="2" />
          <Miniatura id="estrella" x={83} y={54} lado={58} />
          <Miniatura id="hoja" x={171} y={54} lado={58} />
          <Miniatura id="sol" x={259} y={54} lado={58} />
          {[112, 200, 289].map((x, i) => <g key={x}><rect x={x - 20} y="141" width="40" height="40" rx="10" fill={['#b95775','#357c78','#bd7b20'][i]}/><text x={x} y="169" textAnchor="middle" fontSize="24" fontWeight="800" fill="white">{i + 1}</text></g>)}
          <path
            d="M334 27v17m-8-8h17M64 206v17m-8-8h17"
            stroke="#7c607e"
            strokeWidth="2.5"
          />
        </>
      );
    case 'detective-visual':
      return (
        <>
          <rect
            x="43"
            y="36"
            width="252"
            height="178"
            rx="13"
            fill="#fff8e7"
            transform="rotate(-5 169 125)"
          />
          <path d="M50 171q100-48 231-1l6 35-235 5Z" fill="#c0c9a2" />
          <Miniatura id="sol" x={203} y={40} lado={51} />
          <Miniatura id="pajaro" x={70} y={73} lado={72} />
          <Miniatura id="flor" x={149} y={107} lado={74} />
          <circle
            cx="280"
            cy="146"
            r="49"
            fill="#f7eedb"
            stroke="#365c50"
            strokeWidth="9"
          />
          <Miniatura id="fresa" x={250} y={114} lado={61} />
          <path
            d="m314 181 36 39"
            stroke="#365c50"
            strokeWidth="17"
            strokeLinecap="round"
          />
          <path
            d="M250 129q9-20 29-21"
            stroke="#fff"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      );
    case 'rutas-memoria':
      return (
        <>
          <rect
            x="89"
            y="22"
            width="222"
            height="211"
            rx="19"
            fill="#f9f5e8"
            transform="rotate(-4 200 128)"
          />
          <g transform="rotate(-4 200 128)">
            {Array.from({ length: 16 }, (_, i) => (
              <rect
                key={i}
                x={104 + (i % 4) * 49}
                y={38 + Math.floor(i / 4) * 47}
                width="44"
                height="42"
                rx="7"
                fill="#e1e5d5"
              />
            ))}
            <path
              d="M126 199v-47h49v-47h49V59h49"
              fill="none"
              stroke="#b97252"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="126"
              cy="199"
              r="12"
              fill="#3b6857"
              stroke="#f9f5e8"
              strokeWidth="3"
            />
            <Miniatura id="estrella" x={255} y={39} lado={38} />
          </g>
          <Miniatura id="hoja" x={24} y={165} lado={55} />
        </>
      );
    default:
      return <Miniatura id="zorro" x={140} y={62} lado={120} />;
  }
}

// Portadas artísticas locales, compartidas entre el catálogo y la preparación.
const PORTADAS_DISPONIBLES = new Set([
  'imagen-faltante', 'encuentra-animal', 'colores-formas',
  'memorama', 'ordena-historia', 'codigo-secreto',
  'secuencia-mental', 'detective-visual', 'rutas-memoria',
]);

export function PortadaJuego({ juego }: { juego: string }) {
  const [imagenNoDisponible, setImagenNoDisponible] = useState<string | null>(null);

  if (!PORTADAS_DISPONIBLES.has(juego) || imagenNoDisponible === juego) {
    return <PortadaVectorial juego={juego} />;
  }

  return (
    <img
      className="imagen-portada"
      src={import.meta.env.BASE_URL + 'portadas/' + juego + '.webp'}
      alt=""
      width={560}
      height={315}
      decoding="async"
      onError={() => setImagenNoDisponible(juego)}
    />
  );
}

// Las ilustraciones originales sirven como alternativa si un archivo no está disponible.
function PortadaVectorial({ juego }: { juego: string }) {
  const id = useId().replace(/:/g, '');
  const colores: Record<string, [string, string]> = {
    'imagen-faltante': ['#ffedc9', '#e8a887'],
    'encuentra-animal': ['#e6f5bc', '#82b78a'],
    'colores-formas': ['#fff5bb', '#eab76a'],
    memorama: ['#d8f5e7', '#80b8b5'],
    'ordena-historia': ['#e9f4dc', '#9ec9bc'],
    'codigo-secreto': ['#f7e5ff', '#bca3dc'],
    'secuencia-mental': ['#e3f4ff', '#95bddb'],
    'detective-visual': ['#fff2cd', '#b8c98d'],
    'rutas-memoria': ['#e0f3e7', '#83b6ae'],
  };
  const [claro, oscuro] = colores[juego] ?? [FONDOS[juego] ?? '#d7d9bc', '#b0c7b8'];
  return (
    <svg viewBox="0 0 400 250" width="100%" fill="none" aria-hidden="true" focusable="false" style={{ display: 'block', aspectRatio: '8 / 5' }}>
      <defs><linearGradient id={id + '-fondo'} x1="0" y1="0" x2="1" y2="1"><stop stopColor={claro}/><stop offset="1" stopColor={oscuro}/></linearGradient><filter id={id + '-sombra'} x="-15%" y="-20%" width="130%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#203d35" floodOpacity=".17"/></filter></defs>
      <rect width="400" height="250" fill={`url(#${id}-fondo)`}/>
      <circle cx="337" cy="38" r="76" fill="#fff" opacity=".22"/><circle cx="35" cy="229" r="95" fill="#fff" opacity=".12"/>
      <path d="M15 48h10m-5-5v10M370 199h12m-6-6v12M328 18h8m-4-4v8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".85"/>
      <g filter={`url(#${id}-sombra)`}><EscenaJuego juego={juego}/></g>
      <rect x="8" y="8" width="384" height="234" rx="15" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5"/>
    </svg>
  );
}
