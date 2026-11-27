import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const files = {'/':'index.html','/index.html':'index.html','/app.js':'app.js','/tasks.js':'tasks.js','/styles.css':'styles.css'};
const types = {html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8'};
createServer(async (req,res) => {
  const file = files[new URL(req.url,'http://localhost').pathname];
  if (!file) { res.writeHead(404); res.end('No encontrado'); return; }
  try {
    const body = await readFile(new URL(`../dist/${file}`,import.meta.url));
    res.writeHead(200,{'Content-Type':types[file.split('.').pop()]}); res.end(body);
  } catch { res.writeHead(503); res.end('Ejecuta npm run build primero.'); }
}).listen(3000,'127.0.0.1',() => console.log('Aplicaci�n: http://127.0.0.1:3000'));
