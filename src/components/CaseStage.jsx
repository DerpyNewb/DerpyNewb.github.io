import Vh from './Vh.jsx';

export default function CaseStage({ c, scene }) {
  const { stage, live, front, step, turning, pick, toggle } = scene;
  const items = c.versions || c.projects;
  return (
    <div className={`casestage ${c.stage}`}>
      <div className={`scene${live ? ' live' : ''}`} ref={stage} aria-hidden="true">
        <img className="still" src={`img/stage-${c.stage}.webp`} width="1600" height="900" alt="" loading="lazy" />
      </div>
      {c.versions && live && (
        <ul className="areas" aria-label="Versions">
          {c.versions.map((v, i) => <li key={v.name}><button type="button" className={i === front ? 'on' : undefined} aria-pressed={i === front} onClick={() => pick(i)}>{v.name}</button></li>)}
        </ul>
      )}
      <div className="runs">
        {items.map((p, i) => (
          <div key={p.name} className={i === front ? 'on' : undefined}>
            {p.run
              ? <><p className="now"><b>{p.name}</b></p><ol className="steps">{p.run.map((s, k) => <li key={s} className={live && k === step ? 'on' : undefined}>{s}</li>)}</ol></>
              : <p className="now"><b>{p.name}</b> {p.now}</p>}
          </div>
        ))}
      </div>
      {live && <button type="button" className="hold" onClick={toggle}>{turning ? 'Pause' : 'Play'}<Vh>: {c.name} animation</Vh></button>}
    </div>
  );
}
