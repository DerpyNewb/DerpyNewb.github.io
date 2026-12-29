import { useEffect, useRef, useState } from 'react';
import { DEMOS, TALL_DEMOS } from '../data/videos.js';
import Vh from './Vh.jsx';

const LISTS = { tv: DEMOS, phone: TALL_DEMOS }, SIDES = ['tv', 'phone'], CALLED = { tv: 'TV', phone: 'phone' };
const upright = Object.fromEntries(TALL_DEMOS.map(d => [d.name, d.src])), STYLES = [...DEMOS, ...TALL_DEMOS.filter(t => !DEMOS.some(d => d.name === t.name))];
const other = which => (which === 'tv' ? 'phone' : 'tv');

export default function VideoStage() {
  const view = useRef(null), tv = useRef(null), phone = useRef(null), scene = useRef(null), first = useRef(true);
  const screens = { tv, phone };
  const [at, setAt] = useState({ tv: 0, phone: 0 }), [playing, setPlaying] = useState({ tv: false, phone: false }), [muted, setMuted] = useState({ tv: true, phone: true });
  const [live, setLive] = useState(false), [side, setSide] = useState('both'), [narrow, setNarrow] = useState(false);
  const start = which => screens[which].current?.play().catch(() => {});
  const toggle = which => { const v = screens[which].current; if (v.paused) start(which); else v.pause(); };

  const aim = which => {
    const s = scene.current;
    s.look(which);
    setSide(which);
    if (s.narrow && !screens[other(which)].current.paused) { screens[other(which)].current.pause(); start(which); }
  };
  const pick = (which, i) => {
    const s = scene.current, n = (i + LISTS[which].length) % LISTS[which].length;
    if (s && (s.focus !== 'both' || s.narrow)) aim(which);
    if (n === at[which]) { screens[which].current.currentTime = 0; return start(which); }
    setAt(a => ({ ...a, [which]: n }));
  };
  const sound = which => {
    const v = screens[which].current;
    v.muted = !v.muted;
    if (!v.muted) { screens[other(which)].current.muted = true; start(which); }
  };
  const full = which => {
    const v = screens[which].current;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else v.webkitEnterFullscreen?.();
    start(which);
  };

  for (const which of SIDES) {
    useEffect(() => {
      if (first.current) return;
      scene.current?.screens[which].poster(LISTS[which][at[which]].poster);
      start(which);
    }, [at[which]]);
  }
  useEffect(() => { first.current = false; }, []);

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, calm = still || navigator.connection?.saveData, videos = { tv: tv.current, phone: phone.current };
    let gone = false, watch = null;
    for (const v of Object.values(videos)) v.muted = true;
    const plain = () => { watch?.disconnect(); scene.current?.run(false); scene.current = null; setLive(false); };
    const onFull = () => { for (const v of Object.values(videos)) v.controls = !scene.current || document.fullscreenElement === v; };
    const mount = async () => {
      const { mountStage } = await import('../three/videoStage.js');
      if (gone) return;
      const s = scene.current = mountStage({ host: view.current, tv: videos.tv, phone: videos.phone, still,
        onPick: which => { if (s.focus === which) return toggle(which); aim(which); start(which); } });
      s.canvas.addEventListener('webglcontextlost', () => { plain(); s.canvas.remove(); onFull(); });
      for (const which of SIDES) s.screens[which].poster(LISTS[which][0].poster);
      setNarrow(s.narrow); setSide(s.focus); setLive(true); onFull();
      if (new URLSearchParams(location.search).has('debug')) (window.debugScenes ??= {}).video = window.debugStage;
      let resume = calm ? [] : s.narrow ? ['tv'] : SIDES, seen = false;
      watch = new IntersectionObserver(entries => {
        const e = entries.at(-1);
        s.run(e.isIntersecting);
        if (e.isIntersecting) resume.forEach(start);
        else if (seen) { resume = SIDES.filter(k => !videos[k].paused); resume.forEach(k => videos[k].pause()); }
        seen = e.isIntersecting;
      }, { threshold: 0.15 });
      watch.observe(view.current);
    };
    const near = new IntersectionObserver(seen => { if (seen.at(-1).isIntersecting) { near.disconnect(); mount().catch(err => console.warn('3D video off, the plain players stay:', err.message)); } }, { rootMargin: '500px' });
    near.observe(view.current);
    document.addEventListener('fullscreenchange', onFull);
    return () => { gone = true; near.disconnect(); document.removeEventListener('fullscreenchange', onFull); plain(); };
  }, []);

  const player = which => {
    const now = LISTS[which][at[which]];
    return (
      <video ref={screens[which]} className={which} controls muted playsInline preload="none" crossOrigin="anonymous" tabIndex={live ? -1 : undefined}
        width={which === 'tv' ? 1280 : 1080} height={which === 'tv' ? 720 : 1920} poster={now.poster} src={now.src}
        aria-label={`Ten-second style demo: ${now.label}`}
        onPlay={() => setPlaying(p => ({ ...p, [which]: true }))} onPause={() => setPlaying(p => ({ ...p, [which]: false }))} onEmptied={() => setPlaying(p => ({ ...p, [which]: false }))}
        onVolumeChange={e => { const quiet = e.currentTarget.muted; setMuted(m => ({ ...m, [which]: quiet })); }} onEnded={() => pick(which, at[which] + 1)} />
    );
  };
  return (
    <section className={`vstage${live ? ' live' : ''}${live && narrow && side === 'phone' ? ' up' : ''}`} aria-label="Videos on a TV and a phone">
      <div className="view" ref={view}>
        <div className="plain">{player('tv')}{player('phone')}</div>
        {live && (
          <div className="sides" role="group" aria-label="Camera">
            {(narrow ? SIDES : ['both', ...SIDES]).map(s => <button key={s} type="button" className="key" aria-pressed={side === s} onClick={() => aim(s)}>{{ both: 'Both', tv: 'TV', phone: 'Phone' }[s]}</button>)}
          </div>
        )}
      </div>
      <div className="decks">
        {SIDES.map(which => (
          <div key={which} className="deck" role="group" aria-label={which === 'tv' ? 'TV' : 'Phone'}>
            <p className="now"><b>{LISTS[which][at[which]].name}</b> {LISTS[which][at[which]].caption}</p>
            <div className="keys">
              <button type="button" className="key" onClick={() => toggle(which)}>{playing[which] ? 'Pause' : 'Play'}<Vh> the {CALLED[which]}</Vh></button>
              <button type="button" className="key" onClick={() => sound(which)}>{muted[which] ? 'Turn sound on' : 'Turn sound off'}<Vh> for the {CALLED[which]}</Vh></button>
              <button type="button" className="key" onClick={() => full(which)}>Full screen<Vh> for the {CALLED[which]}</Vh></button>
            </div>
            <div className={`tray ${which}`}>
              {LISTS[which].map((v, i) => (
                <button key={v.src} type="button" title={v.name} aria-label={`Play ${v.name} on the ${CALLED[which]}`} aria-pressed={i === at[which]} onClick={() => pick(which, i)}>
                  <img src={v.poster} alt="" loading="lazy" width={which === 'tv' ? 160 : 54} height={which === 'tv' ? 90 : 96} />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <details className="credits">
        <summary>Credits for the thirteen style demos</summary>
        <p>CC BY 4.0 works are used under the <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution licence</a>.</p>
        <ul>
          {STYLES.map(d => (
            <li key={d.src}><b>{d.name}.</b> {d.credit} {d.credits.map(([label, href]) => <span key={href}><a href={href}>{label}<Vh>: {d.name}</Vh></a> </span>)}<a href={d.src}>Video file<Vh>: {d.name}</Vh></a>{upright[d.name] && upright[d.name] !== d.src && <> <a href={upright[d.name]}>Vertical video file<Vh>: {d.name}</Vh></a></>}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
