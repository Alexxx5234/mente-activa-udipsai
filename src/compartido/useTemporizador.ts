import { useEffect, useRef, useState } from 'react';

// Conserva el tiempo restante al pausar o cambiar de pestaña.
export function useTemporizador(
  activo: boolean,
  clave: number | string,
  limite: number,
  alTerminar: () => void,
) {
  const [transcurrido, establecerTranscurrido] = useState({ clave, valor: 0 });
  const acumulado = useRef(0);
  const accion = useRef(alTerminar);
  useEffect(() => {
    accion.current = alTerminar;
  }, [alTerminar]);
  useEffect(() => {
    acumulado.current = 0;
    establecerTranscurrido({ clave, valor: 0 });
  }, [clave]);
  useEffect(() => {
    if (!activo) return;
    let anterior = performance.now();
    const intervalo = window.setInterval(() => {
      const ahora = performance.now();
      acumulado.current += ahora - anterior;
      anterior = ahora;
      establecerTranscurrido({ clave, valor: acumulado.current });
      if (limite > 0 && acumulado.current >= limite) {
        window.clearInterval(intervalo);
        accion.current();
      }
    }, 80);
    return () => window.clearInterval(intervalo);
  }, [activo, clave, limite]);
  return transcurrido.clave === clave ? transcurrido.valor : 0;
}
