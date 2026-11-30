import{existsSync,readFileSync,writeFileSync,mkdirSync,copyFileSync}from'node:fs';
const f='src/SiteConcierge.jsx';if(!existsSync(f)){console.error('Ejecuta desde la raíz de tu proyecto. Consulta la integración manual si usas HTML.');process.exit(1)}
let s=readFileSync(f,'utf8');const pattern=/const admin=\(\)=>dialog\.current\.showModal\(\);|const admin=\(\)=>\{location\.href='\/admin\/';\};|const admin=\(\)=>\{location\.href='\/admin\/index\.html';\};/;
if(!pattern.test(s)){console.error('El botón tiene otra estructura. No se cambió nada. Usa el fragmento del LEEME.');process.exit(1)}
mkdirSync('backups-dashboard-visual',{recursive:true});const backup=p=>{const b='backups-dashboard-visual/'+p.replaceAll('/','_');if(!existsSync(b))copyFileSync(p,b)};backup(f);
s=s.replace(pattern,"const admin=()=>{location.href='/admin/index.html';};").replace(/<dialog ref=\{dialog\} className="admin-dialog">[\s\S]*?<\/dialog>/,'');writeFileSync(f,s);
for(const p of ['vite.config.js','vite.config.mjs','vite.config.ts'])if(existsSync(p)){let c=readFileSync(p,'utf8');if(c.includes('adminApiPlugin')){backup(p);c=c.replace(/import\s*\{\s*adminApiPlugin\s*\}\s*from\s*['"]\.\/server\/vite-admin\.mjs['"];?\s*/g,'').replace(/adminApiPlugin\(\)\s*,?/g,'');writeFileSync(p,c)}}
console.log('Listo: Administrador abre /admin/index.html. Ejecuta pnpm dev. No se requiere servidor de administración.');
