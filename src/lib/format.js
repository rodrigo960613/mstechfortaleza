import catalog from '../data/catalog.js';

export const WA_DEFAULT = 'Olá, MS TECH! Vim pelo site e gostaria de atendimento.';

export const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });

/** Minúsculas sem acento, para a busca da tabela de assistência. */
export const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const uniq = (arr) => arr.filter((v, i) => arr.indexOf(v) === i);

/** Link do WhatsApp com a mensagem já pronta. O texto é sempre codificado. */
export const waLink = (text) => `https://wa.me/${catalog.whatsapp}?text=${encodeURIComponent(text)}`;

export const cx = (...parts) => parts.filter(Boolean).join(' ') || undefined;
