// Build de produção: empacota o React, gera CSS/JS com hash no nome (cache eterno),
// pré-renderiza o HTML (rápido + bom para Google) e copia a pasta public/.
import { build as esbuild } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { genColors } from './gen-colors.mjs';

// Endereço público usado nos metadados de compartilhamento (sem barra no final).
// O build troca "https://SEU-DOMINIO" por ele em canonical, og:url, og:image, twitter:image e JSON-LD.
export const SITE_URL = 'https://mstechfortaleza.onrender.com';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...a) => path.join(root, ...a);

export async function build({ dev = false } = {}) {
  const t0 = Date.now();
  await genColors();
  await rm(p('dist'), { recursive: true, force: true });
  await mkdir(p('dist'), { recursive: true });
  await cp(p('public'), p('dist'), { recursive: true });

  const common = {
    absWorkingDir: root, bundle: true, jsx: 'automatic', logLevel: 'warning', legalComments: 'none',
    define: { 'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production') },
  };

  // 1) Cliente
  const client = await esbuild({
    ...common,
    entryPoints: { main: 'src/main.jsx', boot: 'src/boot.js' },
    outdir: 'dist/static', entryNames: dev ? '[name]' : '[name]-[hash]',
    format: 'iife', target: ['es2020', 'chrome90', 'safari15', 'firefox90'],
    minify: !dev, sourcemap: dev, metafile: true, external: ['/assets/fonts/*'],
  });

  // 2) Servidor (só roda aqui, no build, para gerar o HTML)
  await esbuild({
    ...common,
    entryPoints: ['src/entry-server.jsx'], outfile: '.build/server.mjs',
    platform: 'node', format: 'esm', target: 'node20', loader: { '.css': 'empty' },
    banner: { js: "import { createRequire } from 'module'; const require = createRequire(import.meta.url);" },
  });
  const { render } = await import(pathToFileURL(p('.build/server.mjs')).href + `?t=${Date.now()}`);
  const appHtml = render();

  // 3) Monta o index.html
  const out = Object.keys(client.metafile.outputs).map((f) => path.basename(f));
  const js = out.find((f) => /^main.*\.js$/.test(f));
  const boot = out.find((f) => /^boot.*\.js$/.test(f));
  const css = out.find((f) => /^main.*\.css$/.test(f));
  let html = await readFile(p('index.template.html'), 'utf8');
  html = html
    .replace('<!--css-->', `<link rel="stylesheet" href="/static/${css}">`)
    .replace('/static/boot.js', `/static/${boot}`)
    .replace('/static/main.js', `/static/${js}`)
    .replace('<!--app-html-->', appHtml);
  if (SITE_URL) html = html.replaceAll('https://SEU-DOMINIO', SITE_URL.replace(/\/$/, ''));
  await writeFile(p('dist/index.html'), html);

  if (!dev) {
    const sizes = [];
    for (const f of out) { const b = await readFile(p('dist/static', f)); sizes.push(`${f.padEnd(28)} ${(b.length / 1024).toFixed(1).padStart(7)} KB  (gzip ${(gzipSync(b).length / 1024).toFixed(1)} KB)`); }
    const h = await readFile(p('dist/index.html'));
    sizes.push(`${'index.html'.padEnd(28)} ${(h.length / 1024).toFixed(1).padStart(7)} KB  (gzip ${(gzipSync(h).length / 1024).toFixed(1)} KB)`);
    console.log(sizes.join('\n'));
  }
  console.log(`Build ${dev ? 'dev ' : ''}ok em ${Date.now() - t0} ms → dist/`);
  if (!SITE_URL && !dev) console.log('Aviso: SITE_URL vazio em scripts/build.mjs. Preencha para o preview de compartilhamento funcionar.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) build();
