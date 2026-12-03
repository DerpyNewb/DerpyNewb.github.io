export default function PinnedShot({ c }) {
  const img = <img src={`img/${c.img}.webp`} width={c.w} height={c.h} alt={c.alt} loading="lazy" />;
  const pins = (c.pins || []).map((p, i) => (
    <span key={i} className="pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">{i + 1}</span>
  ));
  return (
    <figure className={`fig rise${c.wide ? ' wide' : ''}`}>
      {c.wide ? <div className="scroll" tabIndex={0} role="region" aria-label={`${c.name}, scrolls sideways`}><div className="canvas">{img}{pins}</div></div> : <div className="canvas" style={{ maxWidth: c.w }}>{img}{pins}</div>}
      {c.caption && <figcaption>{c.caption}</figcaption>}
    </figure>
  );
}
