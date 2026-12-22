
/* ---------- files: export / import ---------- */
async function saveFile(name,text,type){const f=new File([text],name,{type});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
$('#exp').onclick=()=>{if(demo)return toast('Aún no hay datos tuyos que respaldar');saveFile(`progreso-respaldo-${today()}.json`,JSON.stringify({app:'progreso-hipertrofia',v:1,exported:new Date().toString(),people:S.people,sessions:S.sessions,cardio:S.cardio||[]}),'application/json')};
$('#imp').onclick=()=>$('#impf').click();
function parseCSV(t){const rows=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];
 if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
 else if(ch=='"')q=true;else if(ch==','){r.push(c);c=''}else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;r.push(c);rows.push(r);r=[];c=''}else c+=ch}
 if(c||r.length){r.push(c);rows.push(r)}return rows.filter(x=>x.length>1)}
function fromCSV(t){const rows=parseCSV(t.replace(/^﻿/,'')),h=rows.shift().map(x=>x.trim()),ix=k=>h.indexOf(k);if(ix('persona')<0||ix('ejercicio')<0)throw new Error('csv');
 const byName={};PLAN.forEach(d=>d.ex.forEach(e=>byName[e[1]]=e[0]));
 const people=[],sessions={};
 const pid=n=>{let p=S.people.concat(people).find(x=>x.name===n);if(!p){p={id:uid(),name:n.slice(0,30),color:COLS[(S.people.length+people.length)%COLS.length],created:Date.now()};people.push(p)}return p.id};
 rows.forEach(r=>{const g=k=>(r[ix(k)]||'').trim();const name=g('persona'),date=g('fecha'),day=PLAN.find(d=>d.name===g('dia'));if(!name||!/^\d{4}-\d\d-\d\d$/.test(date)||!day)return;
  const p=pid(name),k=p+'|'+date+'|'+day.id;
  const s=sessions[k]||(sessions[k]={id:uid(),person:p,date,day:day.id,bw:num(g('peso_corporal')),energy:+g('energia')||0,sleep:+g('sueno')||0,rec:+g('recuperacion')||0,notes:g('notas'),sets:{},ts:Date.now()});
  const ex=byName[g('ejercicio')];if(ex&&num(g('kg'))!=null&&num(g('reps'))!=null)(s.sets[ex]=s.sets[ex]||[]).push({w:num(g('kg')),r:num(g('reps')),rir:num(g('rir'))})});
 return{people,sessions:Object.values(sessions),cardio:[]}}
$('#impf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d;
 try{const t=await f.text();if(/^\s*\{/.test(t)){const j=JSON.parse(t);if(!Array.isArray(j.people)||!Array.isArray(j.sessions))throw 0;d={people:j.people,sessions:j.sessions,cardio:Array.isArray(j.cardio)?j.cardio:[]}}else d=fromCSV(t)}catch(er){return toast('Ese archivo no es un respaldo válido')}
 if(!d.sessions.length&&!d.people.length&&!d.cardio.length)return toast('El archivo no tiene datos');
 if(!await confirmD(`¿Importar ${d.sessions.length} sesiones${d.cardio.length?', '+d.cardio.length+' registros de cardio':''}${d.people.length?' y '+d.people.length+' personas':''}?`))return;
 const P=new Map(S.people.map(p=>[p.id,p]));
 d.people.forEach(p=>{if(p&&p.id&&p.name)P.set(String(p.id),{id:String(p.id),name:String(p.name).slice(0,30),color:/^#[0-9a-f]{6}$/i.test(p.color)?p.color:COLS[0],run:!!p.run,swim:!!p.swim,created:p.created||Date.now()})});
 const Ss=new Map(S.sessions.map(s=>[s.id,s]));
 d.sessions.forEach(s=>{if(s&&s.id&&P.has(String(s.person))&&/^\d{4}-\d\d-\d\d$/.test(s.date)&&PLAN[s.day-1])Ss.set(String(s.id),{...s,id:String(s.id),person:String(s.person)})});
 const Cc=new Map((S.cardio||[]).map(c=>[c.id,c]));d.cardio.forEach(c=>{if(c&&c.id&&P.has(String(c.person))&&/^\d{4}-\d\d-\d\d$/.test(c.date)&&['run','swim','rec'].includes(c.type))Cc.set(String(c.id),{id:String(c.id),person:String(c.person),date:c.date,type:c.type,kind:c.kind==null?null:String(c.kind).slice(0,20),km:num(c.km),m:num(c.m),secs:num(c.secs),ts:c.ts||Date.now()})});
 S={people:[...P.values()],sessions:[...Ss.values()],cardio:[...Cc.values()]};persist();draft=null;render();toast('Datos importados')};

/* ---------- offline + storage ---------- */
$('#stat').textContent='Guardado en este iPhone · funciona sin internet';
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
