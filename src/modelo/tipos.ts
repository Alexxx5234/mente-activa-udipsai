export const IDENTIFICADORES = [
  'imagen-faltante',
  'memorama',
  'secuencia-mental',
  'encuentra-animal',
  'colores-formas',
  'ordena-historia',
  'codigo-secreto',
  'detective-visual',
  'rutas-memoria',
] as const;
export type JuegoId = (typeof IDENTIFICADORES)[number];
export type Nivel = 1 | 2 | 3 | 4;
export type Edad = '3-5' | '6-8' | '9-12';
export type Modo = 'clasico' | 'asociaciones' | 'paso' | 'inverso';
export type Tema = 'dibujos' | 'vocales' | 'numeros' | 'matematicas';
export interface FichaJuego {
  id: JuegoId;
  nombre: string;
  edad: Edad;
  habilidad: string;
  descripcion: string;
  instrucciones: string[];
  niveles: readonly string[];
  color: string;
  modos?: { id: Modo; nombre: string; descripcion: string }[];
}
export interface Ajustes {
  sonido: boolean;
  voz: boolean;
  musica: boolean;
  volumenSonido: number;
  volumenVoz: number;
  volumenMusica: number;
  velocidad: number;
  brillo: number;
  texto: number;
  contraste: 'normal' | 'oscuro' | 'alto';
  narrarPuntero: boolean;
  resaltar: boolean;
  movimientoReducido: boolean;
  observacion: 'normal' | 'amplia' | 'manual';
}
export const AJUSTES_INICIALES: Ajustes = {
  sonido: true,
  voz: true,
  musica: true,
  volumenSonido: 75,
  volumenVoz: 90,
  volumenMusica: 25,
  velocidad: 0.85,
  brillo: 100,
  texto: 100,
  contraste: 'normal',
  narrarPuntero: false,
  resaltar: true,
  movimientoReducido: false,
  observacion: 'normal',
};
export interface Perfil {
  id: string;
  nombre: string;
  avatar: string;
  edad: number | null;
  fecha: string;
  activo: boolean;
  ajustes: Ajustes;
}
export interface Balance {
  aciertos: number;
  errores: number;
  ayudas: number;
  primera: number;
  total: number;
  detalle: string;
}
export interface Resultado extends Balance {
  version: 2;
  id: string;
  perfil: string;
  juego: JuegoId;
  nivel: Nivel;
  modo: Modo;
  tema: Tema;
  segundos: number;
  fecha: string;
  observacion: Ajustes['observacion'] | 'mixta';
  importado?: boolean;
}
