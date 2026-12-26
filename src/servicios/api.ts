import { solicitarLocal, prepararDescarga } from './local/almacen.mjs';

export async function solicitar<T>(ruta: string, metodo = 'GET', datos?: unknown): Promise<T> {
  return await solicitarLocal(ruta, metodo, datos) as T;
}
export async function descargar(ruta: string): Promise<void> {
  const {nombre, tipo, bytes} = await prepararDescarga(ruta);
  const url = URL.createObjectURL(new Blob([bytes], {type: tipo}));
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
