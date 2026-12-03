import { ADS, SECTIONS } from '../data/site.js';
import { Links } from './ToolCards.jsx';

export default function AdsCard() {
  return (
    <section id="video" aria-labelledby="video-title">
      <div className="head"><h2 id="video-title">{SECTIONS.video.title}</h2><p>{SECTIONS.video.intro}</p></div>
      <article className="ads rise">
        <div className="th"><img src={`img/${ADS.img}.webp`} width={ADS.w} height={ADS.h} alt={ADS.alt} loading="lazy" /></div>
        <div className="txt">
          <h3>{ADS.name}</h3><p>{ADS.say}</p>
          <ul className="chips">{ADS.stack.map(s => <li key={s}>{s}</li>)}</ul>
          <Links name="AI video ads" links={ADS.links} />
        </div>
      </article>
    </section>
  );
}
