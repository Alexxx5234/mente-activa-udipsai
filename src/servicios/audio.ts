import { AJUSTES_INICIALES } from '../modelo/tipos';
import type { Ajustes } from '../modelo/tipos';
let ajustes = AJUSTES_INICIALES;
let contexto: AudioContext | undefined,
  bus: GainNode | undefined,
  reloj: number | undefined,
  paso = 0;
let narrando = false;
const pendientes = new Set<() => void>();
const melodia = [
  392, 440, 523.25, 440, 392, 329.63, 349.23, 392, 293.66, 349.23, 392, 440,
];
let vozActual: SpeechSynthesisVoice | undefined;
function buscarVoz() {
  if (!('speechSynthesis' in window)) return;
  const voces = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('es'));
  vozActual = [...voces].sort((a, b) => puntuar(b) - puntuar(a))[0];
}
function puntuar(v: SpeechSynthesisVoice) {
  return (
    (/natural|premium|neural|enhanced/i.test(v.name) ? 10 : 0) +
    (v.lang === 'es-EC' ? 4 : v.lang === 'es-MX' || v.lang === 'es-US' ? 3 : 0) +
    (v.localService ? 2 : 0)
  );
}
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  buscarVoz();
  window.speechSynthesis.addEventListener('voiceschanged', buscarVoz);
}
function nivelMusica() {
  return ajustes.musica
    ? (ajustes.volumenMusica / 100) * 0.13 * (narrando ? 0.22 : 1)
    : 0;
}
function ajustarBus() {
  if (contexto && bus)
    bus.gain.setTargetAtTime(nivelMusica(), contexto.currentTime, 0.12);
}
export function configurarAudio(a: Ajustes) {
  ajustes = a;
  ajustarBus();
  if (!a.musica) detenerMusica();
  if (!a.voz) detenerVoz();
  if (!a.sonido || a.volumenSonido === 0) detenerEfectos();
  else if (efectoActivo) efectoActivo.volume = a.volumenSonido / 100;
}
export function detenerVoz() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  for (const resolver of [...pendientes]) resolver();
  narrando = false;
  ajustarBus();
}
export function vozOcupada() {
  return (
    'speechSynthesis' in window &&
    (window.speechSynthesis.speaking || window.speechSynthesis.pending)
  );
}
export function anunciar(
  texto: string,
  opciones: { manual?: boolean; reemplazar?: boolean } = {},
): Promise<void> {
  if (
    (!ajustes.voz && !opciones.manual) ||
    ajustes.volumenVoz === 0 ||
    !('speechSynthesis' in window)
  )
    return Promise.resolve();
  if (opciones.reemplazar) detenerVoz();
  buscarVoz();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = vozActual?.lang ?? 'es-EC';
    if (vozActual) u.voice = vozActual;
    u.rate = ajustes.velocidad;
    u.pitch = 1.05;
    u.volume = ajustes.volumenVoz / 100;
    let finalizado = false;
    const fin = () => {
      if (finalizado) return;
      finalizado = true;
      pendientes.delete(fin);
      window.clearTimeout(maximo);
      narrando = window.speechSynthesis.speaking || window.speechSynthesis.pending;
      ajustarBus();
      resolve();
    };
    const maximo = window.setTimeout(
      fin,
      Math.max(2000, (texto.length * 130) / ajustes.velocidad + 3000),
    );
    pendientes.add(fin);
    u.onstart = () => {
      narrando = true;
      ajustarBus();
    };
    u.onend = fin;
    u.onerror = fin;
    try {
      window.speechSynthesis.speak(u);
    } catch {
      fin();
    }
  });
}
export function escuchar(texto: string) {
  return anunciar(texto, { manual: true, reemplazar: true });
}
function audio() {
  contexto ??= new AudioContext();
  void contexto.resume().catch(() => undefined);
  return contexto;
}
function nota(
  f: number,
  inicio: number,
  dur: number,
  intensidad: number,
  destino: AudioNode,
  tipo: OscillatorType = 'sine',
) {
  if (!contexto) return;
  const o = contexto.createOscillator(),
    g = contexto.createGain();
  o.type = tipo;
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, inicio);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, intensidad), inicio + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, inicio + dur);
  o.connect(g);
  g.connect(destino);
  o.start(inicio);
  o.stop(inicio + dur + 0.01);
}
function tocar() {
  if (!contexto || !bus) return;
  const t = contexto.currentTime + 0.02;
  nota(melodia[paso % melodia.length], t, 0.62, 0.2, bus);
  if (paso % 4 === 0)
    nota([130.8, 146.8, 164.8][Math.floor(paso / 4) % 3], t, 1.6, 0.05, bus);
  paso++;
}
export function iniciarMusica() {
  if (!ajustes.musica || reloj !== undefined) return;
  try {
    const a = audio();
    bus = a.createGain();
    bus.gain.value = 0;
    bus.connect(a.destination);
    ajustarBus();
    tocar();
    reloj = window.setInterval(tocar, 720);
  } catch {
    /* El juego sigue sin audio. */
  }
}
export function detenerMusica() {
  if (reloj !== undefined) {
    window.clearInterval(reloj);
    reloj = undefined;
  }
  if (contexto && bus) {
    const anterior = bus;
    bus = undefined;
    anterior.gain.setTargetAtTime(0, contexto.currentTime, 0.12);
    window.setTimeout(() => anterior.disconnect(), 550);
  }
}
type Efecto = 'acierto' | 'error' | 'aplausos';
const efectos = new Map<Efecto, HTMLAudioElement>();
let efectoActivo: HTMLAudioElement | undefined;

function obtenerEfecto(tipo: Efecto) {
  if (!efectos.has(tipo)) {
    const elemento = new Audio(import.meta.env.BASE_URL + 'audio/' + tipo + '.wav');
    elemento.preload = 'auto';
    efectos.set(tipo, elemento);
  }
  return efectos.get(tipo)!;
}
// Carga anticipada y reproducción directamente desde el clic, incluso sin música.
export function prepararEfectos() {
  if (typeof Audio === 'undefined') return;
  for (const tipo of ['acierto', 'error', 'aplausos'] as const) obtenerEfecto(tipo);
}
export function detenerEfectos() {
  if (efectoActivo) {
    efectoActivo.pause();
    efectoActivo.currentTime = 0;
    efectoActivo = undefined;
  }
}
export function reproducirEfecto(tipo: Efecto) {
  if (!ajustes.sonido || ajustes.volumenSonido === 0) return;
  try {
    detenerEfectos();
    const sonido = obtenerEfecto(tipo);
    sonido.volume = ajustes.volumenSonido / 100;
    efectoActivo = sonido;
    // HTMLAudio se reproduce sin depender del AudioContext de la música.
    void sonido.play().catch((error: DOMException) => {
      if (efectoActivo !== sonido || error.name === 'AbortError') return;
      // Respaldo para navegadores que no pueden abrir la muestra PCM.
      try {
        const a = audio(),
          v = ajustes.volumenSonido / 100;
        const notas =
          tipo === 'error'
            ? [370, 270]
            : tipo === 'aplausos'
              ? [523, 659, 784]
              : [660, 880];
        notas.forEach((f, i) =>
          nota(f, a.currentTime + i * 0.12, 0.3, 0.2 * v, a.destination),
        );
      } catch {
        /* La respuesta visual permanece disponible. */
      }
    });
  } catch {
    /* El juego no depende de la reproducción de sonido. */
  }
}
export function celebrar(final = false) {
  reproducirEfecto(final ? 'aplausos' : 'acierto');
}
