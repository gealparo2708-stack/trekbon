import {catalog} from './catalog.mjs';
const BASE='/api/bongara';
const json=(body,status=200,headers={})=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...headers}});
class Problem extends Error{constructor(status,message){super(message);this.status=status}}
const fail=(status,message)=>{throw new Problem(status,message)};
const cookies=r=>Object.fromEntries((r.headers.get('cookie')||'').split(';').map(x=>{const i=x.indexOf('=');return [x.slice(0,i).trim(),x.slice(i+1)]}));
function sessionCookies(response,request,session){
 const secure=new URL(request.url).protocol==='https:'?'; Secure':'';
 for(const [key,value,age] of [['tb_access',session?.access_token,session?.expires_in||3600],['tb_refresh',session?.refresh_token,604800]])response.headers.append('Set-Cookie',`${key}=${value||''}; HttpOnly; SameSite=Strict; Path=${BASE}; Max-Age=${session?age:0}${secure}`);
 return response;
}
function configured(env){if(!env.SUPABASE_URL||!env.SUPABASE_PUBLISHABLE_KEY)fail(503,'Falta configurar Supabase en el servidor. Consulta LEEME-INTEGRACION.md.');let privileged=env.SUPABASE_PUBLISHABLE_KEY.startsWith('sb_secret_');try{privileged ||= JSON.parse(atob(env.SUPABASE_PUBLISHABLE_KEY.split('.')[1])).role==='service_role'}catch{}if(privileged)fail(503,'Usa una clave pública, no una clave secreta.');}
async function upstream(env,path,{token,method='GET',body,headers={}}={}){
 const h={apikey:env.SUPABASE_PUBLISHABLE_KEY,...headers};if(token)h.Authorization=`Bearer ${token}`;if(body!==undefined)h['Content-Type']='application/json';
 const response=await fetch(env.SUPABASE_URL.replace(/\/$/,'')+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(20000)});
 const raw=await response.text();let value;try{value=raw?JSON.parse(raw):null}catch{fail(502,'Supabase devolvió una respuesta inesperada.');}
 if(!response.ok){const codes={'23503':'Hay una relación que falta o un registro vinculado que impide eliminar.','23505':'Ya existe un registro con ese identificador o valor único.','23514':'Faltan requisitos o hay valores fuera de rango. Revisa los datos antes de publicar.','42501':'Tu cuenta no tiene permiso para esta operación.','PGRST205':'La tabla no existe. Ejecuta las migraciones en tu proyecto de desarrollo.'};fail(response.status===401?401:response.status===403?403:400,codes[value?.code]||({invalid_credentials:'Correo o contraseña incorrectos.',email_not_confirmed:'Confirma tu correo antes de iniciar sesión.',user_banned:'Tu cuenta está suspendida. Solicita acceso al responsable.',over_request_rate_limit:'Demasiados intentos. Espera un minuto.'})[value?.error_code]||value?.message||value?.msg||value?.error_description||'No se pudo completar la operación.');}
 return {value,response};
}
async function identity(env,token){
 if(!token)fail(401,'Inicia sesión para continuar.');
 const {value:user}=await upstream(env,'/auth/v1/user',{token});
 const {value:staff}=await upstream(env,'/rest/v1/rpc/es_personal',{token,method:'POST',body:{}});
 if(staff!==true)fail(403,'Tu cuenta no tiene un rol administrativo. Solicita acceso al responsable.');
 const {value:write}=await upstream(env,'/rest/v1/rpc/es_administrador',{token,method:'POST',body:{}});
 return {id:user.id,email:user.email,write:write===true};
}
async function bodyJSON(r){if(!r.headers.get('content-type')?.includes('application/json'))fail(415,'Se requiere JSON.');const text=await r.text();if(text.length>262144)fail(413,'El formulario supera 256 KB.');try{return JSON.parse(text)}catch{fail(400,'JSON inválido.')}}
function originCheck(r){if(!['GET','HEAD','OPTIONS'].includes(r.method)&&r.headers.get('origin')!==new URL(r.url).origin)fail(403,'Origen de la solicitud no permitido.');}
function tableInfo(name){const t=catalog[name];if(!t?.exposed)fail(404,'Módulo no disponible.');return t;}
function keyFilter(table,key){if(!key||typeof key!=='object'||Array.isArray(key)||Object.keys(key).length!==table.pk.length)fail(400,'Clave de registro incompleta.');const p=new URLSearchParams();for(const k of table.pk){if(key[k]===undefined||key[k]===null||!String(key[k]).length)fail(400,'Clave de registro incompleta.');p.set(k,'eq.'+String(key[k]));}return p;}
export function validateValues(table,values,creating){
 if(!values||typeof values!=='object'||Array.isArray(values))fail(400,'Formulario inválido.');
 const output={};
 for(const [key,val] of Object.entries(values)){
  const f=table.fields.find(f=>f.name===key);if(!f||f.locked||(!creating&&table.pk.includes(key)))fail(400,`Campo no editable: ${key}`);
  if(val===null){if(f.required)fail(400,`Completa ${key}.`);output[key]=null;continue;}
  if(f.options&&!f.options.includes(val))fail(400,`Valor no permitido en ${key}.`);
  if(f.type==='boolean'&&typeof val!=='boolean')fail(400,`${key} debe ser verdadero o falso.`);
  if(['integer','bigint','numeric','real','double'].includes(f.type)&&(!Number.isFinite(val)||(['integer','bigint'].includes(f.type)&&!Number.isSafeInteger(val))))fail(400,`Número inválido: ${key}`);
  if(f.type==='uuid'&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val))fail(400,`UUID inválido: ${key}`);
  if(f.geometry){if(typeof val!=='string'||!/^SRID=4326;[A-Z]+\s*\(.+\)$/i.test(val))fail(400,`${key}: utiliza WKT con SRID=4326.`);if(f.geometry.startsWith('Point')){const m=val.match(/^SRID=4326;POINT\s*\(\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*\)$/i);if(!m||Math.abs(Number(m[1]))>180||Math.abs(Number(m[2]))>90)fail(400,'Coordenadas fuera de rango. Usa longitud y luego latitud.');}}
  if(['text','varchar','char','date','timestamptz','time'].includes(f.type)&&typeof val!=='string')fail(400,`${key} debe ser texto.`);
  if(typeof val==='string'&&val.length>64000)fail(400,`${key} es demasiado largo.`);
  output[key]=val;
 }
 if(creating)for(const f of table.fields)if(f.required&&!f.default&&!f.locked&&(output[f.name]===undefined||output[f.name]===''))fail(400,`Completa ${f.name}.`);
 if(!Object.keys(output).length)fail(400,'No hay cambios para guardar.');
 return output;
}
const translations={catarata:'cataratas',ruta:'rutas',punto_interes:'puntos_interes',especie:'especies',servicio:'servicios_ofrecidos',alerta:'alertas',experiencia_ra:'experiencias_ra',documento_bot:'documentos_conocimiento_bot',ecosistema:'ecosistemas'};
async function validateTranslation(env,token,row){const target=translations[row.entidad];const t=target&&catalog[target];const f=t?.fields.find(f=>f.name===row.campo);if(!f||f.type!=='text'||f.locked||t.pk.includes(f.name)||f.options)fail(400,'Entidad o campo no traducible.');const {value}=await upstream(env,`/rest/v1/${target}?id=eq.${encodeURIComponent(row.entidad_id)}&select=id`,{token});if(!value?.length)fail(400,'La entidad a traducir no existe o no es visible.');}
function listParams(table,url){const p=new URLSearchParams({select:table.select||table.fields.map(f=>f.name).join(','),limit:'25'});const offset=Number(url.searchParams.get('offset')||0);if(!Number.isSafeInteger(offset)||offset<0)fail(400,'Página inválida.');p.set('offset',String(offset));p.set('order',table.pk.map(k=>k+'.asc').join(','));const state=url.searchParams.get('estado');if(state&&table.fields.some(f=>f.name==='estado'))p.set('estado','eq.'+state);const q=url.searchParams.get('q');if(q){const f=table.fields.find(f=>['nombre','titulo','nombre_visible','nombre_comun','clave'].includes(f.name));if(f){if(q.length>100)fail(400,'Búsqueda demasiado larga.');p.set(f.name,'ilike.*'+q.replace(/[%*]/g,'')+'*');}}return p;}
async function upload(r,env,token,user){
 if(!env.MEDIA||!env.R2_BUCKET_NAME)fail(503,'Configura el bucket R2 privado en el servidor.');
 const mime=r.headers.get('content-type')?.split(';')[0];const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','video/mp4':'mp4','model/gltf-binary':'glb'}[mime];
 if(!ext)fail(415,'Se admiten JPEG, PNG, WebP, MP4 o GLB.');
 const announced=Number(r.headers.get('content-length'));if(announced>20*1024*1024)fail(413,'Máximo 20 MiB por subida desde este formulario.');
 const chunks=[];let size=0;const reader=r.body?.getReader();if(!reader)fail(400,'Archivo vacío.');
 for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>20*1024*1024){await reader.cancel();fail(413,'Máximo 20 MiB.')}chunks.push(value);}
 if(!size)fail(400,'Archivo vacío.');const bytes=new Uint8Array(size);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.length;}
 const text=new TextDecoder('latin1');const magic=ext==='jpg'?bytes[0]===255&&bytes[1]===216:ext==='png'?bytes[0]===137&&text.decode(bytes.slice(1,4))==='PNG':ext==='webp'?text.decode(bytes.slice(0,4))==='RIFF'&&text.decode(bytes.slice(8,12))==='WEBP':ext==='mp4'?text.decode(bytes.slice(4,8))==='ftyp':text.decode(bytes.slice(0,4))==='glTF';if(!magic)fail(400,'El contenido no corresponde al tipo de archivo.');
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 const key=`originales/${user.id}/${crypto.randomUUID()}.${ext}`;
 await env.MEDIA.put(key,bytes,{httpMetadata:{contentType:mime}});
 try{const {value}=await upstream(env,'/rest/v1/activos_multimedia?select=id,nombre_publico,estado,version',{token,method:'POST',headers:{Prefer:'return=representation'},body:{propietario_id:user.id,proveedor:'r2',contenedor:env.R2_BUCKET_NAME,clave_objeto:key,nombre_publico:'Recurso pendiente de revisar',tipo_mime:mime,tamano_bytes:size,sha256:hash,estado:'borrador',visibilidad:'privado',procesamiento:'pendiente'}});return json(value[0],201)}catch(e){await env.MEDIA.delete(key);throw e;}
}
export async function handle(r,env){
 try{
  const url=new URL(r.url),path=url.pathname.slice(BASE.length);if(!url.pathname.startsWith(BASE+'/'))return json({error:'Ruta no encontrada'},404);
  originCheck(r);configured(env);
  if(path==='/health'&&r.method==='GET')return json({configured:true,storage:Boolean(env.MEDIA)});
  if(path==='/auth/login'&&r.method==='POST'){
   if(env.LOGIN_LIMITER&&!(await env.LOGIN_LIMITER.limit({key:r.headers.get('CF-Connecting-IP')||'local'})).success)fail(429,'Demasiados intentos. Espera un minuto.');
   const b=await bodyJSON(r);if(typeof b.email!=='string'||typeof b.password!=='string')fail(400,'Ingresa correo y contraseña.');
   const {value:s}=await upstream(env,'/auth/v1/token?grant_type=password',{method:'POST',body:{email:b.email,password:b.password}});
   let user;try{user=await identity(env,s.access_token)}catch(e){await upstream(env,'/auth/v1/logout',{token:s.access_token,method:'POST'}).catch(()=>{});throw e;}
   return sessionCookies(json({user}),r,s);
  }
  if(path==='/auth/refresh'&&r.method==='POST'){
   const refresh=cookies(r).tb_refresh;if(!refresh)fail(401,'Tu sesión terminó.');
   try{const {value:s}=await upstream(env,'/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:refresh}});const user=await identity(env,s.access_token);return sessionCookies(json({user}),r,s)}catch{return sessionCookies(json({error:'Tu sesión terminó. Inicia sesión de nuevo.'},401),r,null)}
  }
  if(path==='/auth/logout'&&r.method==='POST'){const token=cookies(r).tb_access;if(token)await upstream(env,'/auth/v1/logout',{token,method:'POST'}).catch(()=>{});return sessionCookies(json({ok:true}),r,null)}
  // Public read API always uses the public key, never a staff session.
  const pub={cataratas:'vw_cataratas_publicadas',rutas:'vw_rutas_publicadas',alertas:'vw_alertas_vigentes',puntos:'vw_puntos_interes_publicados',servicios:'vw_servicios_publicados',multimedia:'activos_multimedia'};
  if(path.startsWith('/public/')&&r.method==='GET'){const view=pub[path.split('/')[2]];if(!view)fail(404,'Catálogo no disponible.');const offset=Number(url.searchParams.get('offset')||0);if(!Number.isSafeInteger(offset)||offset<0)fail(400,'Página inválida.');const {value}=await upstream(env,`/rest/v1/${view}?select=*&limit=25&offset=${offset}&order=id.asc`);return json({rows:value});}
  const token=cookies(r).tb_access,user=await identity(env,token);
  if(path==='/auth/me'&&r.method==='GET')return json({user});
  if(path==='/catalog'&&r.method==='GET')return json({tables:Object.values(catalog).filter(t=>t.exposed),user});
  const mediaPath=path.match(/^\/media\/([0-9a-f-]{36})$/i);
  if(mediaPath&&r.method==='GET'){
   if(!env.MEDIA)fail(503,'R2 no configurado.');
   const {value}=await upstream(env,`/rest/v1/activos_multimedia?id=eq.${mediaPath[1]}&select=proveedor,contenedor,clave_objeto,tipo_mime`,{token});
   const asset=value[0];if(!asset||asset.proveedor!=='r2'||asset.contenedor!==env.R2_BUCKET_NAME)fail(404,'Archivo no disponible en este bucket.');
   const object=await env.MEDIA.get(asset.clave_objeto,{range:r.headers});if(!object)fail(404,'Archivo no encontrado.');
   const h=new Headers({'cache-control':'private, no-store','x-content-type-options':'nosniff','content-disposition':'attachment','accept-ranges':'bytes'});object.writeHttpMetadata(h);h.set('etag',object.httpEtag);
   if(object.range){const start=object.range.offset||0,length=object.range.length||object.size;h.set('content-range',`bytes ${start}-${start+length-1}/${object.size}`);h.set('content-length',String(length));}else h.set('content-length',String(object.size));
   return new Response(object.body,{status:object.range?206:200,headers:h});
  }
  if(path==='/upload'&&r.method==='POST'){if(!user.write)fail(403,'Se requiere administrador.');return await upload(r,env,token,user)}
  const m=path.match(/^\/tables\/([a-z_0-9]+)$/);if(!m)fail(404,'Ruta no disponible.');const table=tableInfo(m[1]);
  if(r.method==='GET'){const params=listParams(table,url);const {value,response}=await upstream(env,`/rest/v1/${table.name}?${params}`,{token,headers:{Prefer:'count=exact'}});return json({rows:value,total:Number(response.headers.get('content-range')?.split('/')[1])||0});}
  if(!['POST','PATCH','DELETE'].includes(r.method))fail(405,'Método no permitido.');
  if(!user.write||table.readonly)fail(403,'Este módulo es de solo lectura para tu cuenta.');
  const b=await bodyJSON(r),creating=r.method==='POST';const params=creating?new URLSearchParams():keyFilter(table,b.key);
  params.set('select',table.select||table.fields.map(f=>f.name).join(','));
  if(!creating&&table.version){if(!Number.isSafeInteger(b.version)||b.version<1)fail(400,'Falta la versión del registro.');params.set('version',`eq.${b.version}`);}
  if(r.method==='DELETE')fail(405,'Usa Archivado para conservar relaciones y trazabilidad. La eliminación definitiva se administra fuera del panel.');
  const values=validateValues(table,b.values,creating);
  if(table.name==='textos_localizados'){
   let row=values;if(!creating){const {value}=await upstream(env,`/rest/v1/${table.name}?${params}`,{token});if(!value.length)fail(409,'Registro modificado por otra persona. Recarga.');row={...value[0],...values};}await validateTranslation(env,token,row);
  }
  const {value}=await upstream(env,`/rest/v1/${table.name}?${params}`,{token,method:r.method,body:values,headers:{Prefer:'return=representation'}});
  if(!value?.length)fail(409,'No se guardó: el registro cambió, no existe o no tienes acceso. Recarga antes de editar.');
  return json({row:value[0]},creating?201:200);
 }catch(e){return json({error:e instanceof Problem?e.message:'No se pudo contactar con el servicio. Intenta nuevamente.'},e.status||502);}
}
export default {fetch:handle};
