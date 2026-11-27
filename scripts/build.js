import { mkdir, copyFile, readdir, rm } from 'node:fs/promises';
const out = new URL('../dist/', import.meta.url);
await rm(out, {recursive:true,force:true});
await mkdir(out,{recursive:true});
for (const file of await readdir(new URL('../src/', import.meta.url))) {
  await copyFile(new URL(`../src/${file}`, import.meta.url), new URL(file,out));
  console.log(`Construido: dist/${file}`);
}
console.log('Construcci�n completada correctamente.');
