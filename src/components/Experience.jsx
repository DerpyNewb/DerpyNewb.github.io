import { EXPERIENCE, SECTIONS } from '../data/site.js';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="head"><h2 id="experience-title">{SECTIONS.experience.title}</h2></div>
      <ul className="exp">
        {EXPERIENCE.map(e => (
          <li key={e.title}>
            <span className="label">{e.when}</span>
            <div>
              <h3>{e.title}</h3>
              <p className="kd">{e.where}</p>
              <p>{e.did} {e.link && <a href={e.link[1]}>{e.link[0]}</a>}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
