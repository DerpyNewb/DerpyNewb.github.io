import PinnedShot from './PinnedShot.jsx';
import States from './States.jsx';
import BeforeAfter from './BeforeAfter.jsx';
import MotionSpec from './MotionSpec.jsx';
import Vh from './Vh.jsx';

export default function CaseFile({ c }) {
  const notes = c.pins.length ? c.pins : c.notes;
  return (
    <article className={`case${c.wide ? ' wide' : ''}`} id={c.id} aria-labelledby={`${c.id}-title`}>
      <aside className="side">
        <div className="big" aria-hidden="true">{c.no}</div>
        <h2 id={`${c.id}-title`}>{c.name}</h2>
        <p className="kd">{c.kind} &middot; {c.year}</p>
        <ul className="chips">{c.stack.map(s => <li key={s}>{s}</li>)}</ul>
        <div className="links">
          {c.links.map(([label, href]) => (
            <a key={href} href={href}>{label}{label.startsWith('Source') || label === 'Download' ? <Vh>: {c.name}</Vh> : null}</a>
          ))}
        </div>
      </aside>
      <div className="body">
        <p className="lede rise">{c.line}</p>
        {c.before ? <BeforeAfter before={{ src: c.before, alt: c.beforeAlt }} after={{ src: c.img, alt: c.alt }} labels={c.compare.labels} label={c.compare.label} /> : <PinnedShot c={c} />}
        <ol className={`notes${c.pins.length ? '' : ' plain'}`}>
          {notes.map((p, i) => (
            <li key={p.t}>{c.pins.length ? <span className="n" aria-hidden="true">{i + 1}</span> : null}<span><b>{p.t}</b>{p.d}</span></li>
          ))}
        </ol>
        <div className="rows">
          <div className="row"><h3 className="label">Problem</h3><p>{c.problem}</p></div>
          <div className="row"><h3 className="label">Constraints</h3><p>{c.constraints}</p></div>
          <div className="row"><h3 className="label">Decisions</h3><ol>{c.decisions.map(d => <li key={d}>{d}</li>)}</ol></div>
          {c.states && <div className="row"><h3 className="label">States</h3><States states={c.states} /></div>}
        </div>
        {c.extras?.includes('motionSpec') && <MotionSpec />}
      </div>
    </article>
  );
}
