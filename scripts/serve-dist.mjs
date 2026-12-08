// Serve only the generated files, with no SPA fallback (like the production host).
import { createServer } from 'node:http';
import { stat, readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
const root = resolve('dist');
const base = '/solid2-textbook/';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (!path.startsWith(base)) throw new Error();
    let filename = resolve(root, path.slice(base.length));
    if (filename !== root && !filename.startsWith(root + sep)) throw new Error();
    if ((await stat(filename)).isDirectory()) filename = join(filename, 'index.html');
    const data = await readFile(filename);
    res.writeHead(200, { 'Content-Type': types[extname(filename)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
}).listen(4321, '127.0.0.1');
