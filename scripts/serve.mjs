import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.txt': 'text/plain', '.xml': 'application/xml' };
createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path.split('/').some(part => part.startsWith('.')) || path.startsWith('/node_modules/')) { response.writeHead(404).end(); return; }
    let file = resolve(root, '.' + path);
    if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith('/')) { response.writeHead(301, { Location: path + '/' }).end(); return; }
      file = resolve(file, 'index.html');
    }
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
    response.end(await readFile(file));
  } catch { response.writeHead(404, { 'Content-Type': 'text/html' }); response.end(await readFile(resolve(root, '404.html'))); }
}).listen(4322, '127.0.0.1', () => console.log('Production site preview: http://127.0.0.1:4322/portfolio/'));
