import { useEffect, useMemo, useRef, useState } from 'react';
import catalog from '../data/catalog.js';
import { Icon } from './Icon.jsx';
import { ExtLink } from './Links.jsx';
import { Reveal } from '../hooks/useReveal.jsx';
import { brl, uniq, waLink, cx } from '../lib/format.js';

const { categories, products } = catalog;
/** Cada cor do catálogo tem uma classe em styles/colors.css (gerada no build). */
const colorClass = (hex) => `c-${hex.slice(1).toLowerCase()}`;
const condition = (p) => (p.cat === 'seminovos' ? 'Seminovo' : 'Lacrado');
/** Matiz/saturação do hex -> cores do palco (aplicadas via CSSOM, permitido pela CSP). */
function fieldColors(hex) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  }
  const gray = s < 0.12;
  const sat = Math.round((gray ? 0.04 : Math.min(0.78, s * 0.9 + 0.05)) * 100);
  return [`hsl(${Math.round(h)} ${sat}% ${gray ? 88 : 80}%)`, `hsl(${Math.round(h)} ${sat}% ${gray ? 78 : 70}%)`];
}

/** Setas ← → trocam de aba (padrão ARIA de tablist). */
function onTabsKey(e) {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const tabs = Array.from(e.currentTarget.querySelectorAll('[role="tab"]'));
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
  next.focus(); next.click();
}

export default function Catalog() {
  const [cat, setCat] = useState('lacrados');
  const [pid, setPid] = useState(null);
  const [sel, setSel] = useState({}); // id do produto -> índice da variante escolhida

  const list = useMemo(() => products.filter((p) => p.cat === cat), [cat]);
  const p = list.find((x) => x.id === pid) || list[0];
  const v = p.variants[sel[p.id] || 0];
  const category = categories.find((c) => c.id === cat);
  const sizes = uniq(p.variants.map((x) => x.size));
  const colors = uniq(p.variants.map((x) => x.color));

  const pick = (idx) => idx >= 0 && setSel((s) => ({ ...s, [p.id]: idx }));
  const pickColor = (c) => {
    let i = p.variants.findIndex((x) => x.color === c && x.size === v.size);
    if (i < 0) i = p.variants.findIndex((x) => x.color === c); // combinação não existe: troca a memória junto
    pick(i);
  };
  const pickSize = (s) => {
    let i = p.variants.findIndex((x) => x.size === s && x.color === v.color);
    if (i < 0) i = p.variants.findIndex((x) => x.size === s);
    pick(i);
  };
  const changeCat = (id) => { setCat(id); setPid(null); };

  const meta = [v.origin && `Origem: ${v.origin}`, condition(p) + (v.cpo ? ' · CPO' : '')].filter(Boolean).join(' · ');
  const message =
    `Olá, MS TECH! Quero esse modelo:\n${p.name} ${v.size} • Cor: ${v.color}\n` +
    `${condition(p)}${v.cpo ? ' (CPO)' : ''}${v.origin ? ` • Origem: ${v.origin}` : ''}\n` +
    `Valor: ${brl.format(v.price)}\nEle está disponível?`;

  const secRef = useRef(null);
  useEffect(() => {
    const [a, b] = fieldColors(v.hex);
    secRef.current.style.setProperty('--field', a);
    secRef.current.style.setProperty('--field-deep', b);
  }, [v.hex]);

  return (
    <section className="sec sec-cat" id="catalogo" aria-labelledby="h-cat" ref={secRef}>
      <div className="wrap">
        <Reveal as="header" className="sec-head sec-head-split">
          <h2 id="h-cat">Escolha o modelo, a memória e a cor.</h2>
          <p className="sub">O fundo muda de cor junto com o aparelho. O valor aparece junto das opções e a mensagem já vai pronta para o WhatsApp.</p>
        </Reveal>

        <Reveal className="tabs" role="tablist" aria-label="Categorias do catálogo" onKeyDown={onTabsKey}>
          {categories.map((c) => (
            <button key={c.id} className="tab" role="tab" id={`tab-${c.id}`} aria-selected={c.id === cat} aria-controls="catGrid" onClick={() => changeCat(c.id)}>{c.label}</button>
          ))}
        </Reveal>

        <p className="cat-note" aria-live="polite">{category.note}</p>

        <div className="cfg" id="catGrid" role="tabpanel" aria-labelledby={`tab-${cat}`} aria-live="polite">
          <figure className={cx('stage', !v.photo && 'no-photo')}>
            <figcaption className="stage-name" aria-hidden="true">{p.name}</figcaption>
            {v.photo && <img key={v.photo} className="stage-img" src={`/${v.photo}`} alt={`${p.name} ${v.color}`} decoding="async" />}
            <div className="badges">{v.cpo && <span className="badge badge-cpo">CPO</span>}<span className="badge">{condition(p)}</span></div>
          </figure>
          <div className="panel">
            <section className="cfg-step">
              <h3 className="cfg-h">Modelo<b>{p.name}</b></h3>
              <div className="models" role="radiogroup" aria-label="Modelo">
                {list.map((x) => <button key={x.id} className="model" role="radio" aria-checked={x.id === p.id} onClick={() => setPid(x.id)}>{x.name}</button>)}
              </div>
            </section>
            <section className="cfg-step">
              <h3 className="cfg-h">{p.sizeLabel}<b>{v.size}</b></h3>
              <div className="chips" role="radiogroup" aria-label={p.sizeLabel}>
                {sizes.map((s) => (
                  <button key={s} className={cx('chip', !p.variants.some((x) => x.size === s && x.color === v.color) && 'is-off')} role="radio" aria-checked={s === v.size} onClick={() => pickSize(s)}>{s}</button>
                ))}
              </div>
            </section>
            <section className="cfg-step">
              <h3 className="cfg-h">Cor<b>{v.color}</b></h3>
              <div className="colors" role="radiogroup" aria-label="Cor">
                {colors.map((c) => {
                  const hex = p.variants.find((x) => x.color === c).hex;
                  const off = !p.variants.some((x) => x.color === c && x.size === v.size);
                  return (
                    <button key={c} className={cx('colorbtn', off && 'is-off')} role="radio" aria-checked={c === v.color} onClick={() => pickColor(c)}>
                      <span className={`dot ${colorClass(hex)}`} />{c}
                    </button>
                  );
                })}
              </div>
            </section>
            <div className="buy">
              <div className="price">{brl.format(v.price)}</div>
              <p className="meta">{`${p.name} · ${v.size} · ${v.color}`}<br />{meta}</p>
              <ExtLink className="btn btn-sol btn-lg" href={waLink(message)}><Icon name="wa" />Quero esse modelo</ExtLink>
              <p className="sum-fine">Você confirma a disponibilidade direto com a equipe no WhatsApp.</p>
            </div>
          </div>
        </div>
        <p className="fine">Preços sujeitos a alteração. A disponibilidade de cor e memória é confirmada no atendimento. CPO indica aparelho certificado.</p>
      </div>
    </section>
  );
}
