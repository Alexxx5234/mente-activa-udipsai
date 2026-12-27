export function PantallaCarga({ mensaje = 'Cargando los juegos y perfiles…' }: { mensaje?: string }) {
  return (
    <div className="pantalla-carga" role="status" aria-live="polite">
      <div className="carga-bienvenida">
        <div className="carga-ilustraciones" aria-hidden="true">
          {['zorro', 'buho', 'conejo'].map((id) => (
            <span className="carga-amigo" key={id}><img src={'/carga/' + id + '.svg'} alt="" /></span>
          ))}
          <img className="carga-estrella" src="/carga/estrella.svg" alt="" />
          <img className="carga-sol" src="/carga/sol.svg" alt="" />
        </div>
        <p className="carga-titulo">¡Vamos a jugar!</p>
        <p className="carga-texto">{mensaje}</p>
        <div className="carga-puntos" aria-hidden="true"><span /><span /><span /></div>
      </div>
    </div>
  );
}
