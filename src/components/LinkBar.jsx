import { NAV, PERSON } from '../data/site.js';

export default function LinkBar({ home = true }) {
  const to = href => (home || !href.startsWith('#') ? href : `index.html${href}`);
  return (
    <header className="bar">
      <a className="brand" href={home ? '#top' : 'index.html'}>{PERSON.name}</a>
      <nav aria-label="Site">
        {NAV.map(n => <a key={n.href} href={to(n.href)} aria-current={!home && n.href === 'mods.html' ? 'page' : undefined}>{n.label}</a>)}
      </nav>
    </header>
  );
}
