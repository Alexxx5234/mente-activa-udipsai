import { useEffect } from 'react';
import type { Ajustes } from '../modelo/tipos';
import { anunciar, configurarAudio, vozOcupada } from '../servicios/audio';
const SELECTOR = 'button,a,input,select,[role="button"]';
export function useAccesibilidad(ajustes: Ajustes) {
  useEffect(() => configurarAudio(ajustes), [ajustes]);
  useEffect(() => {
    if (!ajustes.narrarPuntero) return;
    let pendiente: number | undefined,
      ultimo: Element | null = null;
    function limpiar() {
      window.clearTimeout(pendiente);
      ultimo = null;
    }
    function detectar(e: Event) {
      const el = (e.target as Element)?.closest?.(SELECTOR);
      if (
        !el ||
        el === ultimo ||
        el.closest('[aria-hidden="true"]') ||
        el.matches(':disabled')
      )
        return;
      limpiar();
      ultimo = el;
      const leer = () => {
        if (ultimo !== el || !el.isConnected) return;
        // No acumula narraciones antiguas ni interrumpe la consigna de una ronda.
        if (vozOcupada()) {
          pendiente = window.setTimeout(leer, 250);
          return;
        }
        const texto =
          el.getAttribute('data-voz') ||
          el.getAttribute('aria-label') ||
          el.textContent?.trim() ||
          el.closest('label')?.innerText.trim() ||
          el.getAttribute('title');
        if (texto) void anunciar(texto);
      };
      pendiente = window.setTimeout(leer, 480);
    }
    function salir(e: Event) {
      const siguiente = (e as PointerEvent).relatedTarget;
      if (siguiente instanceof Element && siguiente.closest(SELECTOR) === ultimo)
        return;
      limpiar();
    }
    document.addEventListener('pointerover', detectar);
    document.addEventListener('focusin', detectar);
    document.addEventListener('pointerout', salir);
    document.addEventListener('focusout', salir);
    document.addEventListener('click', limpiar, true);
    return () => {
      limpiar();
      document.removeEventListener('pointerover', detectar);
      document.removeEventListener('focusin', detectar);
      document.removeEventListener('pointerout', salir);
      document.removeEventListener('focusout', salir);
      document.removeEventListener('click', limpiar, true);
    };
  }, [ajustes.narrarPuntero]);
}
