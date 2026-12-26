import type { FiguraId } from '../recursos/Ilustracion';
import type { Nivel, Modo, JuegoId, Tema } from '../modelo/tipos';
import type { Azar } from '../compartido/azar';

export interface Forma {
  id: string;
  forma: 'circulo' | 'cuadrado' | 'triangulo';
  color: 'rojo' | 'azul' | 'amarillo';
}
export interface Escena {
  id: string;
  texto: string;
  paso: number;
  historia: string;
}
export type Contenido =
  | { tipo: 'imagen'; figuras: FiguraId[]; opciones: FiguraId[] }
  | { tipo: 'animal'; animal: FiguraId; tablero: FiguraId[] }
  | {
      tipo: 'formas';
      modelo: Forma;
      criterio: 'forma' | 'color' | 'ambos' | 'distintos';
      figuras: Forma[];
    }
  | { tipo: 'secuencia'; numeros: string[]; modo: Modo }
  | { tipo: 'historia'; escenas: Escena[]; mezcladas: Escena[] }
  | { tipo: 'codigo'; claves: FiguraId[]; mensaje: FiguraId[] }
  | { tipo: 'detective'; antes: FiguraId[]; despues: FiguraId[]; columnas: number }
  | { tipo: 'ruta'; lado: number; recorrido: string[] };

export interface Ronda {
  contenido: Contenido;
  objetivo: string[];
  orden: boolean;
  observacionMs: number;
  instruccion: string;
  detalle: string;
}
export type CrearRonda = (nivel: Nivel, modo: Modo, azar?: Azar, tema?: Tema) => Ronda;
export interface DefinicionRondas {
  id: Exclude<JuegoId, 'memorama'>;
  crear: CrearRonda;
  rondas: number;
}
