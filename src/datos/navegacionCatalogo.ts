import type { Edad } from '../modelo/tipos';
export type FiltroEdad = Edad | 'todas';

export function leerCatalogo(
  parametros: URLSearchParams,
  porDefecto: FiltroEdad = 'todas',
) {
  const valor = parametros.get('edad');
  const edad: FiltroEdad =
    valor === 'todas' || valor === '3-5' || valor === '6-8' || valor === '9-12'
      ? valor
      : porDefecto;
  const n = Number(parametros.get('pagina') ?? 0);
  const pagina = Number.isSafeInteger(n) && n >= 0 ? n : 0;
  return { edad, pagina };
}
export function parametrosCatalogo(edad: FiltroEdad, pagina: number) {
  return new URLSearchParams({ edad, pagina: String(pagina) });
}
export function rutaCatalogo(
  parametros: URLSearchParams,
  porDefecto: FiltroEdad = 'todas',
) {
  const { edad, pagina } = leerCatalogo(parametros, porDefecto);
  return '/?' + parametrosCatalogo(edad, pagina);
}
