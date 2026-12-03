export default function States({ states }) {
  return (
    <div className="states">
      {states.map(([t, d, k]) => <div key={t} className={`state ${k}`}><span className="badge">{t}</span><p>{d}</p></div>)}
    </div>
  );
}
