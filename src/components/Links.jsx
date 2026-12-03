import Vh from './Vh.jsx';

export default function Links({ name, links }) {
  return (
    <p className="links">
      {links.map(([label, href]) => <a key={href} href={href}>{label}<Vh>: {name}</Vh></a>)}
    </p>
  );
}
