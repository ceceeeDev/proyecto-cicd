import { mkdir, copyFile, readdir, rm, readFile, writeFile } from 'node:fs/promises';
const out = new URL('../dist/', import.meta.url);
await rm(out, {recursive:true,force:true});
await mkdir(out,{recursive:true});
for (const file of await readdir(new URL('../src/', import.meta.url))) {
  await copyFile(new URL(`../src/${file}`, import.meta.url), new URL(file,out));
  console.log(`Construido: dist/${file}`);
}
const source = new URL('../src/', import.meta.url);
const html = await readFile(new URL('index.html', source), 'utf8');
const css = await readFile(new URL('styles.css', source), 'utf8');
const tasks = (await readFile(new URL('tasks.js', source), 'utf8')).replaceAll('export function ', 'function ');
const app = (await readFile(new URL('app.js', source), 'utf8')).replace(/^import[^\n]*\n/, '');
await writeFile(new URL('index.html', out), html
  .replace('<link rel="stylesheet" href="styles.css">', `<style>${css}</style>`)
  .replace('<script type="module" src="app.js"></script>', `<script type="module">${tasks}\n${app}</script>`));
console.log('Construcción completada correctamente.');
