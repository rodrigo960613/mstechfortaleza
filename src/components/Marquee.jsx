const ITEMS = ['iPhones lacrados', 'Seminovos com garantia', '1 ano de garantia Apple', 'Assistência técnica', 'Atendimento via WhatsApp', 'Fortaleza / CE'];

function Group() {
  return <div className="marquee-group">{ITEMS.map((t) => [<span key={t}>{t}</span>, <i key={t + 'i'} />])}</div>;
}

/** Faixa que corre sem parar (CSS puro). O segundo grupo repete o primeiro para o loop ficar contínuo. */
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track"><Group /><Group /></div>
    </div>
  );
}
