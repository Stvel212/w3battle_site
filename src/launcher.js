import {ApiError, digest, json, readJson, security} from './http.js';
import {getWebUser, readCookie, randomToken} from './web-auth.js';
import {assertMutation, rateLimit} from './web-common.js';
import {activeBans} from './game-bans.js';

const hour=3600000, origin='https://w3battle.net';
const hex=x=>typeof x==='string' && /^[a-f0-9]{64}$/.test(x);
const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
const need=(ok,status,error)=>{if(!ok)throw new ApiError(status,error)};
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
// Edge sends Origin: null on form submissions under no-referrer. Keep the
// origin for our own CSRF check while withholding it on off-site navigation.
const headers={...security,'Referrer-Policy':'same-origin','Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'};
const redirect=location=>new Response(null,{status:303,headers:{...headers,Location:location}});
function page(title,body){
 return new Response(`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} · W3Battle</title><style>*{box-sizing:border-box}body{margin:0;background:#101322;color:#f6f3eb;font:17px/1.5 system-ui}main{max-width:510px;margin:9vh auto;padding:26px;border:1px solid #444967;border-radius:14px;background:#1a2035;overflow-wrap:anywhere}h1{font: bold 28px Georgia}a{color:#ffd27c}small{color:#c6cbe2}button,input{font:inherit;padding:12px;border-radius:6px;border:0;width:100%;margin:6px 0}button{background:#ffcb6e;color:#171923;font-weight:bold;cursor:pointer}form{margin:16px 0}</style>
 <main><a href="/">W3BATTLE</a> · LAUNCHER<h1>${title}</h1>${body}</main></html>`,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self' http://127.0.0.1:*"}});
}
const form=(action,label,fields='')=>`<form method="post" action="${esc(action)}">${fields}<button>${label}</button></form>`;
const hidden=(name,value)=>`<input type="hidden" name="${name}" value="${esc(value)}">`;
const browserHash=req=>digest(readCookie(req,'__Host-w3l_session')||'');
async function browser(req,env,db,url){
 const post=req.method==='POST',path=url.pathname;
 need(post||req.method==='GET',405,'method_not_allowed');
 if(post)assertMutation(req);
 const user=await getWebUser(req,env,db);
 if(!user&&!post)return page('Вход в лаунчер',`<p>Войдите на w3battle.net, чтобы продолжить.</p><a href="/auth/login?return=${encodeURIComponent(url.pathname+url.search)}">Войти через Battle.net</a>`);
 need(user,401,'not_signed_in');
 const now=Date.now(),ctx={db,user,now,game:'survival-chaos'},who=esc(user.bt);
 let data=url.searchParams;
 if(post){
  need(req.headers.get('content-type')?.split(';')[0]==='application/x-www-form-urlencoded' && Number(req.headers.get('content-length')||0)<=2048,400,'invalid_form');
  const text=await req.text();need(text.length<=2048,400,'invalid_form');data=new URLSearchParams(text);
  need(data.get('account')===user.id,409,'account_changed');
  await rateLimit(ctx,'launcher_web',24);
 }
 const account=hidden('account',user.id);
 if(path==='/launcher/link'){
  const port=data.get('port'),state=data.get('state'),challenge=data.get('challenge');
  need(/^[1-9][0-9]{3,4}$/.test(port)&&+port>=1024&&+port<=65535&&hex(state)&&hex(challenge),400,'bad_link');
  if(!post)return page('Подключить лаунчер?',`<p>Вы вошли как <b>${who}</b>.</p><p>Разрешить поиск игры на этом компьютере? Подтверждайте вход, только если сами открыли лаунчер на этом ПК.</p><small>Доступ действует до выхода из этой сессии сайта, максимум 30 дней. Лаунчер получит ваш BattleTag. Управлять сайтом он не сможет.</small>`+form(path,'Войти в лаунчер',account+hidden('port',port)+hidden('state',state)+hidden('challenge',challenge))+'<a href="/launcher">Отмена</a>');
  const code=key();
  await db.batch([db.prepare('DELETE FROM launcher_codes WHERE expires<=?').bind(now),
   db.prepare('INSERT INTO launcher_codes VALUES(?,?,?,?)').bind(await digest(code),challenge,await browserHash(req),now+90000)]);
  // Never redirect to a caller-supplied host. Only the original app knows the verifier.
  return redirect('http://127.0.0.1:'+port+'/finish/'+state+'?code='+code);
 }
 if(path==='/launcher/server'){
  need(user.role==='owner',403,'owner_required');
  if(post){
   const pin=(data.get('pin')||'').trim().toLowerCase();
   need(hex(pin)||data.get('disable')==='1',400,'invalid_pin');
   const changes=[db.prepare('DELETE FROM launcher_server'),db.prepare('DELETE FROM launcher_tickets')];
   if(data.get('disable')!=='1')changes.push(db.prepare('INSERT INTO launcher_server VALUES(1,?,?)').bind(pin,now+6*hour));
   await db.batch(changes);return redirect(path);
  }
  const server=await db.prepare('SELECT * FROM launcher_server WHERE expires>?').bind(now).first();
  return page('Тестовая очередь',`<p>${who} · 89.108.81.101 · без ПТС</p><p>${server?'Включена до '+new Date(server.expires).toISOString()+'<br><small>'+esc(server.pin)+'</small>':'Подбор выключен'}</p><p>После запуска на VPS скопируйте публичный отпечаток из строки SERVER PIN. Смена отпечатка отменит текущий поиск.</p>`+form(path,'Включить на 6 часов',account+'<label>Отпечаток сервера<input required name="pin" pattern="[0-9a-fA-F]{64}" autocomplete="off"></label>')+form(path,'Отключить поиск',account+hidden('disable','1')));
 }
 need(path==='/launcher',404,'not_found');
 if(post){
  await db.batch(['launcher_codes','launcher_sessions'].map(table=>db.prepare('DELETE FROM '+table+' WHERE web_hash IN (SELECT token_hash FROM web_sessions WHERE user_id=?)').bind(user.id)));
  return redirect(path);
 }
 const row=await db.prepare('SELECT count(*) n FROM launcher_sessions l JOIN web_sessions w ON w.token_hash=l.web_hash WHERE w.user_id=? AND min(w.expires_at,l.expires)>?').bind(user.id,now).first();
 return page('Доступ лаунчера',`<p>${who} · активных входов — ${row.n}</p><p>Для подключения откройте W3Battle Launcher на игровом ПК и нажмите «Найти игру». Если вы потеряли доступ к компьютеру, отключите все входы. Текущий матч продолжится.</p>`+form(path,'Отключить все лаунчеры',account)+(user.role==='owner'?'<a href="/launcher/server">Управление очередью</a>':''));
}
async function api(req,db,path){
 need(req.method==='POST',405,'post_required');
 need(!req.headers.has('Origin')||req.headers.get('Origin')===origin,403,'bad_origin');
 const d=await readJson(req,1024),now=Date.now();
 if(path==='exchange'){
  need(hex(d?.code)&&hex(d?.verifier),400,'bad_code');
  const grant=await db.prepare('DELETE FROM launcher_codes WHERE hash=? AND challenge=? AND expires>? RETURNING web_hash')
   .bind(await digest(d.code),await digest(d.verifier),now).first();
  need(grant,401,'expired_code');
  const token=randomToken(),hash=await digest(token);
  const added=await db.prepare('INSERT INTO launcher_sessions SELECT ?,token_hash,?,min(expires_at,?) FROM web_sessions WHERE token_hash=? AND expires_at>? RETURNING expires')
   .bind(hash,now,now+720*hour,grant.web_hash,now).first();
  need(added,401,'expired_session');
  return json({token,expires:added.expires});
 }
 const auth=req.headers.get('Authorization')||'',verify=path==='verify';
 need((verify?/^Bearer [a-f0-9]{64}$/:/^Bearer [A-Za-z0-9_-]{43}$/).test(auth),401,'login_required');
 const hash=await digest(auth.slice(7));
 if(path==='logout'){await db.batch([db.prepare('DELETE FROM launcher_sessions WHERE hash=?').bind(hash)]);return json({ok:true})}
 need(['me','ticket','verify'].includes(path),404,'not_found');
 const who=await db.prepare(`SELECT u.id,u.battletag,min(w.expires_at,l.expires${verify?',t.expires,s.expires':''}) AS expiry
 FROM launcher_sessions l JOIN web_sessions w ON w.token_hash=l.web_hash JOIN web_users u ON u.id=w.user_id
 ${verify?'JOIN launcher_tickets t ON t.session_hash=l.hash JOIN launcher_server s ON s.pin=t.pin WHERE t.hash=? AND t.pin=?':'WHERE l.hash=?'}`)
 .bind(...(verify?[hash,hex(d?.pin)?d.pin:'']:[hash])).first();
 need(who&&who.expiry>now,401,'login_required');
 if(path==='me')return json({tag:who.battletag,expires:who.expiry});
 need(!(await activeBans(db,now,'survival-chaos',[who.battletag])).length,403,'game_ban');
 if(verify)return json({account:await digest('w3battle-search:'+who.id),pin:d.pin,expires:who.expiry});
 await rateLimit({db,user:who,game:'survival-chaos',now},'launcher_search',15);
 const server=await db.prepare('SELECT * FROM launcher_server WHERE expires>?').bind(now).first();
 need(server,503,'queue_offline');
 const ticket=key(),expires=Math.min(who.expiry,server.expires,now+2*hour);
 await db.batch([db.prepare('DELETE FROM launcher_tickets WHERE expires<=?').bind(now),
  db.prepare('INSERT INTO launcher_tickets VALUES(?,?,?,?)').bind(await digest(ticket),hash,server.pin,expires)]);
 return json({ticket,pin:server.pin,tag:who.battletag,expires});
}
export async function launcherRoute(req,env,db,url){
 need(url.origin===origin,404,'not_found');
 if(url.pathname.startsWith('/launcher/api/'))return api(req,db,url.pathname.slice('/launcher/api/'.length));
 return browser(req,env,db,url);
}
