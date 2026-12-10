import { useEffect, useState } from 'react';

/** Parallax de fundo: um único listener de rolagem, só anima o que está perto da tela. */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = Array.from(document.querySelectorAll('[data-parallax]')).map((el) => ({
      el, k: parseFloat(el.getAttribute('data-parallax')) || 0,
    }));
    let ticking = false;
    const run = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const p of items) {
        const r = p.el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const d = (r.top + r.height / 2 - vh / 2) * -p.k;
        p.el.style.transform = `translate3d(0,${d.toFixed(1)}px,0)`;
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    run();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
}

/** true quando a página rolou mais que `px` pixels (cabeçalho sólido, botão de voltar ao topo). */
export function useScrolledPast(px) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > px);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [px]);
  return past;
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
