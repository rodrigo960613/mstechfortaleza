import { Icon } from './Icon.jsx';
import { WaLink } from './Links.jsx';
import { Reveal } from '../hooks/useReveal.jsx';

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="h-hero">
      <div className="wrap hero-in">
        <Reveal as="p" className="hero-where"><Icon name="pin" />Fortaleza, CE · atendimento pelo WhatsApp</Reveal>
        <Reveal as="h1" id="h-hero"><span className="hw">iPhone</span><span className="hs">novos e seminovos, com garantia e confiança.</span></Reveal>
        <Reveal className="hero-stack" d="12">
          <img className="cut cut-a" data-parallax="0.04" src="/assets/iphones/iphone17-pro-256gb-laranja.webp" alt="iPhone 17 Pro laranja" decoding="async" />
          <img className="cut cut-b" data-parallax="-0.03" src="/assets/iphones/iphone18-pro-max-256gb-bordo.webp" alt="iPhone 18 Pro Max bordô" decoding="async" />
          <img className="cut cut-c" data-parallax="0.06" src="/assets/iphones/iphone-duo-256gb-ceu-noturno.webp" alt="iPhone Duo céu noturno" decoding="async" />
        </Reveal>
        <div className="hero-foot">
          <Reveal as="p" className="lead" d="06">Lacrados com 1 ano de garantia pela Apple, seminovos revisados e assistência técnica no mesmo lugar. Escolha modelo, memória e cor e feche direto com a nossa equipe.</Reveal>
          <Reveal className="cta-row" d="12">
            <a className="btn btn-sol btn-lg" href="#catalogo">Ver catálogo<Icon name="chev" /></a>
            <WaLink className="btn btn-line btn-lg"><Icon name="wa" />Falar no WhatsApp</WaLink>
          </Reveal>
          <Reveal as="dl" className="facts" d="18">
            <div><dt>1 ano</dt><dd>de garantia Apple nos lacrados</dd></div>
            <div><dt>11 ao 18</dt><dd>iPhones novos e seminovos</dd></div>
            <div><dt>+2 mil</dt><dd>seguidores no Instagram</dd></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
