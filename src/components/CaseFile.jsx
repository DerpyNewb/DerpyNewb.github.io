import PinnedShot from './PinnedShot.jsx';
import States from './States.jsx';
import BeforeAfter from './BeforeAfter.jsx';
import MotionSpec from './MotionSpec.jsx';
import Clips from './Clips.jsx';
import Vh from './Vh.jsx';

function Notes({ c }) {
  const items = c.pins?.length ? c.pins : c.notes;
  if (!items?.length) return null;
  return (
    <ol className={`notes${c.pins?.length ? '' : ' plain'}`}>
      {items.map((p, i) => (
        <li key={p.t}>{c.pins?.length ? <span className="n" aria-hidden="true">{i + 1}</span> : null}<span><b>{p.t}</b>{p.d}</span></li>
      ))}
    </ol>
  );
}

function Rows({ c, H = 'h3' }) {
  if (!c.problem) return null;
  return (
    <div className="rows">
      <div className="row"><H className="label">Problem</H><p>{c.problem}</p></div>
      <div className="row"><H className="label">Constraints</H><p>{c.constraints}</p></div>
      <div className="row"><H className="label">Decisions</H><ol>{c.decisions.map(d => <li key={d}>{d}</li>)}</ol></div>
      {c.states && <div className="row"><H className="label">States</H><States states={c.states} /></div>}
    </div>
  );
}

function LinkList({ links, name }) {
  return links.map(([label, href]) => <a key={href} href={href}>{label}<Vh>: {name}</Vh></a>);
}

function Project({ p }) {
  return (
    <article className="proj" id={p.id} aria-labelledby={`${p.id}-title`}>
      <h3 id={`${p.id}-title`}>{p.name}</h3>
      <p className="kd">{p.kind}</p>
      <p className="say rise">{p.line}</p>
      {p.img && <PinnedShot c={p} />}
      <Notes c={p} />
      <Rows c={p} H="h4" />
      <ul className="chips">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
      <div className="links"><LinkList links={p.links} name={p.name} /></div>
    </article>
  );
}

export default function CaseFile({ c }) {
  return (
    <article className={`case${c.wide ? ' wide' : ''}`} id={c.id} aria-labelledby={`${c.id}-title`}>
      <aside className="side">
        <div className="big" aria-hidden="true">{c.no}</div>
        <h2 id={`${c.id}-title`}>{c.name}</h2>
        <p className="kd">{c.kind} &middot; {c.year}</p>
        <ul className="chips">{c.stack.map(s => <li key={s}>{s}</li>)}</ul>
        <div className="links"><LinkList links={c.links} name={c.name} /></div>
      </aside>
      <div className="body">
        <p className="lede rise">{c.line}</p>
        {c.projects ? (
          <>
            <Rows c={c} />
            {c.projects.map(p => <Project key={p.id} p={p} />)}
          </>
        ) : (
          <>
            {c.clips && <Clips clips={c.clips} />}
            {c.before ? <BeforeAfter before={{ src: c.before, alt: c.beforeAlt }} after={{ src: c.img, alt: c.alt }} labels={c.compare.labels} label={c.compare.label} /> : <PinnedShot c={c} />}
            <Notes c={c} />
            <Rows c={c} />
          </>
        )}
        {c.extras?.includes('motionSpec') && <MotionSpec />}
      </div>
    </article>
  );
}
