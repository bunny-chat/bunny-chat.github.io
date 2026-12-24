// Guarda só os arquivos do app, nunca as conversas. Sempre tenta a versão nova primeiro.
const C='app-v61',F=['./','index.html','app.js','cenas.js','visual.css','supabase.js','manifest.webmanifest','toy-192.png','coelha-cromo.jpg','coelhinha-hd.webp','coelhinha-hd-parada.webp','vidro-noite.jpg','vidro-dia.jpg','cromo-noite.jpg','cromo-dia.jpg'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/sw\.js$/.test(u.pathname)||/\.apk$|\/\.well-known\//.test(u.pathname))return;
  if(/(coelhinha-hd(-parada)?|\/pet-\w+|\/jogo-\w+)\.webp$/.test(u.pathname))return e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(e.request,k))}return n})));
  e.respondWith(fetch(e.request.mode==='navigate'?e.request.url:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

// a lista de palavras que a pessoa nao quer ver fica no aparelho; a notificacao tambem respeita
const nrm=t=>' '+String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[@43105$7]/g,c=>({'@':'a',4:'a',3:'e',1:'i',0:'o',5:'s',$:'s',7:'t'})[c]).replace(/[^a-z0-9]+/g,' ').trim()+' ';
async function cobre(t){try{const r=await (await caches.open('protecao-v1')).match('lista'),l=r?await r.json():[];if(!l.length)return false;const a=nrm(t)+'|'+nrm(String(t).replace(/!/g,'i')),x=[a,a.replace(/(?: [a-z0-9](?= )){2,}/g,s=>' '+s.replace(/ /g,'')),a.replace(/([a-z0-9])\1{2,}/g,'$1'),a.replace(/([a-z0-9])\1{2,}/g,'$1$1')].join('|');return l.some(p=>x.includes(nrm(p)))}catch{return false}}
addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
  e.waitUntil((async()=>{
    const abertas=await clients.matchAll({type:'window',includeUncontrolled:true}),vendo=abertas.some(c=>c.visibilityState==='visible');
    const apple=/iPhone|iPad|Macintosh.*Safari\/(?!.*Chrom)/.test(navigator.userAgent);
    if(vendo&&!apple)return; // com o app na tela, ele mesmo avisa
    if(d.tipo==='t'&&await cobre(d.corpo))d.corpo='Mensagem coberta. Abra o app para ver';
    const tag='c-'+(d.conversa||'');let icon='toy-192.png';
    if(/^[0-9a-f-]{36}$/.test(d.conversa||''))try{const x=await (await caches.open('rostos-v1')).match('rosto/'+d.conversa);if(x){let b='';new Uint8Array(await x.arrayBuffer()).forEach(c=>b+=String.fromCharCode(c));icon='data:image/png;base64,'+btoa(b)}}catch{}
    await registration.showNotification(String(d.titulo||'/bunny'),{body:String(d.corpo||'Você tem uma mensagem nova'),icon,badge:'selo.png',tag,renotify:!vendo,silent:vendo,vibrate:vendo?undefined:d.tipo==='n'?[80,40,80,40,80,40,200]:[120,60,120],data:{conversa:String(d.conversa||'')}});
    if(vendo)(await registration.getNotifications({tag})).forEach(n=>n.close());
  })())});
addEventListener('notificationclick',e=>{e.notification.close();const x=e.notification.data||{};
  if(e.action==='offline')return e.waitUntil(fetch(x.u,{method:'POST',headers:{'Content-Type':'application/json',apikey:x.k},body:JSON.stringify({p_aparelho:x.apar})}).catch(()=>{}));
  const c=e.notification.data?.conversa||'';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l[0]){l[0].postMessage({abrir:c});return l[0].focus()}return clients.openWindow('./'+(c?'#c-'+encodeURIComponent(c):''))}))});
