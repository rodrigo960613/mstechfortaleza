// Servidor estático para testar o build localmente, com os mesmos cabeçalhos de segurança do
// arquivo public/_headers e suporte a Range (necessário para vídeo no Safari/iPhone).
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.txt': 'text/plain; charset=utf-8', '.map': 'application/json' };

async function globalHeaders(base) {
  try {
    const txt = await readFile(path.join(base, '_headers'), 'utf8');
    const block = txt.split(/\n(?=\S)/).find((b) => b.startsWith('/*')) || '';
    return block.split('\n').slice(1).map((l) => l.trim()).filter(Boolean).map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]);
  } catch { return []; }
}

export async function serve(dir = 'dist', port = Number(process.env.PORT) || 4173) {
  const base = path.resolve(root, dir);
  const headers = await globalHeaders(base);
  const server = http.createServer(async (req, res) => {
    try {
      let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let file = path.join(base, rel.endsWith('/') ? rel + 'index.html' : rel);
      if (!file.startsWith(base)) { res.writeHead(403).end(); return; } // bloqueia ../
      let st = await stat(file).catch(() => null);
      if (st?.isDirectory()) { file = path.join(file, 'index.html'); st = await stat(file).catch(() => null); }
      if (!st) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Não encontrado'); return; }
      const h = Object.fromEntries(headers);
      h['Content-Type'] = MIME[path.extname(file)] || 'application/octet-stream';
      h['Accept-Ranges'] = 'bytes';
      h['Cache-Control'] = rel.startsWith('/static/') && /-[A-Z0-9]{8}\./.test(rel) ? 'public, max-age=31536000, immutable' : rel.startsWith('/assets/') ? 'public, max-age=604800' : 'no-cache';
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      if (range) {
        const start = range[1] ? Number(range[1]) : st.size - Number(range[2]);
        const end = range[1] && range[2] ? Number(range[2]) : st.size - 1;
        res.writeHead(206, { ...h, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
        createReadStream(file, { start, end }).pipe(res);
      } else {
        res.writeHead(200, { ...h, 'Content-Length': st.size });
        if (req.method === 'HEAD') res.end(); else createReadStream(file).pipe(res);
      }
    } catch { res.writeHead(500).end('Erro'); }
  });
  await new Promise((r) => server.listen(port, r));
  console.log(`Servindo ${dir}/ em http://localhost:${port}`);
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) serve(process.argv[2] || 'dist');
