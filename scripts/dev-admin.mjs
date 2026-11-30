// Adaptador HTTP para probar el panel desde la computadora de desarrollo.
import http from 'node:http';
import { readFile, stat, mkdir, writeFile, rm } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { handle } from '../backend/worker.mjs';

const root = process.cwd();
try {
  process.loadEnvFile(path.join(root, '.env.bongara.local'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
// Almacenamiento local que imita R2 SOLO en desarrollo: en la computadora no existe el
// bucket de Cloudflare, así que "Subir foto" guarda los archivos en .media-local/.
// En producción el worker usa el binding MEDIA real y esto no se ejecuta.
const mediaRoot = path.resolve(root, '.media-local');
const localBucket = {
  async put(key, bytes, opts = {}) {
    const file = path.join(mediaRoot, key);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, Buffer.from(bytes));
    await writeFile(file + '.meta.json', JSON.stringify({ contentType: opts.httpMetadata?.contentType || 'application/octet-stream' }));
  },
  async get(key, opts = {}) {
    const file = path.join(mediaRoot, key);
    if (!file.startsWith(mediaRoot + path.sep)) return null;
    let info, meta = {};
    try { info = await stat(file); } catch { return null; }
    try { meta = JSON.parse(await readFile(file + '.meta.json', 'utf8')); } catch {}
    const size = info.size;
    const header = opts.range?.get?.('range') || '';
    const m = /^bytes=(\d*)-(\d*)$/.exec(header);
    let range;
    if (m && (m[1] || m[2])) {
      const offset = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
      const end = m[1] && m[2] ? Math.min(size - 1, Number(m[2])) : size - 1;
      range = { offset, length: end - offset + 1 };
    }
    const stream = createReadStream(file, range ? { start: range.offset, end: range.offset + range.length - 1 } : {});
    return {
      size, range, httpEtag: `"${size}-${info.mtimeMs}"`,
      body: Readable.toWeb(stream),
      writeHttpMetadata(h) { h.set('content-type', meta.contentType || 'application/octet-stream'); },
    };
  },
  async delete(key) { const file = path.join(mediaRoot, key); await rm(file, { force: true }); await rm(file + '.meta.json', { force: true }); },
};
const env = { ...process.env };
if (!env.MEDIA && process.env.R2_LOCAL !== '0') {
  env.MEDIA = localBucket;
  // nombre propio para no confundir estos archivos con los del bucket real
  env.R2_BUCKET_NAME = 'trekbon-local';
}
const portFlag = process.argv.indexOf('--port');
const port = Number(portFlag >= 0 ? process.argv[portFlag + 1] : process.env.PORT || 8787);
const publicRoot = path.resolve(root, 'public');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' };

async function sendApiResponse(response, result) {
  const headers = Object.fromEntries(result.headers);
  // Node recibe un arreglo: cada cookie conserva su propia cabecera Set-Cookie.
  delete headers['set-cookie'];
  const cookies = result.headers.getSetCookie();
  if (cookies.length) headers['set-cookie'] = cookies;
  response.writeHead(result.status, headers);
  if (result.body) await pipeline(Readable.fromWeb(result.body), response);
  else response.end();
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://' + request.headers.host);
    if (url.pathname.startsWith('/api/bongara/')) {
      const init = { method: request.method, headers: request.headers };
      if (!['GET', 'HEAD'].includes(request.method)) {
        init.body = Readable.toWeb(request);
        init.duplex = 'half';
      }
      const result = await handle(new Request(url, init), env);
      await sendApiResponse(response, result);
      return;
    }

    let file = path.resolve(publicRoot, '.' + decodeURIComponent(url.pathname));
    if (file !== publicRoot && !file.startsWith(publicRoot + path.sep)) {
      response.writeHead(403).end();
      return;
    }
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    const contents = await readFile(file);
    response.writeHead(200, {
      'content-type': mime[path.extname(file)] || 'application/octet-stream',
      'cache-control': 'no-store'
    });
    response.end(contents);
  } catch (error) {
    if (response.destroyed) return;
    if (response.headersSent) {
      response.destroy();
      return;
    }
    const missing = ['ENOENT', 'ENOTDIR'].includes(error.code);
    response.writeHead(missing ? 404 : 500, { 'content-type': 'text/plain; charset=utf-8' });
    response.end(missing ? 'No encontrado' : 'Error al atender la solicitud local.');
  }
});
server.listen(port, '127.0.0.1', () => console.log(
  'Panel: http://127.0.0.1:' + port + '/admin/index.html · Solo desarrollo local'
));
