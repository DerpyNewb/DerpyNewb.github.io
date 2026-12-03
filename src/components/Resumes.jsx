import { RESUMES, SECTIONS } from '../data/site.js';
import Vh from './Vh.jsx';

export default function Resumes() {
  return (
    <section id="resumes" aria-labelledby="resumes-title">
      <div className="head"><h2 id="resumes-title">{SECTIONS.resumes.title}</h2><p>{SECTIONS.resumes.intro}</p></div>
      <ul className="resumes">
        {RESUMES.map(r => (
          <li key={r.file} className="rise">
            <h3>{r.role}</h3><p>{r.summary}</p>
            <a href={`resumes/${r.file}`} download>Download<Vh> {r.sr}</Vh><span className="facts">PDF</span></a>
          </li>
        ))}
      </ul>
    </section>
  );
}
