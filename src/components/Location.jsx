import { Icon } from './Icon.jsx';
import { ExtLink, WaLink } from './Links.jsx';
import { Reveal } from '../hooks/useReveal.jsx';

const MAP_SRC = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.306370175367!2d-38.5260709!3d-3.7432845999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c74b6915f09fdd%3A0x5dd1143a286a6f7e!2sMS%20TECH!5e0!3m2!1spt-BR!2sbr!4v1796352004004!5m2!1spt-BR!2sbr';

export default function Location() {
  return (
    <section className="sec sec-loc" id="localizacao" aria-labelledby="h-loc">
      <div className="wrap loc-grid">
        <div className="loc-info">
          <Reveal as="h2" d="06" id="h-loc">Estamos em Fortaleza, CE.</Reveal>
          <Reveal as="p" d="12">Atendimento pelo WhatsApp e na loja. Veja a localização no mapa e trace sua rota.</Reveal>
          <Reveal className="loc-actions" d="18">
            <ExtLink className="btn btn-ink" href="https://www.google.com/maps/dir/?api=1&destination=-3.7432846,-38.5260709"><Icon name="route" />Como chegar</ExtLink>
            <WaLink className="btn btn-outline"><Icon name="wa" />(85) 99900-2240</WaLink>
            <ExtLink className="btn btn-outline" href="https://www.instagram.com/ms_tech_085/"><Icon name="ig" />@ms_tech_085</ExtLink>
          </Reveal>
        </div>
        <Reveal className="map-card" d="10">
          <iframe src={MAP_SRC} title="Mapa com a localização da MS TECH" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
        </Reveal>
      </div>
    </section>
  );
}
