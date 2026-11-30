import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const file='src/SiteConcierge.jsx';
if(!existsSync(file)){console.log('HTML: usa <a href="/admin/index.html">Administrador</a>.');process.exit(0)}
let text=readFileSync(file,'utf8');
if(text.includes("location.href='/admin/index.html'")){console.log('El botón ya está conectado.');process.exit(0)}
const old='const admin=()=>dialog.current.showModal();';
if(!text.includes(old)){console.error('No se reconoce el manejador. No se modificó el archivo. Consulta la integración manual del LEEME.');process.exit(1)}
if(!existsSync(file+'.antes-bd.bak'))writeFileSync(file+'.antes-bd.bak',text);
text=text.replace(old,"const admin=()=>{location.href='/admin/index.html';};");writeFileSync(file,text);console.log('Botón conectado al login.');
