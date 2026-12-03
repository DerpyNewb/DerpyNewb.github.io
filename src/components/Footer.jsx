import { PERSON } from '../data/site.js';

export default function Footer({ note = PERSON.updated, home = true }) {
  return (
    <footer className="foot" id="contact">
      <div><span className="label">Contact</span><h2>Get in touch</h2><p className="kd">{note}</p></div>
      <ul className="reach">
        <li><a href={home ? '#top' : 'index.html'}>{PERSON.name}{home ? ', back to the top' : ', other projects'}</a></li>
        <li><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></li>
        <li><a href={PERSON.github}>{PERSON.githubLabel}</a></li>
      </ul>
    </footer>
  );
}
