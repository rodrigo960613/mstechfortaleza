import { waLink, WA_DEFAULT } from '../lib/format.js';

/** Link externo seguro: abre em nova aba sem dar acesso à página de origem. */
export function ExtLink({ children, ...props }) {
  return <a target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}

/** Link do WhatsApp com mensagem pronta. */
export function WaLink({ text = WA_DEFAULT, children, ...props }) {
  return <ExtLink href={waLink(text)} {...props}>{children}</ExtLink>;
}
