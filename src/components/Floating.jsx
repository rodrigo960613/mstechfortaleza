import { Icon } from './Icon.jsx';
import { WaLink } from './Links.jsx';
import { prefersReducedMotion, useScrolledPast } from '../hooks/usePageEffects.js';

/** Botões flutuantes: WhatsApp e voltar ao topo (aparece depois de rolar 700 px). */
export default function Floating() {
  const showTop = useScrolledPast(700);
  return (
    <>
      <WaLink className="fab fab-wa" aria-label="Falar no WhatsApp"><Icon name="wa" /><span className="fab-tip">Fale com a gente</span></WaLink>
      <button className="fab fab-top" aria-label="Voltar ao início" hidden={!showTop} onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}><Icon name="up" /></button>
    </>
  );
}
