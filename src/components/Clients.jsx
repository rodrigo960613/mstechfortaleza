import { useRef } from 'react';
import { Icon } from './Icon.jsx';
import { WaLink } from './Links.jsx';
import { Reveal } from '../hooks/useReveal.jsx';
import { prefersReducedMotion } from '../hooks/usePageEffects.js';

// Para adicionar uma foto: coloque o arquivo em public/assets/clientes/ e inclua uma linha aqui.
const PHOTOS = [
  ['cliente-01.webp', 'Cliente com iPhone 15 rosa e a sacola da MS TECH'],
  ['cliente-02.webp', 'Cliente com iPhone branco e a sacola da MS TECH'],
  ['cliente-03.webp', 'Cliente com dois iPhones brancos e a sacola da MS TECH'],
  ['cliente-04.webp', 'Cliente com iPhone lilás e a sacola da MS TECH'],
  ['cliente-08.webp', 'Cliente com iPhone escuro e a sacola da MS TECH'],
  ['cliente-11.webp', 'Cliente com iPhone lilás e branco e a sacola da MS TECH'],
];

export default function Clients() {
  const scroller = useRef(null);
  const step = (dir) => {
    const el = scroller.current;
    const card = el.querySelector('.cli-card');
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  };

  return (
    <section className="sec sec-cli" id="clientes" aria-labelledby="h-cli">
      <div className="wrap">
        <Reveal as="header" className="sec-head sec-head-row">
          <div>
            <h2 id="h-cli">Quem já garantiu o iPhone com a gente.</h2>
            <p className="sub">Clientes reais, aparelho na mão e a sacola da MS TECH. Veja quem já levou o seu.</p>
          </div>
          <div className="arrows">
            <button className="arrow" aria-label="Anterior" onClick={() => step(-1)}><Icon name="chev" className="ic flip" /></button>
            <button className="arrow" aria-label="Próximo" onClick={() => step(1)}><Icon name="chev" /></button>
          </div>
        </Reveal>
        <div className="cli-scroll" ref={scroller} tabIndex={0} aria-label="Galeria de clientes" onKeyDown={onKey}>
          {PHOTOS.map(([file, alt]) => (
            <figure className="cli-card" key={file}><img loading="lazy" decoding="async" src={`/assets/clientes/${file}`} alt={alt} width="900" height="1200" /></figure>
          ))}
          <div className="cli-card cli-cta">
            <Icon name="star" /><h3>O próximo pode ser você</h3><p>Escolha seu modelo e receba o atendimento da MS TECH.</p>
            <WaLink text="Olá, MS TECH! Quero garantir meu iPhone." className="btn btn-ink"><Icon name="wa" />Quero o meu</WaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
