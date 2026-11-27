import { access, cp, mkdir, writeFile } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url);
for (const name of ['index.html','app.js','tasks.js','styles.css']) await access(new URL(name,dist));
const target = new URL('../deploy-preview/', import.meta.url);
await mkdir(target,{recursive:true});
await cp(dist,target,{recursive:true});
await writeFile(new URL('deployment.json',target), JSON.stringify({environment:'pruebas',simulated:true,date:new Date().toISOString()},null,2));
console.log('Despliegue realizado correctamente en ambiente de pruebas');
console.log('Simulación local: archivos copiados en deploy-preview/.');
