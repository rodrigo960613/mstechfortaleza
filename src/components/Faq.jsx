import { Icon } from './Icon.jsx';
import { WaLink } from './Links.jsx';
import { Reveal } from '../hooks/useReveal.jsx';

const FAQ = [
  ['Os iPhones lacrados têm garantia?', 'Sim. Todos os aparelhos lacrados do catálogo têm 1 ano de garantia pela Apple.'],
  ['O que significa CPO?', 'CPO (Certified Pre-Owned) indica um aparelho certificado. Quando o modelo é CPO, a etiqueta aparece no card e na mensagem enviada ao WhatsApp.'],
  ['O que quer dizer a origem do aparelho?', 'É o país de onde o aparelho veio (Brasil, EUA, Japão, Índia e outros). Mostramos a origem em cada modelo para você escolher com clareza. Se tiver dúvida sobre alguma origem, pergunte no WhatsApp.'],
  ['Como faço para comprar?', 'Escolha o modelo, a cor e a memória no catálogo e clique em “Quero esse modelo”. O WhatsApp abre com a mensagem pronta e a equipe confirma disponibilidade e forma de pagamento.'],
  ['Vocês vendem seminovos?', 'Sim. Temos seminovos das linhas iPhone 11, 12, 13, 14, 15 e 16. Fale com a equipe para saber a condição e a garantia do aparelho que você escolheu.'],
  ['Os preços podem mudar?', 'Os preços são sujeitos a alteração e a disponibilidade varia. Confirme o valor atualizado no WhatsApp antes de fechar.'],
  ['Vocês fazem assistência técnica?', 'Sim. Trocamos tela (LCD, OLED e OLED Soft), vidro traseiro, carcaça e bateria, com peças de alta qualidade. A tabela de valores está na seção Assistência.'],
  ['Onde fica a loja?', 'Em Fortaleza/CE. A localização exata está no mapa logo abaixo, com botão para traçar a rota.'],
];

export default function Faq() {
  return (
    <section className="sec sec-faq" id="duvidas" aria-labelledby="h-faq">
      <div className="wrap faq-grid">
        <Reveal as="header" className="sec-head">
          <h2 id="h-faq">Ficou com alguma dúvida?</h2>
          <p className="sub">Separamos as perguntas mais comuns. Se a sua não estiver aqui, chame a gente.</p>
          <WaLink text="Olá, MS TECH! Tenho uma dúvida." className="btn btn-ink btn-lg"><Icon name="wa" />Tirar dúvidas no WhatsApp</WaLink>
        </Reveal>
        <Reveal className="faq" d="10">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0 ? true : undefined}><summary>{q}<span className="pm" /></summary><div><p>{a}</p></div></details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
