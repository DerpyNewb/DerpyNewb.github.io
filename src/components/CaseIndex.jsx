import { useEffect, useRef, useState } from 'react';
import { CASES } from '../data/cases.js';
import { SECTIONS } from '../data/site.js';

export default function CaseIndex() {
  const [hover, setHover] = useState(false);
  const [img, setImg] = useState(null);
  const peek = useRef(null);
  useEffect(() => { setHover(matchMedia('(hover: hover)').matches); }, []);
  const on = c => ({
    onMouseEnter: () => { setImg(c.img); peek.current.classList.add('on'); },
    onMouseLeave: () => peek.current.classList.remove('on'),
    onMouseMove: e => { peek.current.style.left = e.clientX + 24 + 'px'; peek.current.style.top = e.clientY - 90 + 'px'; }
  });
  return (
    <section id="start" aria-labelledby="start-title">
      <div className="head"><h2 id="start-title">{SECTIONS.work.title}</h2><p>{SECTIONS.work.intro}</p></div>
      <nav className="index" aria-label="Case files">
        {CASES.map(c => (
          <a key={c.id} href={`#${c.id}`} {...(hover ? on(c) : {})}>
            <span className="no">{c.no}</span><span className="nm">{c.name}</span><span className="kd">{c.kind}</span>
          </a>
        ))}
      </nav>
      <div className="peek" ref={peek} aria-hidden="true">{img && <img src={`img/${img}.webp`} alt="" />}</div>
    </section>
  );
}
