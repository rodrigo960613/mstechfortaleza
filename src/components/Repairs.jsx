import { useState } from 'react';
import catalog from '../data/catalog.js';
import { Icon } from './Icon.jsx';
import { ExtLink } from './Links.jsx';
import { Reveal } from '../hooks/useReveal.jsx';
import { brl, norm, waLink } from '../lib/format.js';

const { repairs } = catalog;

function quote(service, model, opt, price) {
  return waLink(
    `Olá, MS TECH! Quero um orçamento:\nServiço: ${service}${opt ? ` (${opt})` : ''}\nModelo: ${model}\nValor da tabela: ${brl.format(price).replace(',00', '')}`
  );
}

export default function Repairs() {
  const [tab, setTab] = useState('tela');
  const [q, setQ] = useState('');
  const d = repairs[tab];
  const term = norm(q.trim());
  const rows = d.rows.filter((r) => !term || norm(r[0]).includes(term));
  const service = d.label.split(' / ')[0];

  return (
    <section className="sec sec-rep" id="assistencia" aria-labelledby="h-rep">
      <div className="wrap">
        <Reveal as="header" className="sec-head">
          <h2 id="h-rep">Troca de tela, vidro, carcaça e bateria.</h2>
          <p className="sub">Peças de alta qualidade, troca limpa e precisa, garantia e confiança. Toque no valor para pedir seu orçamento.</p>
        </Reveal>

        <Reveal className="rep-bar">
          <div className="tabs tabs-sm" role="tablist" aria-label="Tipo de serviço">
            {Object.keys(repairs).map((k) => <button key={k} className="tab" role="tab" aria-selected={k === tab} onClick={() => setTab(k)}>{repairs[k].label}</button>)}
          </div>
          <label className="search" htmlFor="repSearch"><Icon name="search" />
            <input id="repSearch" type="search" placeholder="Buscar modelo (ex.: 13 Pro)" autoComplete="off" maxLength={40} value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </Reveal>

        {d.flat && (
          <Reveal className="flat">
            {d.flat.map((f) => <ExtLink key={f[0]} href={quote('Troca de tela', f[0], '', f[1])}><span>{f[0]}</span><b>R$ {f[1]}</b></ExtLink>)}
          </Reveal>
        )}

        <Reveal className="table-wrap">
          <table className="rep-table">
            <thead><tr><th scope="col">Modelo</th>{d.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={d.cols.length + 1} className="rep-empty">Nenhum modelo encontrado. Chame no WhatsApp que a gente confirma para você.</td></tr>}
              {rows.map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  {d.cols.map((c, i) => {
                    const val = r[i + 1];
                    if (val == null) return <td key={c} className="na" aria-label="Indisponível">—</td>;
                    const opt = d.cols.length > 1 ? c : '';
                    return (
                      <td key={c}>
                        <ExtLink href={quote(tab === 'vidro' ? c : d.label, r[0], tab === 'tela' ? c : '', val)} aria-label={`${r[0]}, ${opt || service}: R$ ${val}. Pedir orçamento`}>R$ {val.toLocaleString('pt-BR')}</ExtLink>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {tab === 'tela' && (
          <Reveal as="aside" className="options-info">
            <h3>Entenda as opções de tela</h3>
            <dl>
              <div><dt>LCD</dt><dd>Opção mais econômica.</dd></div>
              <div><dt>OLED</dt><dd>Cores vivas e preto profundo.</dd></div>
              <div><dt>OLED Soft</dt><dd>Cores vivas, painel flexível e qualidade próxima à original.</dd></div>
            </dl>
            <p>Brilho, cores e desempenho variam conforme a peça.</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
