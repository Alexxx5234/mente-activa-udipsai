export function solicitarLocal(ruta: string, metodo?: string, datos?: unknown): Promise<unknown>;
export function prepararDescarga(ruta: string): Promise<{nombre: string; tipo: string; bytes: BlobPart}>;
