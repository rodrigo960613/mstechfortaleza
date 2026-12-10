import { Icon } from './Icon.jsx';
import { ExtLink, WaLink } from './Links.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <a className="brand" href="#inicio"><img src="/assets/logo-256.png" width="52" height="52" alt="" loading="lazy" decoding="async" /><span className="brand-name">MS TECH</span></a>
          <p>iPhones novos e seminovos. Vendas com garantia e confiança.</p>
        </div>
        <nav className="foot-nav" aria-label="Rodapé">
          <a href="#catalogo">Catálogo</a><a href="#assistencia">Assistência</a><a href="#clientes">Clientes</a><a href="#duvidas">Dúvidas</a><a href="#localizacao">Localização</a>
        </nav>
        <div className="foot-contact">
          <WaLink><Icon name="wa" />(85) 99900-2240</WaLink>
          <ExtLink href="https://www.instagram.com/ms_tech_085/"><Icon name="ig" />@ms_tech_085</ExtLink>
          <span><Icon name="pin" />Fortaleza / CE</span>
        </div>
      </div>
      <div className="wrap foot-legal">
        <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> MS TECH. Todos os direitos reservados.</p>
        <p>Preços e disponibilidade sujeitos a alteração. Apple, iPhone, MacBook, iPad, Apple Watch e AirPods são marcas da Apple Inc. A MS TECH é uma loja independente, sem vínculo com a Apple.</p>
      </div>
    </footer>
  );
}
