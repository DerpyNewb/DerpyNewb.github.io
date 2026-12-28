import { useEffect, useRef, useState } from 'react';

export default function useScene(load, { name, margin = '0px' }) {
  const stage = useRef(null), scene = useRef(null);
  const [live, setLive] = useState(false), [front, setFront] = useState(0), [step, setStep] = useState(0), [turning, setTurning] = useState(true);
  useEffect(() => {
    if (!load || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    let gone = false;
    const drop = () => { scene.current?.dispose(); scene.current = null; };
    const start = () => load(stage.current, { onFocus: setFront, onStep: setStep, onHand: (on = false) => setTurning(on), onLost: () => { drop(); setLive(false); setFront(0); setStep(0); } })
      .then(s => {
        if (gone) return s.dispose();
        scene.current = s;
        setLive(true);
        if (new URLSearchParams(location.search).has('debug')) (window.debugScenes ??= {})[name] = s.debug;
      })
      .catch(e => console.warn(`3D ${name} off, the still image stays:`, e.message));
    const near = new IntersectionObserver(seen => { if (seen.at(-1).isIntersecting) { near.disconnect(); start(); } }, { rootMargin: margin });
    near.observe(stage.current);
    return () => { gone = true; near.disconnect(); drop(); };
  }, []);
  const pick = i => scene.current?.show(i);
  const toggle = () => { scene.current.auto(!turning); setTurning(!turning); };
  return { stage, live, front, step, turning, pick, toggle };
}
