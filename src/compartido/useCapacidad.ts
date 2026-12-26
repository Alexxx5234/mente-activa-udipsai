import { useState, useEffect } from 'react';
// Paginación en lugar de apretar el contenido cuando la pantalla es corta.
export function useCapacidad(normal: number, compacto: number, pequeno: number) {
  const medir = () =>
    window.innerHeight < 600
      ? pequeno
      : window.innerHeight < 800 || window.innerWidth < 680
        ? compacto
        : normal;
  const [cantidad, setCantidad] = useState(medir);
  useEffect(() => {
    const adaptar = () => setCantidad(medir());
    window.addEventListener('resize', adaptar);
    return () => window.removeEventListener('resize', adaptar);
  });
  return cantidad;
}
