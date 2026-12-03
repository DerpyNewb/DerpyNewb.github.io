import { TOOLS, SECTIONS } from '../data/site.js';
import Vh from './Vh.jsx';

export function Links({ name, links }) {
  return (
    <p className="links">
      {links.map(([label, href]) => <a key={href} href={href}>{label}{label.startsWith('Source') || label === 'Download' ? <Vh>: {name}</Vh> : null}</a>)}
    </p>
  );
}

export default function ToolCards() {
  return (
    <section id="tools" aria-labelledby="tools-title">
      <div className="head"><h2 id="tools-title">{SECTIONS.tools.title}</h2><p>{SECTIONS.tools.intro}</p></div>
      <div className="tools">
        {TOOLS.map(t => (
          <article key={t.id} className={`tool rise${t.img ? '' : ' text'}`}>
            {t.img && <div className="th"><img src={`img/${t.img}.webp`} width={t.w} height={t.h} alt={t.alt} loading="lazy" /></div>}
            <div className="txt">
              <h3>{t.name}</h3><p>{t.say}</p>
              <ul className="chips">{t.stack.map(s => <li key={s}>{s}</li>)}</ul>
              <Links name={t.name} links={t.links} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
