import { useState } from 'react';

export default function BeforeAfter({ before, after, labels, label }) {
  const [cut, setCut] = useState(50);
  return (
    <div className="ba rise" style={{ '--cut': `${cut}%` }}>
      <img src={`img/${before.src}.webp`} alt={before.alt} loading="lazy" />
      <img className="after" src={`img/${after.src}.webp`} alt={after.alt} loading="lazy" />
      <span className="tag l" aria-hidden="true">{labels[0]}</span><span className="tag r" aria-hidden="true">{labels[1]}</span>
      <input type="range" min="0" max="100" value={cut} aria-label={label} onChange={e => setCut(Number(e.target.value))} />
      <span className="line" aria-hidden="true" />
    </div>
  );
}
