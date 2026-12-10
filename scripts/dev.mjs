// Desenvolvimento: reconstrói ao salvar qualquer arquivo em src/ ou public/ e serve em http://localhost:4173
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { build } from './build.mjs';
import { serve } from './serve.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let timer; let running = false; let again = false;
async function rebuild() {
  if (running) { again = true; return; }
  running = true;
  try { await build({ dev: true }); } catch (e) { console.error(e.message); }
  running = false;
  if (again) { again = false; rebuild(); }
}
await rebuild();
await serve('dist');
for (const d of ['src', 'public', 'index.template.html']) {
  watch(path.join(root, d), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(rebuild, 150); });
}
console.log('Observando alterações… (Ctrl+C para sair)');
