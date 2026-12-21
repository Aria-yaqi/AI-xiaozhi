#!/bin/zsh
cd "${0:A:h}" || exit 1
exec '/Applications/ChatGPT.app/Contents/Resources/node' --input-type=module <<'JS'
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
const root = process.cwd();
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + path.sep)) throw Error();
    const data = await fs.readFile(file);
    res.writeHead(200, {'X-Xiaozhi-Preview':'home','Cache-Control':'no-cache','Content-Type': types[path.extname(file)] || 'application/octet-stream'});
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
});
const home = process.env.XIAOZHI_PREVIEW_HOME === '1';
let port = home ? 43861 : 0;
function openPreview(url) {
  console.log(url);
  execFile('/usr/bin/open', ['-a', 'Safari', url], error => {
    if (error) console.error(error.message);
  });
}
server.on('error', async err => {
  if (!home || err.code !== 'EADDRINUSE') throw err;
  const origin = 'http://127.0.0.1:' + port;
  const page = await fetch(origin + '/requirements/product-goals/prototype.html', {signal: AbortSignal.timeout(2000)}).catch(() => null);
  if (page?.ok && page.headers.get('x-xiaozhi-preview') === 'home' &&
      await page.text() === await fs.readFile(path.join(root, 'requirements/product-goals/prototype.html'), 'utf8')) {
    openPreview(origin + '/index.html');
    return;
  }
  port = port < 43870 ? port + 1 : 0;
  server.listen(port, '127.0.0.1');
});
server.once('listening', () => {
  const url = 'http://127.0.0.1:' + server.address().port + (home ? '/index.html' : '/requirements/product-goals/prototype.html?sidebar=expanded');
  openPreview(url);
});
server.listen(port, '127.0.0.1');
JS
