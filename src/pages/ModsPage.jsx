import { useRef } from 'react';
import useRise from '../hooks/useRise.js';
import LinkBar from '../components/LinkBar.jsx';
import Footer from '../components/Footer.jsx';
import Vh from '../components/Vh.jsx';
import { MODS_PAGE as M } from '../data/mods.js';
import { PERSON } from '../data/site.js';

export default function ModsPage() {
  const root = useRef(null);
  useRise(root);
  return (
    <div className="wrap" ref={root}>
      <LinkBar home={false} />
      <header className="modhead">
        <div>
          <h1>{M.title}</h1>
          <p className="tagline">{M.tagline}</p>
        </div>
        <ul className="reach">
          <li><a href={M.steam}>Steam Workshop</a></li>
          <li><a href={PERSON.github}>{PERSON.githubLabel}</a></li>
          <li><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></li>
        </ul>
      </header>
      <main className="mods">
        <div className="intro">
          <h2>{M.tested.heading}</h2>
          <p>{M.tested.text}</p>
          <p className="kd">{M.tested.facts}</p>
        </div>
        <div>
          {M.mods.map(m => (
            <article key={m.id} className="project rise" id={m.id} aria-labelledby={`${m.id}-title`}>
              <h2 id={`${m.id}-title`}>{m.name}</h2>
              <p>{m.say}</p>
              <p className="facts">{m.facts}</p>
              <dl className="ledger">
                {m.ledger.map(l => [
                  <dt key={`${l.label}-t`} className={l.done ? 'done' : undefined}>{l.label}</dt>,
                  <dd key={`${l.label}-d`}>{l.text}</dd>
                ])}
              </dl>
              <div className="links">
                {m.links.map(([label, href]) => <a key={href} href={href}>{label}<Vh>: {m.name}</Vh></a>)}
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer note={M.status} home={false} />
    </div>
  );
}
