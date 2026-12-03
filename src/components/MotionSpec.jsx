import { useRef } from 'react';

const X = s => 3 * (1 - s) ** 2 * s * 0.05 + 3 * (1 - s) * s * s * 0.1 + s ** 3;
const Y = s => 3 * (1 - s) ** 2 * s * 0.7 + 3 * (1 - s) * s * s + s ** 3;
const ease = t => {
  let lo = 0, hi = 1;
  for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (X(m) < t) lo = m; else hi = m; }
  return Y(lo);
};

export default function MotionSpec() {
  const card = useRef(null), dot = useRef(null), raf = useRef(0);
  const draw = (t, y) => {
    card.current.setAttribute('y', 70 - 18 * y);
    dot.current.setAttribute('cx', 320 * t);
    dot.current.setAttribute('cy', 180 - 180 * y);
  };
  const play = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return draw(1, 1);
    cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    const tick = now => { const t = Math.min((now - t0) / 550, 1); draw(t, t < 1 ? ease(t) : 1); if (t < 1) raf.current = requestAnimationFrame(tick); };
    raf.current = requestAnimationFrame(tick);
  };
  return (
    <div className="spec rise">
      <span className="label">Spec sheet &middot; card entrance and hover</span>
      <svg viewBox="0 0 760 266" role="img" aria-label="A card rises 18 pixels over 0.55 seconds on the curve cubic-bezier 0.05, 0.7, 0.1, 1, staggered 60 milliseconds and capped at 300. On hover it lifts 3 pixels.">
        <rect x="20" y="70" width="220" height="140" rx="10" fill="none" stroke="#5a5960" strokeDasharray="4 4" />
        <rect ref={card} x="20" y="52" width="220" height="140" rx="10" fill="#202024" stroke="#ff8a66" strokeWidth="1.5" />
        <rect x="36" y="68" width="188" height="76" rx="4" fill="#2c2c31" /><rect x="36" y="156" width="120" height="10" rx="3" fill="#3a3a40" /><rect x="36" y="172" width="84" height="10" rx="3" fill="#3a3a40" />
        <g stroke="#bdbbc0"><line x1="256" y1="52" x2="256" y2="70" /><line x1="250" y1="52" x2="262" y2="52" /><line x1="250" y1="70" x2="262" y2="70" /></g>
        <text x="270" y="65">rise 18 px</text>
        <g transform="translate(400,30)">
          <line x1="0" y1="180" x2="320" y2="180" stroke="#5a5960" /><line x1="0" y1="0" x2="0" y2="180" stroke="#5a5960" />
          <path d="M0 180 C16 54 32 0 320 0" fill="none" stroke="#ff8a66" strokeWidth="2" />
          <circle ref={dot} cx="0" cy="180" r="5" fill="#ff8a66" />
          <text x="0" y="200">0 s</text><text x="290" y="200">0.55 s</text><text className="t" x="10" y="-12">cubic-bezier(0.05, 0.7, 0.1, 1)</text>
        </g>
        <text x="20" y="258">stagger 60 ms, capped at 300 ms &middot; hover lifts 3 px &middot; still under reduced motion</text>
      </svg>
      <button type="button" className="play" onClick={play}>Play the entrance</button>
    </div>
  );
}
