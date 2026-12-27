import { useEffect, useRef, useState } from 'react';
import { FOCUS } from '../data/site.js';

export default function HeroFocus() {
  const stage = useRef(null), scene = useRef(null);
  const [live, setLive] = useState(false), [front, setFront] = useState(0), [turning, setTurning] = useState(true);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    let gone = false;
    const drop = () => { scene.current?.dispose(); scene.current = null; };
    const load = () => import('../three/focusScene.js')
      .then(m => m.createFocusScene(stage.current, { onFocus: setFront, onHand: () => setTurning(false), onLost: () => { drop(); setLive(false); } }))
      .then(s => {
        if (gone) return s.dispose();
        scene.current = s;
        setLive(true);
        if (new URLSearchParams(location.search).has('debug')) window.debugScene = s.debug;
      })
      .catch(e => console.warn('3D header off, the still image stays:', e.message));
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); load(); } });
    near.observe(stage.current);
    return () => { gone = true; near.disconnect(); drop(); };
  }, []);
  const pick = i => { scene.current?.show(i); };
  const toggle = () => { scene.current.auto(!turning); setTurning(!turning); };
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
