import { ChevronLeft, ChevronRight } from 'lucide-react';
export function Paginador({
  pagina,
  total,
  cambiar,
}: {
  pagina: number;
  total: number;
  cambiar: (n: number) => void;
}) {
  if (total <= 1) return null;
  return (
    <div className="paginador" aria-label="Paginación">
      <button
        className="icono"
        aria-label="Página anterior"
        onClick={() => cambiar(pagina - 1)}
        disabled={pagina <= 0}
      >
        <ChevronLeft />
      </button>
      <span>
        {pagina + 1} de {total}
      </span>
      <button
        className="icono"
        aria-label="Página siguiente"
        onClick={() => cambiar(pagina + 1)}
        disabled={pagina >= total - 1}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
