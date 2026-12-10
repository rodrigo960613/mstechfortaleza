import { useEffect, useState } from 'react';
import { Icon } from './Icon.jsx';
import { WaLink } from './Links.jsx';
import { useScrolledPast } from '../hooks/usePageEffects.js';
import { cx } from '../lib/format.js';

const LINKS = [
  ['#inicio', 'Início'],
  ['#apresentacao', 'A loja'], ['#catalogo', 'Catálogo'], ['#assistencia', 'Assistência'],
  ['#clientes', 'Clientes'], ['#duvidas', 'Dúvidas'], ['#localizacao', 'Localização'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const solid = useScrolledPast(24);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={cx('site-header', solid && 'is-solid', open && 'menu-open')} id="topo">
      <div className="wrap bar">
        <a className="brand" href="#inicio" aria-label="MS TECH, início">
          <img src="/assets/logo-256.png" width="44" height="44" alt="" decoding="async" />
          <span className="brand-name">MS TECH</span>
        </a>
        <nav className={cx('nav', open && 'is-open')} id="nav" aria-label="Principal">
          {LINKS.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <WaLink className="btn btn-sol btn-sm nav-cta" onClick={() => setOpen(false)}><Icon name="wa" />WhatsApp</WaLink>
        </nav>
        <button className="burger" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="nav" onClick={() => setOpen((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
