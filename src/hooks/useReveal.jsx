import { useEffect, useRef } from 'react';
import { cx } from '../lib/format.js';

let io;
function getObserver() {
  if (io) return io;
  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  return io;
}

/**
 * Entrada suave ao rolar. O CSS esconde [data-reveal] só quando o JavaScript está ativo
 * e mostra tudo se o visitante prefere menos movimento.
 * `d` escolhe o atraso: d="08" aplica a classe .d08 (0,08s).
 */
export function Reveal({ as: Tag = 'div', d, className, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { el.classList.add('is-in'); return undefined; }
    const obs = getObserver();
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);
  return <Tag ref={ref} data-reveal="" className={cx(d && `d${d}`, className)} {...rest}>{children}</Tag>;
}
