import { useEffect, useRef } from 'react';

export default function HeroScreen() {
  const stage = useRef(null);
  useEffect(() => {
    if (!matchMedia('(min-width: 981px)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let live = null, gone = false;
    import('../three/screenScene.js')
      .then(m => m.createScreenScene(stage.current, 'img/late-trip.webp'))
      .then(s => {
        if (gone) return s.dispose();
        live = s;
        stage.current.classList.add('live');
        if (new URLSearchParams(location.search).has('debug')) window.debugScene = s.debug;
      })
      .catch(e => console.warn('3D header off, the still image stays:', e.message));
    return () => { gone = true; live?.dispose(); stage.current?.classList.remove('live'); };
  }, []);
  return (
    <div id="stage" ref={stage} aria-hidden="true">
      <div className="still"><img src="img/late-trip.webp" width="580" height="350" alt="" /></div>
    </div>
  );
}
