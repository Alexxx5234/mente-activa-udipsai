import { useState } from 'react';
import { RotateCcw, Volume2, Sun, Accessibility } from 'lucide-react';
import { useAplicacion } from '../app/Contexto';
import { AJUSTES_INICIALES } from '../modelo/tipos';
import type { Ajustes } from '../modelo/tipos';
import { escuchar, reproducirEfecto } from '../servicios/audio';
type Booleanos =
  'sonido' | 'voz' | 'musica' | 'narrarPuntero' | 'resaltar' | 'movimientoReducido';
type Valores =
  'volumenSonido' | 'volumenVoz' | 'volumenMusica' | 'velocidad' | 'brillo' | 'texto';
export function PanelAjustes() {
  const { ajustes: a, actualizarAjustes, guardando } = useAplicacion();
  const [tab, setTab] = useState<'audio' | 'pantalla' | 'acceso'>('audio'),
    [reset, setReset] = useState(false);
  const cambiar = <K extends keyof Ajustes>(k: K, v: Ajustes[K]) =>
    actualizarAjustes({ ...a, [k]: v });
  const check = (k: Booleanos, t: string) => (
    <label className="check-ajuste">
      <span>{t}</span>
      <input
        type="checkbox"
        checked={a[k]}
        onChange={(e) => cambiar(k, e.target.checked)}
      />
    </label>
  );
  const rango = (k: Valores, t: string, min = 0, max = 100, step = 5) => (
    <label className="rango">
      <span>
        {t}
        <b>{k === 'velocidad' ? a[k].toFixed(2) + '×' : a[k] + '%'}</b>
      </span>
      <input
        aria-label={t}
        type="range"
        min={min}
        max={max}
        step={step}
        value={a[k]}
        onChange={(e) => cambiar(k, Number(e.target.value))}
      />
    </label>
  );
  return (
    <div className="ajustes">
      <div className="segmentos" role="group" aria-label="Categoría de ajustes">
        <button aria-pressed={tab === 'audio'} onClick={() => setTab('audio')}>
          <Volume2 /> Audio
        </button>
        <button aria-pressed={tab === 'pantalla'} onClick={() => setTab('pantalla')}>
          <Sun /> Pantalla
        </button>
        <button aria-pressed={tab === 'acceso'} onClick={() => setTab('acceso')}>
          <Accessibility /> Acceso
        </button>
      </div>
      {tab === 'audio' ? (
        <div className="ajustes-cuerpo">
          {check('voz', 'Voz automática')}
          {rango('volumenVoz', 'Volumen de voz')}
          {rango('velocidad', 'Velocidad de voz', 0.6, 1.3, 0.05)}
          {check('musica', 'Música tranquila')}
          {rango('volumenMusica', 'Volumen de música')}
          {check('sonido', 'Efectos y aplausos')}
          {rango('volumenSonido', 'Volumen de efectos')}
          <button
            className="boton secundario"
            onClick={() =>
              void escuchar(
                '¡Hola! Estoy aquí para acompañarte. Vamos a jugar a tu ritmo.',
              )
            }
          >
            Probar voz
          </button>
          <button
            className="boton secundario"
            disabled={!a.sonido || a.volumenSonido === 0}
            onClick={() => reproducirEfecto('aplausos')}
          >
            Probar aplausos
          </button>
        </div>
      ) : tab === 'pantalla' ? (
        <div className="ajustes-cuerpo">
          {rango('texto', 'Tamaño de letras', 90, 150, 5)}
          {rango('brillo', 'Brillo visual', 55, 100, 5)}
          <label>
            Contraste
            <select
              value={a.contraste}
              onChange={(e) =>
                cambiar('contraste', e.target.value as Ajustes['contraste'])
              }
            >
              <option value="normal">Normal</option>
              <option value="oscuro">Oscuro</option>
              <option value="alto">Alto contraste</option>
            </select>
          </label>
        </div>
      ) : (
        <div className="ajustes-cuerpo">
          {check('narrarPuntero', 'Leer el elemento señalado o enfocado')}
          {check('resaltar', 'Resaltar botones y opciones')}
          {check('movimientoReducido', 'Reducir animaciones')}
          <label>
            Tiempo para observar
            <select
              value={a.observacion}
              onChange={(e) =>
                cambiar('observacion', e.target.value as Ajustes['observacion'])
              }
            >
              <option value="normal">Normal</option>
              <option value="amplia">Más tiempo</option>
              <option value="manual">Yo decido cuándo continuar</option>
            </select>
          </label>
          <small>El tiempo de respuesta siempre es libre.</small>
        </div>
      )}
      {reset ? (
        <div className="confirmacion">
          <p>¿Restablecer los ajustes? Los perfiles y resultados se conservan.</p>
          <div className="acciones">
            <button className="boton secundario" onClick={() => setReset(false)}>
              Cancelar
            </button>
            <button
              className="boton principal"
              onClick={() => {
                actualizarAjustes({ ...AJUSTES_INICIALES });
                setReset(false);
              }}
            >
              Restablecer
            </button>
          </div>
        </div>
      ) : (
        <button className="boton secundario restaurar" onClick={() => setReset(true)}>
          <RotateCcw size={16} /> Restablecer configuración
        </button>
      )}
      {guardando && <small role="status">Guardando preferencias…</small>}
    </div>
  );
}
