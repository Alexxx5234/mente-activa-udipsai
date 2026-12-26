import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';
export function Modal({
  titulo,
  children,
  alCerrar,
}: {
  titulo: string;
  children: ReactNode;
  alCerrar: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault();
        alCerrar();
      }}
    >
      <header className="cabecera-modal">
        <h2>{titulo}</h2>
        <button className="icono" onClick={alCerrar} aria-label="Cerrar">
          <X />
        </button>
      </header>
      <div className="modal-contenido">{children}</div>
    </dialog>
  );
}
