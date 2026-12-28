import { PERSON } from '../data/site.js';
import HeroFocus from './HeroFocus.jsx';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div>
        <span className="label">Case files &middot; 2026</span>
        <h1>{PERSON.name}</h1>
        <p className="tagline">{PERSON.tagline}</p>
        <p className="role">{PERSON.roleLine}</p>
        <ul className="reach">
          <li><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></li>
          <li><a href={PERSON.github}>{PERSON.githubLabel}</a></li>
          <li><a href={PERSON.resumeHref} download>Download my resume</a></li>
        </ul>
      </div>
      <HeroFocus />
    </section>
  );
}
