import { Reveal } from '../hooks/useReveal.jsx';

const ITEMS = [
  [undefined, '1 ano de garantia Apple', 'Todos os lacrados do catálogo saem com 1 ano de garantia pela Apple.'],
  ['08', 'Origem à vista', 'Cada aparelho mostra cor, memória, origem e se é CPO. Sem surpresa na hora de fechar.'],
  ['16', 'Atendimento no WhatsApp', 'Você escolhe no site e a conversa já começa com o modelo, a cor e o valor.'],
  ['24', 'Assistência na própria loja', 'Tela, vidro traseiro, carcaça e bateria com peças de alta qualidade.'],
];

export default function Why() {
  return (
    <section className="sec sec-why" aria-labelledby="h-why">
      <div className="wrap">
        <Reveal as="header" className="sec-head"><h2 id="h-why">Compra tranquila, do clique à entrega.</h2></Reveal>
        <div className="why-grid">
          {ITEMS.map(([d, t, p]) => <Reveal as="article" d={d} key={t}><h3>{t}</h3><p>{p}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}
