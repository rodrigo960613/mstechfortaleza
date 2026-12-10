// Gera src/styles/colors.css com uma classe por cor do catálogo (.c-aabbcc).
// Motivo: a política de segurança (CSP) bloqueia style="..." escrito no HTML; classes são permitidas.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function genColors() {
  const src = await readFile(path.join(root, 'src/data/catalog.js'), 'utf8');
  const hexes = [...new Set([...src.matchAll(/"hex":\s*"#([0-9a-fA-F]{6})"/g)].map((m) => m[1].toLowerCase()))].sort();
  const css = '/* Gerado por scripts/gen-colors.mjs a partir de src/data/catalog.js. Não edite à mão. */\n' +
    hexes.map((h) => `.c-${h}{background:#${h}}`).join('\n') + '\n';
  const file = path.join(root, 'src/styles/colors.css');
  const old = await readFile(file, 'utf8').catch(() => '');
  if (old !== css) await writeFile(file, css); // só grava se mudou (senão o modo dev entra em loop)
  return hexes.length;
}
