import { useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
import { Reveal } from '../hooks/useReveal.jsx';
import { cx } from '../lib/format.js';

const TICKS = [
  ['shield', 'Lacrados com 1 ano de garantia pela Apple'],
  ['box', 'Seminovos das linhas iPhone 11 ao 16'],
  ['tool', 'Assistência técnica: tela, vidro, carcaça e bateria'],
  ['chat', 'Atendimento rápido e direto pelo WhatsApp'],
];

export default function Presentation() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = () => { setPlaying(true); const p = video.current.play(); if (p && p.catch) p.catch(() => {}); };
  const end = () => { setPlaying(false); video.current.currentTime = 0; };

  return (
    <section className="sec sec-pres" id="apresentacao" aria-labelledby="h-pres">
      <div className="wrap">
      <div className="pres-grid">
        <Reveal className="pres-video">
          <div className={cx('video-card', playing && 'is-playing')}>
            <video ref={video} playsInline controls={playing} preload={playing ? 'auto' : 'none'} poster="/assets/video/apresentacao-poster.jpg" onEnded={end}><source src="/assets/video/apresentacao-mstech.mp4" type="video/mp4" /></video>
            <button className="play" aria-label="Assistir apresentação da MS TECH" onClick={start}><span><Icon name="play" /></span><em>Assistir apresentação</em></button>
          </div>
        </Reveal>
        <div className="pres-copy">
          <Reveal as="h2" d="06" id="h-pres">Uma loja de Fortaleza que mostra tudo antes de você fechar.</Reveal>
          <Reveal as="p" className="pres-lead" d="12">A MS TECH é especializada em iPhones novos e seminovos. Você vê modelo, cor, memória e origem de cada aparelho e conversa direto com a equipe pelo WhatsApp.</Reveal>
          <Reveal as="ul" className="ticks" d="18">{TICKS.map(([ic, t]) => <li key={t}><Icon name={ic} />{t}</li>)}</Reveal>
        </div>
      </div>
      </div>
    </section>
  );
}
