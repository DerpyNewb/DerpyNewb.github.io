import { FOCUS } from '../data/site.js';
import useScene from '../hooks/useScene.js';

const load = (el, on) => import('../three/focusScene.js').then(m => m.createFocusScene(el, on));

export default function HeroFocus() {
  const { stage, live, front, turning, pick, toggle } = useScene(load, { name: 'hero' });
  return (
    <div className="focus">
      <div id="stage" ref={stage} className={live ? 'live' : undefined} aria-hidden="true">
        <img className="still" src="img/focus.webp" width="1200" height="900" alt="" />
      </div>
      <ul className="areas" aria-label="What I work on">
        {FOCUS.map((f, i) => (
          <li key={f.name}><a href={f.href} className={live && i === front ? 'on' : undefined} onPointerEnter={() => pick(i)} onFocus={() => pick(i)}>{f.name}</a></li>
        ))}
        {live && <li><button type="button" onClick={toggle}>{turning ? 'Stop turning' : 'Keep turning'}</button></li>}
      </ul>
    </div>
  );
}
