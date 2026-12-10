import { Icon } from './Icon.jsx';
import { ExtLink } from './Links.jsx';
import { Reveal } from '../hooks/useReveal.jsx';

export default function Review() {
  return (
    <section className="sec sec-rev" aria-labelledby="h-rev">
      <div className="wrap">
        <Reveal className="rev-card">
          <div>
            <div className="stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" />)}</div>
            <h2 id="h-rev">Já comprou com a MS&nbsp;TECH? Deixe sua avaliação.</h2>
            <p>Leva menos de um minuto e ajuda outras pessoas a comprar com segurança.</p>
          </div>
          <div className="rev-actions">
            <ExtLink className="btn btn-sol btn-lg" href="https://search.google.com/local/writereview?placeid=ChIJ3Z_wFWlLxwcRfm9qKDoU0V0"><Icon name="star" />Avaliar no Google</ExtLink>
            <ExtLink className="btn btn-line btn-lg" href="https://www.google.com/maps?ftid=0x7c74b6915f09fdd:0x5dd1143a286a6f7e">Ver a loja no Google Maps</ExtLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
