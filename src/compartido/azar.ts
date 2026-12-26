export type Azar = () => number;

export function mezclar<T>(valores: readonly T[], azar: Azar = Math.random): T[] {
  const copia = [...valores];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const otro = Math.floor(azar() * (i + 1));
    [copia[i], copia[otro]] = [copia[otro], copia[i]];
  }
  return copia;
}

export function elegir<T>(valores: readonly T[], azar: Azar = Math.random): T {
  if (valores.length === 0) throw new Error('No hay elementos para elegir.');
  return valores[Math.floor(azar() * valores.length)];
}

export function mismasRespuestas(
  respuesta: string[],
  objetivo: string[],
  orden: boolean,
) {
  if (respuesta.length !== objetivo.length) return false;
  return orden
    ? respuesta.every((valor, i) => valor === objetivo[i])
    : new Set(respuesta).size === objetivo.length &&
        objetivo.every((valor) => respuesta.includes(valor));
}

export function identificador() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `local-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}
