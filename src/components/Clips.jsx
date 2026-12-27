import Vh from './Vh.jsx';

export default function Clips({ clips }) {
  return (
    <section className="clips rise" aria-label="Style demos">
      <p className="clips-intro">Four 10-second demos, each in a different style. All four are built and rendered in Blender with Python. The music is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
      {clips.map(clip => (
        <figure key={clip.src}>
          <video className="clip" controls playsInline preload="none" poster={clip.poster} width={clip.w} height={clip.h} aria-label={clip.label}>
            <source src={clip.src} type="video/mp4" />
          </video>
          <figcaption><b>{clip.name}</b> {clip.caption} {clip.credits.map(([label, href]) => <a key={href} href={href}>{label}<Vh>: {clip.name}</Vh></a>)}</figcaption>
        </figure>
      ))}
    </section>
  );
}
