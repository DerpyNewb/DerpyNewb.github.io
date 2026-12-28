import PinnedShot from './PinnedShot.jsx';
import States from './States.jsx';
import BeforeAfter from './BeforeAfter.jsx';
import MotionSpec from './MotionSpec.jsx';
import CaseStage from './CaseStage.jsx';
import VideoStage from './VideoStage.jsx';
import Vh from './Vh.jsx';
import useScene from '../hooks/useScene.js';

const SCENES = {
  line: () => (el, on) => import('../three/lineScene.js').then(m => m.createLineScene(el, on)),
  shelf: () => (el, on) => import('../three/shelfScene.js').then(m => m.createShelfScene(el, on)),
  pages: c => (el, on) => import('../three/pagesScene.js').then(m => m.createPagesScene(el, { ...on, pages: c.versions }))
};

function Notes({ pins }) {
  if (!pins?.length) return null;
  return (
    <ol className="notes">
      {pins.map((p, i) => <li key={p.t}><span className="n" aria-hidden="true">{i + 1}</span><span><b>{p.t}</b>{p.d}</span></li>)}
    </ol>
  );
}

function Rows({ c, H = 'h3' }) {
  if (!c.problem) return null;
  return (
    <div className="rows">
      <div className="row"><H className="label">Problem</H><p>{c.problem}</p></div>
      {c.constraints && <div className="row"><H className="label">Constraints</H><p>{c.constraints}</p></div>}
      {c.decisions && <div className="row"><H className="label">Decisions</H><ol>{c.decisions.map(d => <li key={d}>{d}</li>)}</ol></div>}
      {c.states && <div className="row"><H className="label">States</H><States states={c.states} /></div>}
      {c.tested && <div className="row"><H className="label">Tested so far</H><p>{c.tested}</p></div>}
    </div>
  );
}

function LinkList({ links, name, front, pick }) {
  return links.map(([label, href], i) => <a key={href} href={href} className={i === front ? 'on' : undefined} onPointerEnter={pick && (() => pick(i))} onFocus={pick && (() => pick(i))}>{label}<Vh>: {name}</Vh></a>);
}

function Project({ p }) {
  return (
    <article className="proj" id={p.id} aria-labelledby={`${p.id}-title`}>
      <h3 id={`${p.id}-title`}>{p.name}</h3>
      <p className="kd">{p.kind}</p>
      <p className="say rise">{p.line}</p>
      {p.img && <PinnedShot c={p} />}
      <Notes pins={p.pins} />
      <Rows c={p} H="h4" />
      <ul className="chips">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
      <div className="links"><LinkList links={p.links} name={p.name} /></div>
    </article>
  );
}

export default function CaseFile({ c }) {
  const scene = useScene(SCENES[c.stage]?.(c), { name: c.stage, margin: '300px' });
  const drives = c.projects && scene.live;
  return (
    <article className={`case${c.wide ? ' wide' : ''}`} id={c.id} aria-labelledby={`${c.id}-title`}>
      <aside className="side">
        <div className="big" aria-hidden="true">{c.no}</div>
        <h2 id={`${c.id}-title`}>{c.name}</h2>
        <p className="kd">{c.kind} &middot; {c.year}</p>
        <div className="links"><LinkList links={c.links} name={c.name} front={drives ? scene.front : undefined} pick={drives ? scene.pick : undefined} /></div>
        <ul className="chips">{c.stack.map(s => <li key={s}>{s}</li>)}</ul>
      </aside>
      <div className="body">
        <p className="lede rise">{c.line}</p>
        {c.stage === 'video' ? <VideoStage /> : <CaseStage c={c} scene={scene} />}
        {c.note && <p className="aside">{c.note}</p>}
        {c.projects ? c.projects.map(p => <Project key={p.id} p={p} />) : (
          <>
            {c.before ? <BeforeAfter before={{ src: c.before, alt: c.beforeAlt }} after={{ src: c.img, alt: c.alt }} labels={c.compare.labels} label={c.compare.label} /> : <PinnedShot c={c} />}
            <Notes pins={c.pins} />
            <Rows c={c} />
          </>
        )}
        {c.extras?.includes('motionSpec') && <MotionSpec />}
      </div>
    </article>
  );
}
