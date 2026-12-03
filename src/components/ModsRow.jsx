import { MOD_LINKS, SECTIONS } from '../data/site.js';

export default function ModsRow() {
  return (
    <section id="mods" aria-labelledby="mods-title">
      <div className="head"><h2 id="mods-title">{SECTIONS.mods.title}</h2><p>{SECTIONS.mods.intro} <a href="mods.html">{SECTIONS.mods.more}</a></p></div>
      <ul className="modlist">
        {MOD_LINKS.map(m => <li key={m.anchor}><a href={`mods.html#${m.anchor}`}>{m.name}</a></li>)}
      </ul>
    </section>
  );
}
