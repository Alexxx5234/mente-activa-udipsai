import { crearImagen } from './imagen-faltante/reglas';
import { crearAnimal } from './encuentra-animal/reglas';
import { crearFormas } from './colores-formas/reglas';
import { crearSecuencia } from './secuencia-mental/reglas';
import { crearHistoria } from './ordena-historia/reglas';
import { crearCodigo } from './codigo-secreto/reglas';
import { crearDetective } from './detective-visual/reglas';
import { crearRuta } from './rutas-memoria/reglas';
import type { DefinicionRondas } from './tipos';

export const DEFINICIONES: DefinicionRondas[] = [
  { id: 'imagen-faltante', crear: crearImagen, rondas: 3 },
  { id: 'encuentra-animal', crear: crearAnimal, rondas: 3 },
  { id: 'colores-formas', crear: crearFormas, rondas: 3 },
  { id: 'secuencia-mental', crear: crearSecuencia, rondas: 5 },
  { id: 'ordena-historia', crear: crearHistoria, rondas: 3 },
  { id: 'codigo-secreto', crear: crearCodigo, rondas: 4 },
  { id: 'detective-visual', crear: crearDetective, rondas: 5 },
  { id: 'rutas-memoria', crear: crearRuta, rondas: 5 },
];
