import Vh from './Vh.jsx';

export default function Clips({ clips }) {
  return (
    <section className="clips rise" aria-label="Style demos">
      <p className="clips-intro">Ten 10-second demos, each in a different style. The first five were made as demos, in Blender with Python, and the other five are cut from the explainers. The music is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, except for one CC0 track.</p>
      <div className="clips-row">
      {clips.map(clip => (
        <figure key={clip.src}>
          <video className="clip" controls playsInline preload="none" poster={clip.poster} width={clip.w} height={clip.h} aria-label={clip.label}>
            <source src={clip.src} type="video/mp4" />
          </video>
          <figcaption><b>{clip.name}</b> {clip.caption} {clip.credits.map(([label, href]) => <a key={href} href={href}>{label}<Vh>: {clip.name}</Vh></a>)}</figcaption>
        </figure>
      ))}
      </div>
    </section>
  );
}
