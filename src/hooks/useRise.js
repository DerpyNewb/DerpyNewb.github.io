import { useEffect } from 'react';

export default function useRise(ref) {
  useEffect(() => {
    window.__risen = true;
    const els = [...ref.current.querySelectorAll('.rise')];
    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.transitionDelay = Math.min(i * 60, 300) + 'ms';
        e.target.addEventListener('transitionend', () => { e.target.style.transitionDelay = ''; }, { once: true });
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}
