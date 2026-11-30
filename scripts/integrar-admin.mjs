import{readFileSync,writeFileSync,existsSync,mkdirSync,copyFileSync}from'node:fs';
const file='src/SiteConcierge.jsx',config=['vite.config.js','vite.config.mjs','vite.config.ts'].find(existsSync);
if(!existsSync(file)||!config||!existsSync('package.json')){console.error('Ejecuta este comando desde la raíz de Trekking-Bongara, donde está package.json.');process.exit(1)}
let s=readFileSync(file,'utf8'),c=readFileSync(config,'utf8');
const marker="const admin=()=>{location.href='/admin/';};";
if(!s.includes(marker)&&!s.includes('const admin=()=>dialog.current.showModal();')){console.error('SiteConcierge tiene una estructura diferente. No se cambió nada. Sigue la integración manual del LEEME.');process.exit(1)}
if(!c.includes('adminApiPlugin')&&(!/defineConfig\(\s*\{/.test(c)||/\bplugins\s*:/.test(c))){console.error('Vite tiene una estructura diferente. No se cambió nada. Añade el plugin siguiendo el LEEME.');process.exit(1)}
const pkg=JSON.parse(readFileSync('package.json','utf8'));
mkdirSync('backups-admin',{recursive:true});for(const p of [file,config,'package.json']){const dest='backups-admin/'+p.replaceAll('/','_');if(!existsSync(dest))copyFileSync(p,dest)}
s=s.replace('const admin=()=>dialog.current.showModal();',marker).replace(/<dialog ref=\{dialog\} className="admin-dialog">[\s\S]*?<\/dialog>/,'');
if(!c.includes('adminApiPlugin'))c="import {adminApiPlugin} from './server/vite-admin.mjs';\n"+c.replace(/defineConfig\(\s*\{/,'defineConfig({plugins:[adminApiPlugin()],');
writeFileSync(file,s);writeFileSync(config,c);
pkg.scripts={...pkg.scripts,'dev:admin':'node server/dev-admin.mjs','admin:setup':'node server/admin-server.mjs --setup'};writeFileSync('package.json',JSON.stringify(pkg,null,2)+'\n');
let ignore=existsSync('.gitignore')?readFileSync('.gitignore','utf8'):'';for(const path of ['data/','backups-admin/','.env'])if(!ignore.split('\n').includes(path))ignore+='\n'+path;writeFileSync('.gitignore',ignore+'\n');
console.log('Administrador conectado. Respaldo en backups-admin/. Ahora ejecuta pnpm admin:setup y pnpm dev:admin.');
