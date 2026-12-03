import { CASES } from '../data/cases.js';
import { SECTIONS } from '../data/site.js';

export default function CaseIndex() {
  return (
    <section id="start" aria-labelledby="start-title">
      <div className="head"><h2 id="start-title">{SECTIONS.work.title}</h2><p>{SECTIONS.work.intro}</p></div>
      <nav className="index" aria-label="Case files">
        {CASES.map(c => (
          <a key={c.id} href={`#${c.id}`} data-img={c.img}>
            <span className="no">{c.no}</span><span className="nm">{c.name}</span><span className="kd">{c.kind}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}
