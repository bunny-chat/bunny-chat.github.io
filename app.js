{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const S=(v,b)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${b}</svg>`;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('bunny.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('bunny.'+k,JSON.stringify(v))}catch{}}};

/* ---------- personalizar a janela (fica guardado neste aparelho) ---------- */
const PAL=["2b0b1b", "ffe9f1", "d3a3b6", "4a2535", "140b10", "22121a", "ff86b0", "f6dfe7", "c493a5", "6e4353", "d9b0bf", "fff3f7", "050304", "4a1a2e", "1b0a12", "8d5a6c", "fbeaf0", "d6b2c0", "fdf1f5", "ffd9e6", "f59bbb", "ffe3ec", "ffc0d5", "ff93b7", "f0709c", "ff9dbe", "7a2f4a", "1c1016", "ffb3cc", "3a1a28", "fae6ed", "dcb4c3", "f0d3de", "fff7fa", "ffc4d7", "e0799c", "ffd9e5", "ff7fa966", "3b1826", "7a4256", "54243a", "34141f", "8d4a63", "2f1520", "241018", "f58fb1", "1a0d13", "eec9d6", "8a4c62", "1d0810", "d9809f", "ffeef4", "ffd5e3", "ff9dc0", "ff7fa9"];
const SUP=new Set(['050304','140b10','1a0d13','1b0a12','1c1016','22121a','241018','2f1520','34141f','3b1826','4a1a2e','4a2535','54243a']),TXT={ffe9f1:.1,d3a3b6:.34,ff86b0:.4,ffb3cc:.5,'8d4a63':.6};
const TCOL=['#ffe9f1','#ff8fb8','#d7b4ff','#9ccaff','#a3eba9','#ffb78c','#ff9292','#f3e38c'],KORC={rosa:'#ff6fa8',vermelho:'#ff5a5a',laranja:'#ff9f45',amarelo:'#ffe14d',lima:'#b6ff3d',verde:'#4fd67a',azul:'#6db2ff',marinho:'#2340c8',roxo:'#b98aff',branco:'#ffffff',prata:'#b4bac6',preto:'#000000'};
const hsl=h=>{const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),a=Math.max(r,g,b),z=Math.min(r,g,b),d=a-z,l=(a+z)/2;return [d?((a===r?(g-b)/d:a===g?2+(b-r)/d:4+(r-g)/d)*60+360)%360:0,d?d/(1-Math.abs(2*l-1)):0,l]};
const JB={cor:'#ff86b0',modo:'escuro',fonte:'Inter Tight',tam:15,fundo:'vidro'};if(store.get('visual',0)<2){store.set('janelaAntiga',store.get('janela',null));store.set('janela',JB);store.set('compacta',false);store.set('visual',2)}if(store.get('visual',0)<3){const j=store.get('janela',null);if(j&&j.fundo==='brilho'&&['#ff86b0','#e0457c'].includes(j.cor))store.set('janela',{...j,fundo:'vidro'});store.set('visual',3)}let J={...JB,...store.get('janela',{})};
const TEMAS={'/bunny':['#ff86b0','escuro','Inter Tight','vidro'],'/bunny claro':['#e0457c','claro','Inter Tight','vidro'],'Clássico azul':['#4aa3f0','claro','Inter Tight','liso'],'Meia-noite':['#7fa2ff','escuro','Inter Tight','estrelas'],'Hacker':['#4dff7a','escuro','VT323','liso'],'Algodão-doce':['#ff7ab8','claro','Quicksand','coracoes'],'Lilás':['#b78cff','escuro','Inter Tight','brilho'],'Pôr do sol':['#ff9a4d','escuro','Inter Tight','brilho'],'Prata':['#c3c6ce','escuro','Inter Tight','brilho']};
const FONTES={'Inter Tight':'Moderna','Inter':'Neutra','Sora':'Arredondada','Exo 2':'Exo 2','Comic Neue':'Comic','PT Sans Caption':'Anos 2000','Quicksand':'Redonda','VT323':'Pixel','Michroma':'Futurista','Courier Prime':'Máquina','Caveat':'À mão'};
const FUN={vidro:'Vidro líquido',ceu:'Céu de pontinhos',brilho:'Brilho',liso:'Liso',estrelas:'Estrelas',coracoes:'Corações',xadrez:'Xadrez'};
let cpOk=false;function vestir(){const R=document.documentElement,V=(k,v)=>R.style.setProperty(k,v),ok=/^#[0-9a-f]{6}$/i.test(J.cor)?J.cor:JB.cor,[H,Sa]=hsl(ok.slice(1)),dh=H-339.200,claro=J.modo==='claro';
  for(const h of PAL){let [x,q,l]=hsl(h.slice(0,6));q*=Sa;if(claro){if(SUP.has(h))l=h==='4a2535'?.8:1-l*.55;else if(TXT[h]!==undefined)l=TXT[h]}V('--p-'+h,`hsl(${((x+dh)%360+360)%360} ${(q*100).toFixed(1)}% ${(l*100).toFixed(1)}%${h.length===8?' / .4':''})`)}
  const lado=(h,sobe)=>{const [x,q,l]=hsl(h.slice(1));return `hsl(${x} ${q*100}% ${(claro?Math.min(l,.38):sobe?Math.max(l,.62):l)*100}%)`};
  TCOL.forEach((h,i)=>V('--t'+i,i?lado(h):'var(--ink)'));Object.entries(KORC).forEach(([k,h])=>{V('--r-'+k,h);V('--k-'+k,lado(h,true))});
  R.dataset.modo=claro?'claro':'escuro';V('color-scheme',claro?'light':'dark');V('--fs',Math.max(14,Math.min(22,+J.tam||16))+'px');
  const f=FONTES[J.fonte]?J.fonte:JB.fonte;V('--fonte',`"${f}"`);if(f!=='Inter Tight'){let k=$('fonteL');if(!k){k=document.createElement('link');k.id='fonteL';k.rel='stylesheet';document.head.append(k)}const u='https://fonts.googleapis.com/css2?family='+f.replace(/ /g,'+')+(f==='VT323'||f==='Michroma'?'':':wght@400;700')+'&display=swap';if(k.href!==u)k.href=u}
  R.dataset.fundo=FUN[J.fundo]?J.fundo:JB.fundo;R.toggleAttribute('data-rosa',['#ff86b0','#e0457c'].includes(ok.toLowerCase()));if(cpOk)drawCp();document.querySelector('meta[name=theme-color]').content=claro?'#fdfbfc':'#0a090b'}
function drawW(){$('wT').innerHTML=Object.entries(TEMAS).map(([n,[c,m]])=>`<button type="button" data-tema="${esc(n)}" aria-pressed="${TEMAS[n].join()===[J.cor,J.modo,J.fonte,J.fundo].join()}"><span class="tm" style="background:linear-gradient(135deg,${m==='claro'?'#fff':'#120a10'} 50%,${c} 50%)"></span>${esc(n)}</button>`).join('');
  $('wC').value=J.cor;$('wL').value=J.modo;$('wF').innerHTML=Object.entries(FONTES).map(([k,n])=>`<option value="${k}" ${k===J.fonte?'selected':''}>${n}</option>`).join('');$('wB').innerHTML=Object.entries(FUN).map(([k,n])=>`<option value="${k}" ${k===J.fundo?'selected':''}>${n}</option>`).join('');$('wS').value=J.tam}
const muda=x=>{J={...J,...x};store.set('janela',J);vestir();drawW()};
vestir();$('wT').onclick=e=>{const b=e.target.closest('[data-tema]');if(b){const [cor,modo,fonte,fundo]=TEMAS[b.dataset.tema];muda({cor,modo,fonte,fundo})}};
$('wC').oninput=e=>{J.cor=e.target.value;vestir()};$('wC').onchange=e=>muda({cor:e.target.value});$('wL').onchange=e=>muda({modo:e.target.value});$('wF').onchange=e=>muda({fonte:e.target.value});$('wB').onchange=e=>muda({fundo:e.target.value});$('wS').oninput=e=>{J.tam=+e.target.value;vestir()};$('wS').onchange=e=>muda({tam:+e.target.value});
$('wR').onclick=()=>muda({...JB});$('wX').onclick=()=>$('jan').close();

/* ---------- drawings ---------- */
const AV=[
 '<rect width="64" height="64" fill="#ff9d4a"/><circle cx="32" cy="34" r="24" fill="#1c1c24"/><circle cx="32" cy="34" r="17" fill="none" stroke="#44444f" stroke-width="2"/><circle cx="32" cy="34" r="8" fill="#f4487a"/><circle cx="32" cy="34" r="2" fill="#fff"/><path d="M57 4 44 26" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
 '<rect width="64" height="64" fill="#8fd6e8"/><path d="M13 12 24 21h16l11-9v27a19 19 0 0 1-38 0Z" fill="#4b3b57"/><circle cx="24" cy="36" r="5" fill="#ffe36a"/><circle cx="40" cy="36" r="5" fill="#ffe36a"/><path d="M24 33v6M40 33v6" stroke="#222" stroke-width="2"/><path d="m29 44 3 3 3-3Z" fill="#ff8aa6"/>',
 '<rect width="64" height="64" fill="#24366e"/><g fill="#fff"><circle cx="12" cy="14" r="2"/><circle cx="52" cy="22" r="2"/><circle cx="14" cy="44" r="1.5"/></g><path d="M22 42 14 54l12-5M42 42l8 12-12-5" fill="#e2530b"/><path d="M32 6c12 11 13 26 7 42H25C19 32 20 17 32 6Z" fill="#f3f3f3"/><circle cx="32" cy="26" r="6" fill="#39b6d0"/><path d="M27 48h10l-5 13Z" fill="#ffc23a"/>',
 '<rect width="64" height="64" fill="#bfe8a4"/><g fill="#f4487a"><circle cx="32" cy="16" r="11"/><circle cx="48" cy="28" r="11"/><circle cx="42" cy="46" r="11"/><circle cx="22" cy="46" r="11"/><circle cx="16" cy="28" r="11"/></g><circle cx="32" cy="33" r="10" fill="#ffd23f"/>',
 '<rect width="64" height="64" fill="#f9d84b"/><path d="M18 22h28c10 0 16 28 8 30-6 2-10-9-14-9H24c-4 0-8 11-14 9-8-2-2-30 8-30Z" fill="#4a4e8c"/><path d="M20 27v10M15 32h10" stroke="#fff" stroke-width="4"/><circle cx="42" cy="29" r="3" fill="#ff6b6b"/><circle cx="48" cy="35" r="3" fill="#5fe08a"/>',
 '<rect width="64" height="64" fill="#3a2a6b"/><path d="M42 8a25 25 0 1 0 12 38A22 22 0 0 1 42 8Z" fill="#ffe59a"/><g fill="#fff"><circle cx="50" cy="18" r="2"/><circle cx="56" cy="32" r="1.5"/><circle cx="44" cy="30" r="1.5"/></g>',
 '<rect width="64" height="64" fill="#f7a8c0"/><path d="M8 22h12l5-8h14l5 8h12v30H8Z" fill="#37404a"/><circle cx="32" cy="36" r="12" fill="#dfe9ee"/><circle cx="32" cy="36" r="8" fill="#2585a3"/><circle cx="29" cy="33" r="2.5" fill="#fff"/>',
 '<rect width="64" height="64" fill="#5ac7c0"/><path d="M32 10c14 0 21 30 11 41-6 7-16 7-22 0-10-11-3-41 11-41Z" fill="#4c8b2b"/><path d="M32 16c9 0 15 23 8 31-4 5-12 5-16 0-7-8-1-31 8-31Z" fill="#e8f0a0"/><circle cx="32" cy="39" r="8" fill="#9a5a2c"/>'];
const face=(b,c='#ffd23f')=>S(24,`<circle cx="12" cy="12" r="11" fill="${c}" stroke="#a96f00"/><path d="M4 9a9 9 0 0 1 16 0q-8-4-16 0Z" fill="#fff" opacity=".45"/>`+b);
const eye='<circle cx="8" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/>',ln=d=>`<path d="${d}" fill="none" stroke="#222" stroke-width="1.7" stroke-linecap="round"/>`;
const HEART='<path d="M12 21C3 14 2 9 3 6c2-5 7-4 9 0 2-4 7-5 9 0 1 3 0 8-9 15Z" fill="#e8264f"/>';
const EM={':)':face(eye+ln('M7 14q5 5 10 0')),':D':face(eye+'<path d="M6 13h12q-1 7-6 7t-6-7Z" fill="#7a1f1f"/>'),';)':face('<circle cx="8" cy="10" r="1.6"/>'+ln('M14 10h4M7 14q5 5 10 0')),':P':face(eye+ln('M7 14h10')+'<path d="M11 14h5v3a2.500 2.500 0 0 1-5 0Z" fill="#f0567a"/>'),':(':face(eye+ln('M7 17q5-5 10 0')),":'(":face(eye+ln('M7 17q5-5 10 0')+'<path d="M7 12q-3 5 0 5t0-5Z" fill="#2a9fe0"/>'),':O':face(eye+'<ellipse cx="12" cy="16" rx="2.500" ry="3.200" fill="#7a1f1f"/>'),'8)':face('<path d="M4 8h16v2a3 3 0 0 1-7 0h-2a3 3 0 0 1-7 0Z"/>'+ln('M8 16q4 3 8 0')),':@':face(eye+ln('M5 6l5 2M19 6l-5 2M7 17q5-4 10 0'),'#ff8a5c'),'<3':S(24,HEART),'(estrela)':S(24,'<path d="m12 1 3.300 7.300 7.700.8-5.800 5.200 1.700 7.700L12 18l-6.900 4 1.700-7.700L1 9.100l7.700-.8Z" fill="#ffc21a" stroke="#a96f00"/>'),'(nota)':S(24,'<path d="M9 4v12.500A3.500 3.500 0 1 1 7 14V2l13-1v13.500A3.500 3.500 0 1 1 18 12V4Z" fill="#5b3fa8"/>')};
Object.assign(EM,{
 ':$':face(eye+ln('M8 15q4 3 8 0')+'<ellipse cx="5.500" cy="13.500" rx="2.400" ry="1.500" fill="#ff7a6b" opacity=".8"/><ellipse cx="18.500" cy="13.500" rx="2.400" ry="1.500" fill="#ff7a6b" opacity=".8"/>'),
 ':S':face(eye+ln('M7 16q2.500-3 5 0t5 0')),':|':face(eye+ln('M7 15.500h10')),
 ':*':face(ln('M6 10q2-2 4 0M14 10q2-2 4 0')+'<path d="M12 13c2.500 0 2.500 2 .600 2.200 2 .200 2 2.600-.600 2.600Z" fill="#e8264f"/><path d="M19 4c1-1.600 3.500-.400 2.600 1.600L19.500 8l-2.300-2.600C16.500 3.500 18.500 2.500 19 4Z" fill="#e8264f"/>'),
 '|-)':face(ln('M5.500 10.500h5M13.500 10.500h5M9 16q3 2 6 0')+'<path d="M17 2h4l-4 4h4" fill="none" stroke="#2a6fe0" stroke-width="1.600"/>'),
 '^_^':face(ln('M5.500 11q2.500-3.500 5 0M13.500 11q2.500-3.500 5 0M7 14.500q5 5 10 0')),
 'x_x':face(ln('M6 8l4 4M10 8l-4 4M14 8l4 4M18 8l-4 4M8 17h8'),'#c9d6df'),
 '(anjo)':face(eye+ln('M7 14q5 5 10 0')+'<ellipse cx="12" cy="2.600" rx="6" ry="1.800" fill="none" stroke="#59c3f2" stroke-width="1.500"/>'),
 '(diabo)':face('<path d="M3 1l5 4-4 3ZM21 1l-5 4 4 3Z" fill="#a3122e"/><path d="M5.500 8.500l4.500 2M18.500 8.500l-4.500 2" stroke="#222" stroke-width="1.700"/>'+ln('M7 14q5 6 10 0'),'#ff5a4d'),
 '(coelha)':S(24,'<path d="M8.200 11C5.500 8 5.500 1.500 7.300 1.300 9.200 1.100 10.500 6 10.700 9h2.600c.2-3 1.500-7.900 3.400-7.700C18.500 1.500 18.500 8 15.800 11c2.200 1.200 3.400 3 3.400 5.200 0 4-3.300 6.300-7.200 6.300s-7.200-2.300-7.200-6.300c0-2.200 1.200-4 3.400-5.200Z" fill="#ff9dbe" stroke="#7a2f4a"/><circle cx="9.300" cy="15.500" r="1.300" fill="#2b0b1b"/><circle cx="14.700" cy="15.500" r="1.300" fill="#2b0b1b"/><path d="m11 18 1 1 1-1Z" fill="#7a2f4a"/>'),
 '(gato)':S(24,'<path d="M3 3l6 4h6l6-4v11a9 8 0 0 1-18 0Z" fill="#4b3b57"/><circle cx="8.500" cy="13" r="2" fill="#ffe36a"/><circle cx="15.500" cy="13" r="2" fill="#ffe36a"/><path d="m11 17 1 1 1-1Z" fill="#ff8aa6"/>'),
 '(caveira)':S(24,'<path d="M12 2C6 2 3 6 3 11c0 3 1.500 5 3.500 6v4h11v-4c2-1 3.500-3 3.500-6 0-5-3-9-9-9Z" fill="#f4f4f4" stroke="#555"/><circle cx="8.300" cy="11.500" r="2.400"/><circle cx="15.700" cy="11.500" r="2.400"/><path d="m12 14-1.200 2.500h2.400ZM9.500 18.500V21M12 18.500V21M14.500 18.500V21" stroke="#333"/>'),
 '(flor)':S(24,'<g fill="#f4487a"><circle cx="12" cy="5.500" r="4"/><circle cx="18" cy="10" r="4"/><circle cx="15.700" cy="17" r="4"/><circle cx="8.300" cy="17" r="4"/><circle cx="6" cy="10" r="4"/></g><circle cx="12" cy="12" r="3.800" fill="#ffd23f"/>'),
 '(lua)':S(24,'<path d="M15 2a10 10 0 1 0 6.500 15A9 9 0 0 1 15 2Z" fill="#ffe59a" stroke="#b8860b"/>'),
 '(arco)':S(24,'<g fill="none" stroke-width="2.200"><path d="M2 19a10 10 0 0 1 20 0" stroke="#ff4d4d"/><path d="M4.200 19a7.800 7.800 0 0 1 15.600 0" stroke="#ffc21a"/><path d="M6.400 19a5.600 5.600 0 0 1 11.200 0" stroke="#4fd67a"/><path d="M8.600 19a3.400 3.400 0 0 1 6.800 0" stroke="#5aa2ff"/></g>'),
 '(cd)':S(24,'<circle cx="12" cy="12" r="10.500" fill="#d5dbe8" stroke="#6d7690"/><path d="M12 12 4 5a10.500 10.500 0 0 1 6-3.300Z" fill="#ff9dd0"/><path d="m12 12 8 7a10.500 10.500 0 0 1-6 3.300Z" fill="#8fe0ff"/><circle cx="12" cy="12" r="3" fill="#fff" stroke="#6d7690"/>'),
 '(cafe)':S(24,'<path d="M4 9h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" fill="#fff" stroke="#555"/><path d="M17 11h2a2.500 2.500 0 0 1 0 5h-2" fill="none" stroke="#555" stroke-width="1.600"/><path d="M5 10h11v2H5Z" fill="#7a4a24"/><path d="M8 6q-1-2 0-4M12 6q-1-2 0-4" fill="none" stroke="#c9a88c" stroke-width="1.400"/>'),
 '</3':S(24,'<path d="M11 20C3 14 2 9 3 6c1.500-4 6-4 8-1l-2 4 3 3-2 3Z" fill="#8d2745"/><path d="M13.500 20C21 14 22 9 21 6c-1.500-4-6-4-8-1l-1.500 4 3 3-2 3Z" fill="#c23a62"/>')});
/* atalhos iguais aos do MSN Messenger; os antigos do /bunny (EV) continuam valendo nas mensagens e reações já enviadas */
const EV=Object.keys(EM),em=x=>`<span class="emsn">${x}</span>`;
const MSN={':)':EM[':)'],':D':EM[':D'],':O':EM[':O'],':P':EM[':P'],';)':EM[';)'],':(':EM[':('],':S':EM[':S'],':|':EM[':|'],":'(":EM[":'("],':$':EM[':$'],'(H)':EM['8)'],':@':EM[':@'],'(A)':EM['(anjo)'],'(6)':EM['(diabo)'],
 ':-#':face(eye+'<path d="M7 15.500h10" stroke="#222" stroke-width="1.700"/><path d="M8.500 13.300v4.400M11 13.300v4.400M13.500 13.300v4.400M16 13.300v4.400" stroke="#222" stroke-width="1.200"/>'),
 '8o|':face(eye+ln('M5 7l5 1.500M19 7l-5 1.500')+'<rect x="6" y="13" width="12" height="5.500" rx="1.500" fill="#fff" stroke="#222" stroke-width="1.300"/><path d="M6 15.700h12M9 13v5.500M12 13v5.500M15 13v5.500" stroke="#222"/>'),
 '8-|':face('<circle cx="8" cy="10" r="1.400"/><circle cx="16" cy="10" r="1.400"/><g fill="#fff" fill-opacity=".5" stroke="#222" stroke-width="1.400"><circle cx="7.800" cy="10" r="3.500"/><circle cx="16.200" cy="10" r="3.500"/></g>'+ln('M11 10h2M9 16.500h6')),
 '^o)':face(eye+ln('M5 7q2.500-3 5.500-.5M14 8.500h5M8 17q5 0 8-2.500')),
 ':-*':face(eye+ln('M10 16h4')+'<path d="M15 22c-1-3 0-6 1.500-7.500l4-1.500 1 2.500-3 1.500 3 1-1 3Z" fill="#ffe59a" stroke="#a96f00"/>'),
 '+o(':face(ln('M5.500 9l4 1.500M18.500 9l-4 1.500M7 17q2-3 4-1t4 0 2-.5')+'<path d="M15 14.500q4 0 3.500 5l-4-1Z" fill="#7bbf3a"/>','#b9dc5a'),
 ':^)':face(eye+ln('M5.500 6.500q2.500-2 5 0M13.500 6.500q2.500-2 5 0M9 17q3-2 6 0M12 11l-1.500 3H12')),
 '*-)':face(ln('M5.500 7q2.500-2 5 0M14 7.500h5M9 16.500q3-1.500 6 .5')+'<circle cx="9" cy="9.700" r="1.600"/><circle cx="17" cy="9.700" r="1.600"/><path d="M7 23c-1.500-2-1-4 .5-5l3.500.5v2.500l3 .5v1.500Z" fill="#ffe59a" stroke="#a96f00"/>'),
 '<:o)':face('<path d="M7 5.500 14.500-.2l2 6.700Z" fill="#ff4f9a" stroke="#8d1748"/><path d="m10 3.300 4 3" stroke="#fff" stroke-width="1.300"/><circle cx="8" cy="11" r="1.600"/><circle cx="16" cy="11" r="1.600"/><path d="M7 14h10q-1 6-5 6t-5-6Z" fill="#7a1f1f"/>'),
 '8-)':face('<g fill="#fff" stroke="#222" stroke-width="1.200"><circle cx="8" cy="10" r="3"/><circle cx="16" cy="10" r="3"/></g><circle cx="8.600" cy="8.300" r="1.300"/><circle cx="16.600" cy="8.300" r="1.300"/>'+ln('M8 17h8')),
 '|-)':EM['|-)'],'(L)':EM['<3'],'(U)':EM['</3'],'(K)':em('💋'),'(F)':em('🌹'),'(W)':em('🥀'),'(G)':em('🎁'),'(Y)':em('👍'),'(N)':em('👎'),'(h5)':em('🙌'),'(yn)':em('🤞'),'({)':em('🤗'),'(})':em('🤗'),'(X)':em('👩'),'(Z)':em('👨'),
 "('.')":EM['(coelha)'],'(@)':EM['(gato)'],'(&)':em('🐶'),':-[':em('🦇'),'(sn)':em('🐌'),'(tu)':em('🐢'),'(bah)':em('🐑'),'(nah)':em('🐐'),
 '(*)':EM['(estrela)'],'(S)':EM['(lua)'],'(#)':em('☀️'),'(R)':EM['(arco)'],'(st)':em('⛈️'),'(li)':em('⚡'),'(um)':em('☂️'),'(ip)':em('🏝️'),
 '(C)':EM['(cafe)'],'(B)':em('🍺'),'(D)':em('🍸'),'(^)':em('🎂'),'(pi)':em('🍕'),'(pl)':em('🍽️'),'(||)':em('🥣'),
 '(8)':EM['(nota)'],'(~)':em('🎞️'),'(P)':em('📷'),'(T)':em('☎️'),'(mp)':em('📱'),'(co)':em('💻'),'(E)':em('✉️'),'(I)':em('💡'),'(O)':em('🕒'),'(mo)':em('💰'),'(so)':em('⚽'),'(au)':em('🚗'),'(ap)':em('✈️'),'(xx)':em('🎮'),'(ci)':em('🚬'),
 '(%)':S(24,'<g fill="none" stroke="#8a93a8" stroke-width="2.600"><circle cx="6.500" cy="15" r="4.800"/><circle cx="17.500" cy="15" r="4.800"/><path d="M8 10q4-6 8 0" stroke-width="1.800" stroke-dasharray="2 1.200"/></g>'),
 '(brb)':S(24,'<rect x="1" y="6" width="22" height="12" rx="3" fill="#ff4f9a" stroke="#8d1748"/><path d="M4 9v6h1.800q1.400 0 1.400-1.500T5.800 12H4h1.500q1.300 0 1.300-1.500T5.500 9ZM10 15V9h1.800q1.500 0 1.500 1.700t-1.500 1.700H10M12 12.400l1.500 2.600M16.500 9v6h1.800q1.400 0 1.400-1.500T18.300 12h-1.800H18q1.300 0 1.300-1.500T18 9Z" fill="none" stroke="#fff" stroke-width="1.200"/>'),
 '(M)':S(24,'<rect x="2" y="3" width="20" height="16" rx="5" fill="#ff7eb0" stroke="#8d1748"/><path d="M7 18v5l6-4Z" fill="#ff7eb0" stroke="#8d1748"/><path d="M12 15.500c-4-3-4.500-4.800-4-6.200.8-1.800 3-1.500 4 .3 1-1.800 3.200-2.100 4-.3.500 1.400 0 3.200-4 6.200Z" fill="#fff"/>')};
Object.assign(EM,MSN);
/* o MSN aceitava com nariz, sem nariz, maiúscula e minúscula */
const EN={};for(const k in EM)EN[k.toLowerCase()]=k;for(const k of[':)',':D',':O',':P',';)',':(',':S',':|',':$',':@'])EN[(k[0]+'-'+k.slice(1)).toLowerCase()]=k;EN[':[']=':-[';EN[':’(']=EN[':‘(']=":'(";EN['(’.’)']=EN['(‘.’)']="('.')";
const EK=[...Object.keys(MSN),'(coelha)','(cd)','(caveira)','(flor)','^_^','x_x',':*'].filter(k=>k!=='(coelha)');
const ERE=new RegExp('('+Object.keys(EN).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[()*+?.\\^$|[\]{}]/g,'\\$&')).join('|')+')','gi');
/* não troca hora, link, "amigo(a)", "aluno(s)" nem ":Dia" */
const ePula=(t,k,i)=>{const a=t[i-1]||'',d=t[i+k.length]||'',u=k[k.length-1];return/^[8:;x|]/i.test(k)&&/[\w/]/.test(a)||/^\([aoseranmx]\)$/.test(k)&&/[A-Za-zÀ-ÿ]/.test(a)||/[a-z]/i.test(u)&&/[A-Za-zÀ-ÿ]/.test(d)&&d.toLowerCase()!==u.toLowerCase()};
const EMJ={Carinhas:'😀 😃 😄 😁 😆 😅 😂 🤣 🥹 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😚 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🫢 🤫 🤔 🫡 🤐 🤨 😐 😶 🫥 😏 😒 🙄 😬 🤥 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 😟 🙁 😮 😯 😲 😳 🥺 😦 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 🤬 😈 👿 💀 💩 🤡 👹 👻 👽 👾 🤖',
 Amor:'💗 💖 💘 💝 💓 💞 💕 💌 ❣️ 💔 ❤️ 🧡 💛 💚 💙 💜 🤎 🖤 🤍 🩷 🩵 🩶 ❤️‍🔥 ❤️‍🩹 💋 💍 💐 🌹 🫶 😻 👩‍❤️‍👩 👩‍❤️‍💋‍👩 👨‍❤️‍👨 💑 💏 🏳️‍🌈 🏳️‍⚧️',
 Gestos:'👋 🤚 ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 👍 👎 ✊ 👊 👏 🙌 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 👀 👁️ 👅 👄 🧠 🙈 🙉 🙊 💃 🕺 👯‍♀️ 🧚‍♀️ 🧜‍♀️ 🧛‍♀️ 🧟‍♀️ 🤷‍♀️ 🤦‍♀️',
 Bichos:'🐰 🐇 🐱 🐈‍⬛ 🐶 🐩 🐭 🐹 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦉 🦇 🐺 🐴 🦄 🐝 🐛 🦋 🐌 🐞 🕷️ 🐢 🐍 🦖 🐙 🦑 🐡 🐠 🐬 🐳 🦈 🐊 🦓 🦒 🦥 🦦 🦔',
 Natureza:'🌸 💮 🌺 🌻 🌼 🌷 🥀 🌱 🌴 🌵 🍀 🍁 🍄 🌙 🌚 🌝 🌞 ⭐ 🌟 ✨ ⚡ 🔥 🌈 ☁️ 🌧️ ⛈️ ❄️ ⛄ 🌊 💧 🪐 🌍 ☄️ 🌌',
 Comida:'🍓 🍒 🍑 🍉 🍇 🍌 🍍 🥝 🥑 🍅 🌽 🍞 🧀 🍳 🥓 🍔 🍟 🍕 🌭 🌮 🍣 🍜 🍝 🍤 🍙 🍦 🍩 🍪 🎂 🧁 🍫 🍬 🍭 🍿 ☕ 🧋 🥤 🧃 🍺 🍻 🍷 🍸 🍹 🥂 🧉',
 Rolê:'🎵 🎶 🎧 🎤 🎸 🎹 🥁 🎬 🎮 🕹️ 🎲 🎯 🎨 🎭 🎪 🎟️ 🎉 🎊 🎈 🎁 🎀 🎄 🎃 🎆 🪩 🏆 🥇 ⚽ 🏀 🏐 🏋️‍♀️ 🚗 🏍️ 🚌 ✈️ 🚀 🛸 🏖️ 🏝️ 🎡 🌃 🏠 💒',
 Coisas:'📱 📞 ☎️ 💻 🖥️ 💾 💿 📼 📷 📸 📹 📺 📻 🔋 💡 🕯️ 💸 💰 💎 👑 💄 👠 👗 👙 👛 👜 🕶️ 🧸 🔮 🪄 🧿 🗝️ 🔒 🔪 💣 💊 🚬 🧻 📚 ✏️ 📌 ✂️ ⏰ ⏳ 💤 💢 💥 💦 💨 💬 💭 ✅ ❌ ❓ ❗ 💯 🔞 🆘 ♻️ ⚠️ 🚫 🇧🇷'};
Object.keys(EMJ).forEach(k=>EMJ[k]=EMJ[k].split(' '));
/* mencao: vai guardada como @[id] e aparece com o apelido de agora */
const MRE=/@\[([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\]/g,semCor=t=>String(t).replace(/\s+/g,' ').trim(),menN=i=>'@'+(i===me?semCor(P.nick):people.has(i)?semCor(who(i).nick):'alguém'),menT=t=>String(t).replace(MRE,(m,i)=>menN(i)),menMim=m=>!!me&&m.k==='t'&&String(m.x).includes('@['+me+']');
const rich=t=>{t=String(t);if(!t.includes('@['))return rich0(t);let o='',l=0;for(const m of t.matchAll(MRE)){o+=rich0(t.slice(l,m.index))+`<b class="men${m[1]===me?' paramim':''}" data-pe="${esc(m[1])}">${esc(menN(m[1]))}</b>`;l=m.index+m[0].length}return o+rich0(t.slice(l))};
const rich0=t=>{t=String(t);let o='',l=0;for(const m of t.matchAll(ERE)){const k=m[0];if(ePula(t,k,m.index))continue;o+=esc(t.slice(l,m.index))+`<span role="img" aria-label="${esc(k)}" title="${esc(k)}">${EM[EN[k.toLowerCase()]]}</span>`;l=m.index+k.length}return o+esc(t.slice(l))};
const gid=t=>(/^https:\/\/(?:www\.)?giphy\.com\/gifs\/(?:[\w-]*-)?([A-Za-z0-9]{6,40})\/?$/.exec(t)||/^https:\/\/media\d*\.giphy\.com\/media\/([A-Za-z0-9]{6,40})\/[\w.-]+$/.exec(t)||[])[1];
const gimg=i=>`<img class="gif" alt="GIF" loading="lazy" src="https://media.giphy.com/media/${i}/${still?'200_s':'200'}.gif">`;
const foto=t=>{const m=/^foto:([0-9a-f-]{36}\/[0-9a-f-]{36}\.jpg):(\d{1,4})x(\d{1,4})$/.exec(t);return m&&+m[2]&&+m[3]?{p:m[1],w:+m[2],h:+m[3]}:null};
const fid=t=>(/^fig:([0-9a-f-]{36})$/.exec(t)||[])[1];
const COL=['var(--t0)','var(--t1)','var(--t2)','var(--t3)','var(--t4)','var(--t5)','var(--t6)','var(--t7)'];
/* ---------- nick e subnick com estilo: [b] [i] [u] [s] [c=cor] letra, [a=cor] fundo ---------- */
const KOR=KORC;
const TAG=/\[(\/?)(b|i|u|s|c|a)(?:=([a-z]{3,9}))?\]/gi,CSSF={b:'font-weight:800',i:'font-style:italic',u:'text-decoration:underline',s:'text-decoration:line-through'};
const okTag=(z,k,v)=>k==='c'||k==='a'?(z?!v:!!KOR[v]):!v;
function fmt(t){t=String(t||'');let o='',l=0,n=0;const S1=[];for(const m of t.matchAll(TAG)){const k=m[2].toLowerCase(),v=(m[3]||'').toLowerCase();if(!okTag(m[1],k,v)||++n>80)continue;o+=rich(t.slice(l,m.index));l=m.index+m[0].length;
    if(!m[1]){S1.push(k);o+=k==='c'?`<span style="color:var(--k-${v})">`:k==='a'?`<span class="nb" style="background:var(--r-${v})">`:`<span style="${CSSF[k]}">`}
    else if(S1.includes(k)){while(S1.length){const x=S1.pop();o+='</span>';if(x===k)break}}}
  return o+rich(t.slice(l))+'</span>'.repeat(S1.length)}
const bare=t=>String(t||'').replace(TAG,(m,z,k,v)=>okTag(z,k.toLowerCase(),(v||'').toLowerCase())?'':m).trim(),cutN=(t,n)=>[...t].slice(0,n).join('');
const N=p=>fmt(p.nr||p.nick),M=p=>fmt(p.sr||p.msg);
const gpic=k=>S(64,`<rect width="64" height="64" fill="${GCOR[k]||GCOR[0]}"/><rect width="64" height="30" fill="#fff" opacity=".22"/>`+[[21,40,.92],[43,40,.92],[32,46,1.1]].map(([x,y,z],i)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-3.500-6C-8-11-8-21-5-21.500-2-22-.700-14-.400-9.500H.400C.700-14 2-22 5-21.500 8-21 8-11 3.500-6 8-4 10 0 10 4 10 10 5 13 0 13S-10 10-10 4C-10 0-8-4-3.500-6Z" fill="${i===2?'#fff':'#ffffffc0'}" stroke="#0006" stroke-width="1.400"/><circle cx="-3.500" cy="3" r="1.500"/><circle cx="3.500" cy="3" r="1.500"/></g>`).join(''));
const pic=p=>p.grupo?gpic(p.g):/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.img||'')?`<img alt="" src="${p.img}">`:S(64,AV[p.av]||AV[0]);

/* ---------- sounds: replace these note lists (or load files) with your own ---------- */
let ac;const beep=(notes,type='sine')=>{if(!ac||!P.snd)return;notes.forEach(([f,at,d])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)})};
const snd={msg:()=>beep([[880,0,.16],[1175,.09,.3]]),in:()=>beep([[523,0,.2],[784,.12,.2],[1047,.24,.4]],'triangle'),nud:()=>beep([0,.09,.18,.27,.36].map(t=>[t%.18<.01?150:210,t,.1]),'square'),fx:()=>beep([[659,0,.2],[831,.1,.2],[988,.2,.2],[1319,.3,.5]],'triangle')};

/* ---------- state ---------- */
const ALL='*',BOT='teste';let cuida=store.get('cuida',false)===true;
const BP={nick:'Robô de teste',nr:'[c=azul]Robô[/c] [b]de teste[/b]',msg:'Só você me vê. Teste tudo comigo!',sr:'★ [c=lima]Só você me vê.[/c] [a=roxo][c=branco] Teste tudo comigo! [/c][/a]',av:2,col:3,song:''};
let P={nick:'',msg:'',song:'',av:1,col:0,img:'',snd:true,...store.get('som',{})};
const sb=supabase.createClient('https://htkodjpxxhhyaoqimdod.supabase.co','sb_publishable_MFbqrsmMrb466YV31k3PXQ_e9v4-jEf');
let db=null,room=null,dm=null,dmTy=false,me='',st='on',auto=false,open=null,started=false,botTy=false;
let tabs=store.get('abas',[]),grpTy=new Map();if(!Array.isArray(tabs))tabs=[];
const people=new Map(),amz=new Map(),blk=new Set(),mut=new Set(),live=new Map(),sess=crypto.randomUUID(),conv=new Map(),read=store.get('lidas',{}),uid=()=>crypto.randomUUID();
const get=c=>conv.get(c)||(conv.set(c,new Map()),conv.get(c));
const grs=new Map(),isG=c=>typeof c==='string'&&c.startsWith('g:'),GCOR=Object.values(KORC);let org={fav:[],cat:{},cats:[],modo:'status',fech:[]};
const gente=c=>[...(grs.get(c)?.m||[])],gOn=c=>gente(c).filter(i=>i!==me&&live.has(i)).length;
const whoG=c=>{const g=grs.get(c);if(!g)return{nick:'Grupo',msg:'',g:0};return{nick:g.nome,msg:gente(c).filter(i=>i!==me).map(i=>who(i).nick).join(', ')||'Só você por enquanto',g:g.cor,grupo:true}};
const who=c=>isG(c)?whoG(c):c===BOT?BP:c===ALL?{nick:'Todo mundo',msg:naSala()?'Conversa com a turma toda':'Sala aberta. Toque para entrar, se quiser',av:3}:c===me?P:people.get(c)||{nick:'Alguém',av:0};
const friend=c=>amz.get(c)?.estado==='aceita',special=c=>c===ALL&&(naSala()||!db)||c===BOT&&cuida||grs.has(c),vis=(c,m)=>(c!==ALL&&!isG(c))||!blk.has(m.a),quiet=c=>st==='bz'||mut.has(c);
const stat=c=>isG(c)?(gOn(c)?'on':'off'):c===BOT?'on':c===ALL?(naSala()?'on':'off'):live.get(c)?.st||'off';
/* música do Spotify: a de cada amigo só vale enquanto ele aparece online */
const sala=new Set(),naSala=()=>sala.has(me);
const toca=new Map(),okT=d=>/^[A-Za-z0-9]{22}$/.test(d?.faixa||'')&&d.nome?{f:d.faixa,n:String(d.nome),a:String(d.artista||''),c:/^[0-9a-f]{20,64}$/.test(d.capa||'')?d.capa:''}:null,setT=d=>{const t=okT(d);t?toca.set(d.id,t):toca.delete(d.id)};
const tocaDe=c=>c===BOT?toca.get(me):c===me||stat(c)!=='off'?toca.get(c):null,mus=c=>{const t=tocaDe(c);return t?t.n+(t.a?' – '+t.a:''):who(c).song||''};
const LBL={on:'Online',aw:'Ausente',bz:'Ocupado',off:'Offline'};
const unread=c=>{let n=0;for(const m of get(c).values())if(!m.d&&m.a!==me&&m.a!=='eu'&&vis(c,m)&&m.t>(read[c]||0))n++;return n};
const mark=c=>{let t=read[c]||0;for(const m of get(c).values())t=Math.max(t,m.t);if(t!==read[c]){read[c]=t;store.set('lidas',read)}};
const mine=m=>m.a===me||m.a==='eu';
const seen=c=>open===c&&!document.hidden;

/* ---------- drawing the screen ---------- */
/* a minha capa no topo da lista */
function drawCp(){const c=store.get('capaLista',true)?P.capa:'';if(c&&fts.get(c)===null&&db)fts.delete(c);const u=c?fts.get(c):'';if(c&&u===undefined)pegaFoto(c);const R=document.documentElement;if(u)R.style.setProperty('--cp',`url("${u}")`);$('hcp').classList.toggle('tem',!!u);R.toggleAttribute('data-vidro',!!u||R.hasAttribute('data-rosa'))}
function drawMe(){cpOk=true;drawCp();$('mePic').innerHTML=pic(P);$('mePic').className='pic '+st;$('meNick').innerHTML=N(P);$('meMsg').innerHTML=M(P)||'Toque aqui para pôr um subnick';{const q=mus(me);$('meSong').textContent=q?(toca.has(me)?'♫ ':'Ouvindo: ')+q:'';$('meSong').title=q};$('st').value=st}
let mini1=store.get('compacta',false);
const buddy=c=>`<svg class="bud ${stat(c)}" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.200 11C5.500 8 5.500 2 7.300 1.800 9.200 1.600 10.500 6 10.700 9h2.600c.2-3 1.500-7.400 3.400-7.200C18.500 2 18.500 8 15.800 11c2 1.200 3.200 3 3.200 5.200 0 4-3.200 6-7 6s-7-2-7-6c0-2.200 1.200-4 3.200-5.200Z" fill="var(--c)" stroke="#0007" stroke-width="1.200"/><circle cx="9.500" cy="15.500" r="1.200" fill="#000b"/><circle cx="14.500" cy="15.500" r="1.200" fill="#000b"/>${stat(c)==='bz'?'<circle cx="18" cy="18" r="5" fill="#c11" stroke="#fff" stroke-width="1"/><path d="M15.500 18h5" stroke="#fff" stroke-width="2"/>':stat(c)==='aw'?'<circle cx="18" cy="18" r="5" fill="#fff" stroke="#555" stroke-width="1"/><path d="M18 15.200V18l2 1.200" fill="none" stroke="#333" stroke-width="1.400"/>':''}</svg>`;
const eFav=c=>org.fav.includes(c),estrela='<svg class="fv" viewBox="0 0 24 24" aria-label="Favorito"><path d="m12 2 3 6.700 7.300.7-5.500 4.900 1.600 7.200L12 17.700l-6.400 3.800 1.600-7.200L1.700 9.400l7.300-.7Z" fill="#ffc21a" stroke="#0007"/></svg>';
const row=c=>{const p=who(c),n=unread(c),s=stat(c),g=isG(c),x=blk.has(c)?'Bloqueado':mut.has(c)?'Silenciado':'',sub=g?esc(p.msg):M(p),mu=mus(c),song=mu?`♫ ${esc(mu)}`:'',bad=n?`<i>${n>99?'99+':n}</i>`:'',k=`${n?'new ':''}${open===c?'sel ':''}${s==='off'&&!g?'fora':''}`,cat=org.cats.find(q=>q.id===org.cat[c]),fv=eFav(c)?estrela:'';
  const lab=g?`${gOn(c)} online`:LBL[s];
  if(mini1)return `<button class="ct li ${k}" data-c="${esc(c)}">${g?`<span class="pic mp">${pic(p)}</span>`:buddy(c)}<span class="cut"><b>${N(p)}</b>${fv}${sub?` <small>- ${sub}</small>`:''}${song?` <small>${song}</small>`:''}${x?` <small>(${x})</small>`:''}</span><em class="vh">${lab}</em>${bad}</button>`;
  const ct=cat&&filtro!=='c:'+cat.id?`<em class="cat" style="--g:${GCOR[cat.cor]}">${esc(cat.n)}</em>`:'',u=ultima(c),nov=n&&u,pre=u?(mine(u)?'Você: ':g||c===ALL?esc(cutN(bare(who(u.a).nick),18))+': ':'')+(u.k==='n'?'chamou a atenção':u.k==='w'?'mandou uma cena':resumo(u)):'',
    lin=nov?pre:song||(c===ALL||g?pre||sub:sub||pre),dir=n?bad:u&&Date.now()-u.t<864e5?`<em class="hr">${new Date(u.t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</em>`:g||c===ALL?'':`<em class="hr ${s}">${lab.toLowerCase()}</em>`;
  return `<button class="ct ${k}" data-c="${esc(c)}"><span class="pic ${g||c===ALL?'':s}">${pic(p)}</span><span><span class="nl"><b class="cut">${N(p)}</b>${fv}</span><small class="cut${!nov&&song?' toca':''}">${[x,lin].filter(Boolean).join(' · ')||'&nbsp;'}</small>${ct}</span><em class="vh">${c===ALL?'':lab}</em>${dir}</button>`};
const G0=gs=>[...(db&&naSala()?[ALL]:[]),...gs];let filtro='todos';const ultima=c=>{let m=null;for(const x of get(c).values())if(!x.d&&vis(c,x)&&(!m||x.t>m.t))m=x;return m};
const drawFilt=(gs,ids)=>{if(filtro.startsWith('c:')&&!org.cats.some(k=>'c:'+k.id===filtro))filtro='todos';const L=[['todos','Todos'],['fav','Favoritos'],['gru','Grupos',gs],...org.cats.map(k=>['c:'+k.id,k.n,ids.filter(i=>org.cat[i]===k.id),GCOR[k.cor]])];
  const x=L.map(([k,t,l,g])=>{const n=l?l.reduce((q,c)=>q+unread(c),0):0;return `<button type="button" data-fl="${esc(k)}" aria-pressed="${filtro===k}">${g?`<i style="--g:${g}"></i>`:''}${esc(t)}${n?` <b>${n}</b>`:''}</button>`}).join('');if($('filt')._h!==x){$('filt').innerHTML=x;$('filt')._h=x}$('filt').hidden=!db||!!busca};
const mini=(c,btns,txt='')=>{const p=who(c);return `<div class="ask"><span class="pic ${stat(c)}">${pic(p)}</span><span><b class="cut">${N(p)}</b>${txt?`<small>${txt}</small>`:''}</span><span class="bt">${btns.map(([a,t,g])=>`<button type="button" class="${g?'go':''}" data-act="${a}" data-id="${esc(c)}">${t}</button>`).join('')}</span></div>`};
const byNick=(a,b)=>who(a).nick.localeCompare(who(b).nick,'pt');
const asks=()=>[...amz].filter(([i,z])=>z.estado==='pedido'&&z.de!==me&&!blk.has(i)&&people.has(i)).map(([i])=>i);
const RK={on:0,aw:1,bz:2,off:3},norm=t=>bare(t).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();let busca='';
const porSt=(a,b)=>(unread(b)>0)-(unread(a)>0)||RK[stat(a)]-RK[stat(b)]||byNick(a,b);
function drawList(){
  const am=[...people.keys()].filter(friend),ids=cuida?[...am,BOT]:am,q=asks(),gs=[...grs.keys()].sort((a,b)=>(unread(b)>0)-(unread(a)>0)||byNick(a,b));let h='';
  if(busca){const b=norm(busca),l=[...(db?[ALL]:[]),...gs,...ids].filter(c=>norm(who(c).nick+' '+(isG(c)?'':who(c).msg||'')+' '+(org.cats.find(k=>k.id===org.cat[c])?.n||'')).includes(b)).sort(porSt);h=l.map(row).join('')||'<p class="tip">Ninguém com esse nome na sua lista.</p>'}
  else{
    h=(q.length?`<h2>Querem ser seus amigos (${q.length})</h2>`+q.map(i=>mini(i,[['sim','Aceitar',1],['nao','Recusar']])).join(''):'');
    const G=[...(db?[ALL]:[]),...gs],peso=c=>(unread(c)?4:0)+(eFav(c)?2:0),ord=(a,b)=>peso(b)-peso(a)||(isG(a)||a===ALL?0:RK[stat(a)])-(isG(b)||b===ALL?0:RK[stat(b)])||(ultima(b)?.t||0)-(ultima(a)?.t||0)||byNick(a,b);
    const l=(filtro==='fav'?[...G,...ids].filter(eFav):filtro==='gru'?G:filtro.startsWith('c:')?ids.filter(i=>org.cat[i]===filtro.slice(2)):[...G,...ids]).sort(ord);
    h+=l.map(row).join('')||`<p class="tip">${filtro==='fav'?'Segure o dedo em um contato e toque em Favoritar para ele aparecer aqui.':'Ninguém aqui ainda.'}</p>`;
    if(db&&!am.length&&!q.length&&filtro==='todos')h+='<p class="tip">Sua lista ainda está vazia. Toque nos três pontinhos e no primeiro ícone para adicionar alguém.</p>'}
  drawFilt(G0(gs),ids);if($('list')._h!==h){$('list').innerHTML=h;$('list')._h=h}
}
function drawTabs(){const ok=c=>special(c)||friend(c);const l=tabs.filter(ok);
  $('tabs').hidden=l.length<2;$('tabs').innerHTML=l.map(c=>{const n=c===open?0:unread(c);return `<span class="tab ${c===open?'sel':''} ${n?'new':''}"><button type="button" data-tab="${esc(c)}" ${c===open?'aria-current="true"':''}><i class="dot ${stat(c)}"></i><span class="cut">${rich(who(c).nick)}</span>${n?`<b>${n}</b>`:''}</button><button type="button" class="x" data-x="${esc(c)}" aria-label="Fechar conversa com ${esc(who(c).nick)}">${S(12,'<path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')}</button></span>`}).join('')}
function drawAdd(){if(!$('add').open)return;const o=[...people.keys()].filter(i=>i!==me).sort(byNick),z=i=>amz.get(i)?.estado;
  const sent=o.filter(i=>z(i)==='pedido'&&amz.get(i).de===me&&!blk.has(i)),rest=o.filter(i=>!friend(i)&&z(i)!=='pedido'&&!blk.has(i)),b=o.filter(i=>blk.has(i)),q=asks();
  $('addL').innerHTML=(q.length?'<h2>Pedidos recebidos</h2>'+q.map(i=>mini(i,[['sim','Aceitar',1],['nao','Recusar']])).join(''):'')
    +(sent.length?'<h2>Pedidos enviados</h2>'+sent.map(i=>mini(i,[['nao','Cancelar']])).join(''):'')
    +(rest.length?'<h2>Gente da turma</h2>'+rest.map(i=>mini(i,[['mais','Adicionar',1],['bloq','Bloquear']])).join(''):'')
    +(b.length?'<h2>Bloqueados</h2>'+b.map(i=>mini(i,[['desb','Desbloquear']])).join(''):'')}
function rotulos(c){const g=isG(c),t=c===ALL;$('oBlo').hidden=$('oCat').hidden=t||g;$('oRem').hidden=t||g||c===BOT;$('oDen').hidden=t||c===BOT||g&&grs.get(c)?.dona===me;$('oFav').hidden=t;$('oGru').hidden=!g;$('oSai').hidden=!g&&!t;$('oSai').textContent=t?(naSala()?'Sair da sala':'Entrar na sala'):'Sair do grupo';$('oSil').hidden=t&&!naSala();$('oSen').hidden=g||special(c)||!cuida;
  $('oFav').textContent=eFav(c)?'Tirar dos favoritos':'Favoritar';$('oSil').textContent=mut.has(c)?'Reativar avisos':'Silenciar';$('oBlo').textContent=blk.has(c)?'Desbloquear':'Bloquear'}
function drawHead(){if(!open)return;const p=who(open),s=stat(open);$('ttl').innerHTML=rich(p.nick);$('wNick').innerHTML=N(p);$('wPic').innerHTML=pic(p);$('wPic').className='pic '+(isG(open)||open===ALL?'':s);
  $('opt').hidden=!db;$('bJog').hidden=$('bEnq').hidden=open===BOT;$('bPet').hidden=special(open)&&!isG(open);const g=isG(open);rotulos(open);
  $('wMsg').innerHTML=(blk.has(open)?'Bloqueado · ':mut.has(open)?'Silenciado · ':'')+(open===ALL?`${sala.size} ${sala.size===1?'pessoa':'pessoas'} · `+esc([...sala].filter(i=>i!==me&&people.has(i)).map(i=>who(i).nick).join(', ')||'só você por enquanto'):(g?`${gente(open).length} pessoas, ${gOn(open)} online`:LBL[s])+(p.msg?' · ':''))+(open===ALL?'':M(p))+(!tocaDe(open)&&p.song?`<br>Ouvindo: ${esc(p.song)}`:'');
  const t=tocaDe(open),k=t?t.f+open:'';if($('np').dataset.k!==k){$('np').dataset.k=k;$('np').hidden=!t;$('np').innerHTML=t?`${t.c?`<img src="https://i.scdn.co/image/${t.c}" alt="" width="48" height="48">`:''}<span class="npt"><b>${esc(t.n)}</b><span>${esc(t.a)}</span></span><a href="https://open.spotify.com/track/${t.f}" target="_blank" rel="noopener noreferrer">Ouvir no Spotify</a>`:''}}
const FX={amizade:'Amizade subindo',treta:'Amizade caindo',fofoca:'Fofoca',cantada:'Cantada',fogo:'Fogo na cozinha',choro:'Crise de choro',banho:'Precisando de banho',pensando:'Só pensando naquilo',danca:'Dancinha da vitória',coracoes:'Chuva de corações',confete:'Confete',ovni:'Disco voador',beijos:'Beijos',coelhos:'Coelhinhas',borboletas:'Borboletas',flores:'Chuva de flores',estrelas:'Estrelas cadentes',fogos:'Fogos de artifício',bolhas:'Bolhas',neve:'Neve',notas:'Notas musicais',globo:'Globo de luz',risada:'Risada',partido:'Coração partido',fantasma:'Fantasminha',foguete:'Foguete',emojis:'Chuva de emojis'};
const dia=t=>{const d=new Date(t),z=new Date(),o=new Date(z-864e5),H=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),q=d.toDateString();return(q===z.toDateString()?'Hoje':q===o.toDateString()?'Ontem':d.toLocaleDateString('pt-BR',{day:'numeric',month:'long'}))+', '+H};
const hm=t=>new Date(t).toLocaleString('pt-BR',new Date(t).toDateString()===new Date().toDateString()?{hour:'2-digit',minute:'2-digit'}:{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
/* cor de cada pessoa: sorteada na primeira vez, sem repetir, e guardada no aparelho */
const TOM=[205,48,140,275,18,174,236,312,84,350];let tons=store.get('tons',{});if(!tons||typeof tons!=='object'||Array.isArray(tons))tons={};
const tom=i=>{if(!Number.isInteger(tons[i]))tons={...tons,...store.get('tons',{})};if(!Number.isInteger(tons[i])){const u=new Set(Object.values(tons)),l0=TOM.map((_,k)=>k).filter(k=>!u.has(k)),l=l0.some(k=>k<6)?l0.filter(k=>k<6):l0;let k;if(l.length)k=l[Math.random()*l.length|0];else for(k=TOM.length;u.has(k);)k++;tons[i]=k;store.set('tons',tons)}const k=tons[i];return TOM[k]??Math.round(k*137.5)%360};
const fotos=new Map(),picL=p=>{const d=p.img||'';if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d))return pic(p);if(!fotos.has(d))try{fotos.set(d,URL.createObjectURL(new Blob([Uint8Array.from(atob(d.slice(23)),c=>c.charCodeAt(0))],{type:'image/jpeg'})))}catch{return pic(p)}return `<img alt="" src="${fotos.get(d)}">`};
const RAP=['❤️','😂','😮','😢','👍','🔥','(coelha)'],RSET=new Set([...RAP,...Object.values(EMJ).flat(),...EV]),rea=new Map(),setR=d=>{let m=rea.get(d.mensagem);if(RSET.has(d.emoji)){if(!m)rea.set(d.mensagem,m=new Map());m.set(d.pessoa,d.emoji)}else m?.delete(d.pessoa)};
const eMeu=()=>open===BOT?'eu':me,emo=k=>EM[k]||esc(k),nomeDe=i=>i===me||i==='eu'?'Você':who(i).nick;
const resumo=m=>!m?'Mensagem antiga':m.d?'Mensagem apagada':jogoDe(m.x)?JN[jogoDe(m.x)]:enqDe(m.x)?'Enquete'+(eqs.get(m.i)?': '+esc(cutN(eqs.get(m.i).pergunta,70)):''):coberta(m)?'Mensagem coberta':gid(m.x)?'GIF':fid(m.x)?'Figurinha':foto(m.x)?'Foto':rich(cutN(menT(m.x),90));
const enqDe=x=>x==='enquete:nova',eqs=new Map(),vts=new Map();const jogoDe=x=>/^jogo:(velha|baloes)$/.exec(x)?.[1]||'',JN={velha:'Jogo da velha',baloes:'Jogo dos balões'},jg=new Map(),pets=new Map();
const cita=i=>{const o=get(open).get(i),eu=o&&mine(o);return `<button type="button" class="cit${eu?' ceu':''}" data-ir="${esc(i)}"${o&&!eu?` style="--u:${tom(o.a)}"`:''}>${o?`<b>${N(eu?P:who(o.a))}</b>`:''}<span>${resumo(o)}</span></button>`};
const rePil=m=>{const R=rea.get(m.i);if(!R?.size||m.d)return'';const q=new Map();for(const [p,e] of R)q.set(e,[...(q.get(e)||[]),p]);return `<span class="rs">${[...q].map(([e,l])=>`<button type="button" data-rx="${esc(e)}" data-rm="${esc(m.i)}" aria-pressed="${l.includes(eMeu())}" title="${esc(l.map(nomeDe).join(', '))}" aria-label="${esc(e)}: ${esc(l.map(nomeDe).join(', '))}">${emo(e)}${l.length>1?` ${l.length}`:''}</button>`).join('')}</span>`};
const FV='Foto apagada depois de 90 dias';
/* protecao: o texto vira so letras e numeros, sem acento e sem os disfarces mais comuns */
const semAc=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),nrm=t=>' '+semAc(t).replace(/[@43105$7]/g,c=>({'@':'a',4:'a',3:'e',1:'i',0:'o',5:'s',$:'s',7:'t'})[c]).replace(/[^a-z0-9]+/g,' ').trim()+' ';
const temPal=(t,l)=>{if(!l.length)return false;const a=nrm(t)+'|'+nrm(String(t).replace(/!/g,'i')),x=[a,a.replace(/(?: [a-z0-9](?= )){2,}/g,s=>' '+s.replace(/ /g,'')),a.replace(/([a-z0-9])\1{2,}/g,'$1'),a.replace(/([a-z0-9])\1{2,}/g,'$1$1')].join('|');return l.some(p=>x.includes(nrm(p)))};
const vistas=new Set(),coberta=m=>!!m&&m.k==='t'&&!mine(m)&&org.cob!==false&&!!org.pal?.length&&!vistas.has(m.i)&&!jogoDe(m.x)&&!enqDe(m.x)&&!gid(m.x)&&!fid(m.x)&&!foto(m.x)&&temPal(menT(m.x),org.pal);
const LK=/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi,acha=t=>[...String(t).matchAll(LK)].map(m=>{const s=m[0].replace(/[).,;:!?\]]+$/,'');try{const u=new URL(/^www\./i.test(s)?'https://'+s:s);return u.hostname.includes('.')?{i:m.index,s,u}:null}catch{return null}}).filter(Boolean);
const linka=t=>{let o='',l=0;for(const x of acha(t)){o+=rich(t.slice(l,x.i))+`<a class="lk" href="${esc(x.u.href)}" data-lk="${esc(x.u.href)}" rel="noopener noreferrer">${esc(x.s)}</a>`;l=x.i+x.s.length}return o+rich(t.slice(l))};
/* sinais de golpe: endereco disfarçado, promessa com pressa, pedido de senha, codigo ou dinheiro */
const BOM=/(^|\.)(youtube\.com|youtu\.be|instagram\.com|tiktok\.com|spotify\.com|google\.com|goo\.gl|whatsapp\.com|x\.com|twitter\.com|facebook\.com|pinterest\.com|pin\.it|twitch\.tv|netflix\.com|github\.com|github\.io|wikipedia\.org|giphy\.com|discord\.gg|discord\.com|globo\.com|uol\.com\.br|gov\.br|mercadolivre\.com\.br|amazon\.com\.br|shopee\.com\.br|ifood\.com\.br|claude\.ai)$/,
  CURTO=/^(bit\.ly|tinyurl\.com|cutt\.ly|is\.gd|t\.ly|shorturl\.at|encurtador\.com\.br|rb\.gy|ow\.ly|tiny\.cc|abre\.ai)$/,MARCA=/(bradesco|itau|nubank|santander|caixa|bancodobrasil|picpay|correios|receita|serasa|mercadolivre|mercadopago|shopee|amazon|netflix|whatsapp|instagram|premio|sorteio|resgat|promo|brinde|gratis|pix)/;
const golpe=t=>{const x=semAc(t),L=acha(t),fora=L.filter(l=>!BOM.test(l.u.hostname));
  if(fora.some(({u})=>u.username||/^[\d.]+$/.test(u.hostname)||/(^|\.)xn--/.test(u.hostname)||CURTO.test(u.hostname)||/\.(xyz|top|click|icu|buzz|live|vip|win|loan|cyou|sbs|monster)$/.test(u.hostname)||MARCA.test(u.hostname.replace(/-/g,''))))return true;
  if(fora.length&&/\b(ganh(e|ei|a|ou|ar)|premio|sorteio|resgat|clica|clique|urgente|acaba hoje|ultima chance|liberad|gratis|renda extra|dinheiro facil|cadastr)/.test(x))return true;
  return /\b(manda|mande|passa|passe|envia|envie|informa|informe|digita|fala|me diz|me da|qual e|preciso d)\b.{0,30}\b(senha|codigo|token|cvv|numero do cartao|dados do cartao)\b/.test(x)||/\b(faz|faca|fazer|manda|mande|mandar|envia|envie|preciso de|me empresta)\b.{0,25}\b(pix|transferencia|deposito)\b/.test(x)||/\b(troquei|mudei) de numero\b.{0,80}\b(pix|dinheiro|pagar|conta|transfer)/.test(x)};
const golpeH=m=>!mine(m)&&open!==BOT&&org.gol!==false&&!gid(m.x)&&!fid(m.x)&&!foto(m.x)&&golpe(menT(m.x))?'<div class="gol"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.500 20h19ZM12 10v4.500M12 17.300v.1"/></svg><span><b>Cuidado, pode ser golpe</b>Não mande senha, código nem dinheiro sem confirmar com a pessoa por ligação.</span></div>':'';
const cobH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10 5.300A9.500 9.500 0 0 1 12 5c6 0 9.500 7 9.500 7a15 15 0 0 1-2.600 3.400M6.500 6.700A14.500 14.500 0 0 0 2.500 12S6 19 12 19a9 9 0 0 0 5-1.500M10 10a3 3 0 0 0 4 4"/></svg>';
function drawLog(stick){const L=$('log');if(!open)return;const end=stick||L.scrollHeight-L.scrollTop-L.clientHeight<90;
  const ms=[...get(open).values()].filter(m=>vis(open,m)).sort((a,b)=>a.t-b.t).slice(-(verM.get(open)||400));let nv=linha?.c===open?linha.t:0;
  L.classList.toggle('dm',!isG(open)&&open!==ALL);const grp=isG(open)||open===ALL;let h='',ant=null,ult=0;const fecha=()=>{if(ant)h+='</div></div>';ant=null};
  for(const m of ms){const eu=mine(m),w=eu?P:who(m.a),n=N(w),u=eu?'':` style="--u:${tom(m.a)}"`,bad=m.bad?` Não enviada.<button data-r="${esc(m.i)}">Tentar de novo</button>`:'';
    if(m.t-ult>9e5||new Date(m.t).toDateString()!==new Date(ult).toDateString()){fecha();h+=`<div class="dia">${dia(m.t)}</div>`}ult=m.t;
    if(nv&&m.t>nv&&!eu&&!m.d){nv=0;fecha();h+='<div class="nvs" role="separator"><span>Mensagens novas</span></div>'}
    if(m.k==='n'||m.k==='w'){fecha();h+=m.k==='n'?`<p class="m x">${eu?'Você chamou a atenção.':`<b class="qm"${u}>${n}</b> chamou a sua atenção!`}${bad}</p>`:`<p class="m x">${eu?'Você':`<b class="qm"${u}>${n}</b>`} mandou: ${esc(FX[m.x]||'uma cena')}${FX[m.x]?`<button data-w="${esc(m.x)}">Ver</button>`:''}${bad}</p>`;continue}
    if(!ant||ant.a!==(eu?'eu':m.a)||m.t-ant.t>180000){fecha();h+=`<div class="gm${eu?' eu':''}"${u}>${eu||!grp?'':`<button type="button" class="gf" data-pe="${esc(m.a)}" aria-label="Ver perfil de ${esc(bare(w.nick))}">${picL(w)}</button>`}<div class="gb">${eu||!grp?'':`<small><button type="button" class="qm" data-pe="${esc(m.a)}">${n}</button></small>`}`;ant={a:eu?'eu':m.a,t:m.t}}
    h+=m.d?'<p class="m apg">Mensagem apagada</p>':m.x===FV?'<p class="m apg">'+FV+'</p>':jogoDe(m.x)?cardJ(m,n,u):enqDe(m.x)?cardE(m,n,u):coberta(m)?`<p class="m cob" data-m="${esc(m.i)}"><button type="button" data-cb="${esc(m.i)}">${cobH}<span>Tem uma palavra da sua lista. <b>Toque para ver</b></span></button></p>`:`<p class="m${!m.r&&(gid(m.x)||fid(m.x)||foto(m.x))?' so':''}" data-m="${esc(m.i)}" style="color:${COL[w.col]||COL[0]}">${m.r?cita(m.r):''}${gid(m.x)?gimg(gid(m.x)):fid(m.x)?fimg(fid(m.x)):foto(m.x)?fotoH(foto(m.x)):linka(m.x)}${bad}${rePil(m)}</p>${golpeH(m)}`}
  fecha();if(!ms.length)h='<p class="m"><small>Nenhuma mensagem ainda. Diga oi!</small></p>';
  if(L._h!==h||L._c!==open){L.innerHTML=h;L._h=h;L._c=open}if(end)L.scrollTop=L.scrollHeight;veFim()}
const verM=new Map(),noFim=()=>{const L=$('log');return L.scrollHeight-L.scrollTop-L.clientHeight<140};
function veFim(){const f=noFim(),ms=open?get(open):new Map();if(f){vistoT=0;for(const m of ms.values())vistoT=Math.max(vistoT,m.t)}let n=0;if(!f&&vistoT)for(const m of ms.values())if(m.t>vistoT&&!mine(m)&&!m.d&&vis(open,m))n++;$('desce').hidden=f||!open;$('desce').setAttribute('aria-label',n?`Ir para o fim, ${n} ${n===1?'mensagem nova':'mensagens novas'}`:'Ir para o fim');$('desN').hidden=!n;$('desN').textContent=n>99?'99+':n}
function drawTy(){let t='';if(open===BOT)t=botTy?BP.nick:'';else if(open===ALL||isG(open))t=[...grpTy].filter(([,z])=>z.c===open).map(([i])=>i).filter(i=>i!==me&&!blk.has(i)&&people.has(i)).map(i=>who(i).nick).join(', ');else if(open&&dmTy)t=who(open).nick;$('ty').innerHTML=t?rich(t)+' está digitando…':''}
let q=0;const paint=()=>{if(q||!started)return;q=requestAnimationFrame(()=>{q=0;if(open&&!document.hidden)mark(open);$('chat').classList.toggle('none',!open);drawList();drawTabs();drawAdd();drawHead();drawTy()})};
const keepTabs=()=>store.set('abas',tabs);
function shut(c){const i=tabs.indexOf(c);if(i<0)return;tabs.splice(i,1);keepTabs();if(open===c){const n=tabs[Math.min(i,tabs.length-1)];if(n)go(n);else{typing(false);open=null;joinDm();$('app').classList.remove('open')}}paint()}
let linha=null,vistoT=0;const poeLinha=(c,t)=>{linha=[...get(c).values()].some(m=>!m.d&&!mine(m)&&vis(c,m)&&m.t>t)?{c,t}:null},vaiLinha=()=>{const L=$('log'),l=L.querySelector('.nvs');if(l&&l.offsetTop<L.scrollTop+30){L.scrollTop=Math.max(0,l.offsetTop-44);atEnd=noFim()&&L.scrollHeight-L.scrollTop-L.clientHeight<4}};
function go(c){$('nao').hidden=true;fechaBu();if(open!==c||unread(c)){vistoT=0;poeLinha(c,read[c]||0)}if(open!==c){typing(false);$('txt').value=drafts[c]||'';open=c;cresce();resp='';drawRep();joinDm()}if(!tabs.includes(c)){tabs.push(c);if(tabs.length>12)tabs.splice(tabs[0]===c?1:0,1);keepTabs()}$('app').classList.add('open');$('chat').classList.remove('none');mark(c);drawLog(true);vaiLinha();veFim();paint();if(innerWidth>719)$('txt').focus()}
const drafts={};

/* ---------- effects ---------- */
let shT;function shake(){snd.nud();const w=$('chat');w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake');clearTimeout(shT);shT=setTimeout(()=>w.classList.remove('shake'),900);navigator.vibrate?.([80,40,80,40,80])}
const FNOTE={beijos:[[880,0,.1],[1320,.08,.12],[880,.35,.1],[1320,.43,.12]],coelhos:[[523,0,.09],[784,.14,.09],[523,.28,.09],[784,.42,.09],[1047,.56,.2]],estrelas:[[1568,0,.3],[1319,.12,.3],[1047,.24,.3],[784,.36,.5]],fogos:[[180,0,.3],[120,.5,.35],[160,1,.4]],bolhas:[[400,0,.08],[600,.1,.08],[500,.25,.08],[800,.35,.1]],neve:[[1047,0,.5],[1319,.25,.5],[1568,.5,.8]],notas:[[523,0,.15],[659,.15,.15],[784,.3,.15],[1047,.45,.15],[784,.6,.15],[1047,.75,.3]],globo:[[220,0,.12],[220,.25,.12],[330,.5,.12],[220,.75,.12],[440,1,.2]],risada:[[660,0,.09],[560,.13,.09],[660,.26,.09],[560,.39,.09],[660,.52,.09],[440,.65,.25]],partido:[[392,0,.35],[349,.35,.35],[311,.7,.35],[262,1.050,.8]],fantasma:[[300,0,.5],[420,.3,.5],[280,.7,.8]],foguete:[[120,0,.5],[240,.4,.5],[480,.8,.6]]};
const CH={beijo:'<path d="M2 11C5 7 8 5 10 6.500q2 1.200 4 0C16 5 19 7 22 11c-3 6-7 8-10 8S5 17 2 11Z" fill="#e8264f"/><path d="M4 11.200q8 2.600 16 0-8 .200-16 0Z" fill="#7a0f28"/>',neve:'<g stroke="#e8f6ff" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3"/></g>',bolha:'<circle cx="12" cy="12" r="11" fill="#bfe8ff" opacity=".28"/><circle cx="12" cy="12" r="10.500" fill="none" stroke="#e9f8ff" stroke-width="1"/><path d="M5 10a7 7 0 0 1 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',borb:'<path d="M12 12C8 2 1 3 2 9c.500 3.500 4 5 7 4-3 1-5 5-3 7.500C8 23 11.500 18 12 14c.500 4 4 9 6 6.500 2-2.500 0-6.500-3-7.500 3 1 6.500-.500 7-4 1-6-6-7-10 3Z"/><path d="M12 9v11" stroke="#222" stroke-width="1.600" stroke-linecap="round"/>',fant:'<path d="M12 1.500C6 1.500 4 6 4 11v11l2.700-2.500L9.300 22 12 19.500 14.700 22l2.600-2.500L20 22V11c0-5-2-9.500-8-9.500Z" fill="#fff" opacity=".94"/><circle cx="9.300" cy="10" r="1.600"/><circle cx="14.700" cy="10" r="1.600"/><ellipse cx="12" cy="14" rx="1.600" ry="2.200"/>',fog:'<path d="M8.500 16 5 21l4.500-1.500M15.500 16l3.500 5-4.500-1.500" fill="#e2530b"/><path d="M12 1c4.500 4 5 10 2.500 16h-5C7 11 7.500 5 12 1Z" fill="#f3f3f3" stroke="#888" stroke-width=".6"/><circle cx="12" cy="8.500" r="2.200" fill="#39b6d0"/><path d="M10 17.500h4L12 23Z" fill="#ffc23a"/>'};
const rnd=(a,b)=>a+Math.random()*(b-a);
function solta(F,svg,frames,o){F.insertAdjacentHTML('beforeend',svg);const e=F.lastElementChild;if(o.w)e.style.width=o.w+'px';if(o.fs)e.style.fontSize=o.fs+'px';e.animate(frames,{duration:o.d,delay:o.at||0,easing:o.e||'ease-in',fill:'both'}).onfinish=()=>e.remove()}
const T3=(x,y,g=0,z=1)=>`translate(${x}px,${y}px) rotate(${g}deg) scale(${z})`;
const CENA={
 cai(F,W,H,n,art,a,b,giro=60){for(let i=0;i<n;i++){const x=rnd(0,W),s=rnd(a,b);solta(F,art(i),[{transform:T3(x,-70)},{transform:T3(x+rnd(-70,70),H+70,rnd(-giro,giro))}],{w:s,d:rnd(2000,4200),at:rnd(0,1300),e:'linear'})}},
 beijos(F,W,H){for(let i=0;i<16;i++){const x=rnd(10,W-70),y=rnd(20,H-90),g=rnd(-35,35);solta(F,S(24,CH.beijo),[{transform:T3(x,y,g,0),opacity:0},{transform:T3(x,y,g,1.250),opacity:1,offset:.15},{transform:T3(x,y,g,1),opacity:1,offset:.25},{transform:T3(x,y,g,1),opacity:1,offset:.75},{transform:T3(x,y-16,g,1),opacity:0}],{w:rnd(40,78),d:1900,at:i*130,e:'ease-out'})}},
 coelhos(F,W,H){for(let i=0;i<6;i++){const y=H-90-(i%3)*rnd(50,85),f=[],n=8,s=rnd(48,74);for(let j=0;j<=n*2;j++)f.push({transform:T3(-90+(W+180)*j/(n*2),y-(j%2?62:0),j%2?8:-6)});solta(F,EM['(coelha)'],f,{w:s,d:rnd(3000,4300),at:i*330,e:'linear'})}},
 borboletas(F,W,H){for(let i=0;i<14;i++){const c=GCOR[[0,2,3,6,8][i%5]],f=[];let x=rnd(0,W),y=H+40;const dx=rnd(-50,50);for(let j=0;j<=14;j++){f.push({transform:`translate(${x}px,${y}px) rotate(${rnd(-14,14)}deg) scaleX(${j%2?.35:1})`});x+=dx/3+rnd(-24,24);y-=(H+130)/14}solta(F,`<svg viewBox="0 0 24 24" fill="${c}">${CH.borb}</svg>`,f,{w:rnd(26,46),d:rnd(3600,5000),at:rnd(0,900),e:'linear'})}},
 estrelas(F,W,H){for(let i=0;i<16;i++){const x=rnd(-W*.2,W*.8),y=rnd(-60,H*.35);solta(F,'<svg viewBox="0 0 120 24"><path d="M0 12 96 10v4Z" fill="#ffe9a8" opacity=".55"/><path d="m104 1 3 8 9 .500-7 5.500 2.500 8.500-7.500-5-7.500 5L99 15l-7-5.500 9-.500Z" fill="#ffd84a"/></svg>',[{transform:T3(x,y,28,.6),opacity:0},{opacity:1,offset:.15},{transform:T3(x+W*.8,y+W*.42,28,1),opacity:0}],{w:rnd(90,150),d:rnd(1100,1800),at:i*190,e:'ease-in'})}},
 fogos(F,W,H){for(let b=0;b<6;b++){const x=rnd(W*.15,W*.85),y=rnd(H*.12,H*.5),c=GCOR[[0,3,4,6,8,2][b]],t=b*650;solta(F,`<svg viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" fill="${c}"/></svg>`,[{transform:T3(x,H),opacity:1},{transform:T3(x,y),opacity:1}],{w:8,d:600,at:t,e:'ease-out'});for(let i=0;i<18;i++){const a=i*Math.PI/9,q=rnd(60,105);solta(F,`<svg viewBox="0 0 8 8"><circle cx="4" cy="4" r="3.600" fill="${i%3?c:'#fff'}"/></svg>`,[{transform:T3(x,y),opacity:0},{transform:T3(x,y),opacity:1,offset:.02},{transform:T3(x+Math.cos(a)*q,y+Math.sin(a)*q),opacity:1,offset:.55},{transform:T3(x+Math.cos(a)*q*1.100,y+Math.sin(a)*q+48,0,.3),opacity:0}],{w:9,d:1400,at:t+600,e:'ease-out'})}}},
 bolhas(F,W,H){for(let i=0;i<26;i++){const x=rnd(0,W),s=rnd(16,66);solta(F,S(24,CH.bolha),[{transform:T3(x,H+70)},{transform:T3(x+rnd(-50,50),H*.5),offset:.5},{transform:T3(x+rnd(-70,70),-80)}],{w:s,d:rnd(2600,4600),at:rnd(0,1300),e:'linear'})}},
 globo(F,W,H){for(let i=0;i<22;i++){const c=GCOR[[0,3,4,6,8][i%5]],x=rnd(0,W),y=rnd(0,H);solta(F,`<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="11" ry="8" fill="${c}" opacity=".55"/></svg>`,[{transform:T3(x,y),opacity:0},{opacity:1,offset:.2},{transform:T3(x+rnd(-160,160),y+rnd(-80,80)),opacity:1,offset:.8},{transform:T3(x+rnd(-200,200),y),opacity:0}],{w:rnd(24,54),d:4000,at:350,e:'ease-in-out'})}
  let l='';for(let r1=0;r1<9;r1++)for(let q=0;q<9;q++)l+=`<rect x="${q*12-4}" y="${r1*12-4}" width="11" height="11" fill="${['#f4f7ff','#aeb9d6','#d8c1ff','#ffd0e6','#8f9cc0'][(q*3+r1*2)%5]}"/>`;solta(F,`<svg viewBox="0 0 100 160"><defs><clipPath id="gl"><circle cx="50" cy="108" r="48"/></clipPath></defs><path d="M50 0v62" stroke="#ccc" stroke-width="2"/><g clip-path="url(#gl)" transform="translate(0 0)"><rect y="60" width="100" height="100" fill="#59658a"/><g transform="translate(0 60)">${l}</g></g><circle cx="34" cy="88" r="12" fill="#fff" opacity=".55"/></svg>`,[{transform:T3(W/2-55,-190)},{transform:T3(W/2-55,-8),offset:.16},{transform:T3(W/2-55,-8,3),offset:.4},{transform:T3(W/2-55,-8,-3),offset:.62},{transform:T3(W/2-55,-8),offset:.85},{transform:T3(W/2-55,-190)}],{w:110,d:4300,e:'ease-in-out'})},
 risada(F,W,H){const x=W/2-85,y=H/2-110,f=[{transform:T3(x,y,0,0)}];for(let i=0;i<14;i++)f.push({transform:T3(x,y+(i%2?-22:8),i%2?-9:9,1)});f.push({transform:T3(x,y,0,0)});solta(F,face('<path d="M5 9l4 1.500L5 12M19 9l-4 1.500 4 1.500" fill="none" stroke="#222" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 13.500h12q-.500 7-6 7t-6-7Z" fill="#7a1f1f"/><path d="M8.500 19q3.500-2 7 0-1.500 1.500-3.500 1.500T8.500 19Z" fill="#f0567a"/>'),f,{w:170,d:2800,e:'linear'});for(let i=0;i<12;i++){const a=rnd(20,W-60),b=rnd(20,H-60);solta(F,'<b style="position:absolute;color:#ffe14d;-webkit-text-stroke:1px #a96f00">HA</b>',[{transform:T3(a,b,rnd(-20,20),0)},{transform:T3(a,b,rnd(-20,20),1),offset:.3},{transform:T3(a,b-30,rnd(-20,20),1),opacity:1,offset:.7},{transform:T3(a,b-50,0,1),opacity:0}],{fs:rnd(22,40),d:1100,at:300+i*170})}},
 partido(F,W,H){const x=W/2-80,y=H/2-110,M='<path d="M11 21C3 14 2 9 3 6c1.500-4 6.500-4 8.500-.500L9.500 9.500l3.500 3-2.500 3.500Z" fill="#e8264f"/>',N2='<path d="M11 21C21 14 22 9 21 6c-1.500-4-7-4-9.500-.500L9.500 9.500l3.500 3-2.500 3.500Z" fill="#c9163f"/>';[[M,-1],[N2,1]].forEach(([d,l])=>solta(F,S(24,d),[{transform:T3(x,y,0,0)},{transform:T3(x,y,0,1.150),offset:.15},{transform:T3(x,y,0,1),offset:.3},{transform:T3(x,y,0,1),offset:.42},{transform:T3(x+l*26,y+8,l*14,1),opacity:1,offset:.55},{transform:T3(x+l*110,H+60,l*70,1),opacity:.8}],{w:160,d:3200}))},
 fantasma(F,W,H){for(let i=0;i<3;i++){const e=i%2,f=[],n=10,y=H*(.2+i*.22);for(let j=0;j<=n;j++){const q=j/n;f.push({transform:T3((e?1-q:q)*(W+200)-110,y+Math.sin(q*9)*38,Math.sin(q*9)*9),opacity:j===0||j===n?0:.95})}solta(F,S(24,CH.fant),f,{w:[120,86,100][i],d:4300,at:i*500,e:'linear'})}},
 foguete(F,W,H){const x=W/2-60;for(let i=0;i<24;i++){const a=x+60+rnd(-26,26);solta(F,'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#e9e4ea" opacity=".6"/></svg>',[{transform:T3(a-20,H-60,0,.2),opacity:0},{opacity:.8,offset:.2},{transform:T3(a-20+rnd(-130,130),H-20,0,2),opacity:0}],{w:40,d:1500,at:i*70,e:'ease-out'})}solta(F,S(24,CH.fog),[{transform:T3(x,H)},{transform:T3(x,H-140),offset:.2},{transform:T3(x-3,H-142),offset:.28},{transform:T3(x+3,H-140),offset:.36},{transform:T3(x,H-146),offset:.44},{transform:T3(x,-200)}],{w:120,d:3300})}};
CENA.flores=(F,W,H)=>CENA.cai(F,W,H,28,i=>i%3?EM['(flor)']:S(24,'<path d="M12 2c7 5 7 14 0 20C5 16 5 7 12 2Z" fill="#ffb3cc"/>'),18,46,220);CENA.neve=(F,W,H)=>CENA.cai(F,W,H,44,()=>S(24,CH.neve),10,30,180);CENA.notas=(F,W,H)=>{for(let i=0;i<20;i++){const x=rnd(0,W-40),c=GCOR[[0,3,4,6,8][i%5]];solta(F,EM['(nota)'].replace('#5b3fa8',c),[{transform:T3(x,H+50)},{transform:T3(x+40,H*.66,14),offset:.33},{transform:T3(x-30,H*.33,-14),offset:.66},{transform:T3(x+20,-60,10)}],{w:rnd(24,50),d:rnd(2600,4000),at:rnd(0,1300),e:'linear'})}};CENA.emojis=(F,W,H)=>{const L=[...EMJ.Carinhas.slice(0,20),...EMJ.Amor.slice(0,8),...EMJ.Rolê.slice(16,24)];for(let i=0;i<32;i++){const x=rnd(0,W-40);solta(F,`<b style="position:absolute">${L[Math.random()*L.length|0]}</b>`,[{transform:T3(x,-70)},{transform:T3(x+rnd(-60,60),H+60,rnd(-160,160))}],{fs:rnd(24,46),d:rnd(2000,3800),at:rnd(0,1200),e:'linear'})}};
/* cenas dos bonequinhos */
let cnT;const BON=window.CENAS||{};
Object.assign(FNOTE,{amizade:[[523,0,.12],[659,.12,.12],[784,.24,.2],[784,.9,.1],[1047,1,.25],[1047,2,.1],[1319,2.100,.3]],treta:[[196,0,.2],[185,.25,.2],[220,1,.12],[208,1.150,.12],[196,1.300,.3],[165,2.200,.5]],fofoca:[[880,0,.06],[740,.09,.06],[932,.18,.06],[784,.27,.06],[880,.36,.06],[587,1.100,.07],[784,1.200,.2],[932,2,.06],[740,2.090,.06],[880,2.180,.15]],cantada:[[440,0,.25],[554,.25,.25],[659,.5,.4],[880,1.100,.5],[831,1.700,.2],[880,1.950,.5]],fogo:[[880,0,.15],[660,.18,.15],[880,.36,.15],[660,.54,.15],[880,1.300,.15],[660,1.480,.15],[880,1.660,.15],[660,1.840,.15],[880,2.600,.15],[660,2.780,.3]],choro:[[587,0,.3],[554,.3,.3],[523,.6,.5],[587,1.500,.3],[554,1.800,.3],[494,2.100,.8]],banho:[[220,0,.1],[233,.1,.1],[220,.2,.1],[233,.3,.1],[220,.4,.2],[147,1.200,.4],[139,1.700,.6]],pensando:[[523,0,.12],[587,.35,.12],[659,.7,.25],[523,1.600,.12],[587,1.950,.12],[784,2.300,.4]],danca:[[523,0,.1],[523,.2,.1],[659,.4,.1],[784,.6,.2],[659,1,.1],[784,1.200,.3],[880,1.700,.1],[784,1.900,.1],[1047,2.100,.4]]});
Object.keys(BON).forEach(k=>CENA[k]=F=>{clearTimeout(cnT);F.innerHTML=`<div class="cn"><svg viewBox="0 0 200 172" aria-hidden="true">${BON[k]}</svg></div>`;const e=F.firstChild;cnT=setTimeout(()=>{e.classList.add('sai');cnT=setTimeout(()=>e.remove(),320)},4200)});
function scene(k){const nt=FNOTE[k];nt?beep(nt,'triangle'):snd.fx();if(still||!FX[k])return;const F=$('fx'),W=F.clientWidth,H=F.clientHeight;F.innerHTML='';if(CENA[k])return CENA[k](F,W,H);
  if(k==='ovni'){F.innerHTML=S(120,'<path d="M42 62 22 120h76L78 62Z" fill="#fff59a" opacity=".6"/><ellipse cx="60" cy="42" rx="24" ry="24" fill="#a8f0f5"/><circle cx="60" cy="36" r="9" fill="#5cb531"/><circle cx="57" cy="35" r="2"/><circle cx="64" cy="35" r="2"/><ellipse cx="60" cy="54" rx="54" ry="15" fill="#7b86a8"/><ellipse cx="60" cy="50" rx="46" ry="9" fill="#b9c2dc"/><g fill="#e2530b"><circle cx="24" cy="55" r="4"/><circle cx="48" cy="62" r="4"/><circle cx="72" cy="62" r="4"/><circle cx="96" cy="55" r="4"/></g>');const e=F.firstChild;e.style.width='190px';
    e.animate([{transform:'translate(-200px,40px) rotate(12deg)'},{transform:`translate(${W/2-95}px,${H/3}px) rotate(-6deg)`,offset:.35},{transform:`translate(${W/2-95}px,${H/3+24}px) rotate(6deg)`,offset:.65},{transform:`translate(${W+40}px,-60px) rotate(-18deg)`}],{duration:3600,easing:'ease-in-out',fill:'both'}).onfinish=()=>e.remove();return}
  for(let i=0;i<34;i++){const h=k==='coracoes',s=h?22+Math.random()*40:12+Math.random()*10,c=['#e2530b','#0b93a8','#ffc21a','#f4487a','#5b3fa8'][i%5];F.insertAdjacentHTML('beforeend',S(24,h?HEART:`<rect x="3" y="7" width="18" height="10" fill="${c}"/>`));const e=F.lastChild,x=Math.random()*W;e.style.width=s+'px';
    e.animate([{transform:`translate(${x}px,-70px) rotate(0)`},{transform:`translate(${x+Math.random()*120-60}px,${H+70}px) rotate(${h?40:720}deg)`}],{duration:1900+Math.random()*1800,delay:Math.random()*900,easing:'ease-in',fill:'both'}).onfinish=()=>e.remove()}}
function toast(c,html){if(!store.get('janelinha',true))return;const b=document.createElement('div'),f=()=>{clearTimeout(t);b.classList.add('bye');setTimeout(()=>b.remove(),still?0:260)},abre=()=>{f();if(special(c)||friend(c)){go(c);return true}openAdd()};b.className='pp';b.setAttribute('role','status');
  b.innerHTML=`<div class="ph"><img src="toy-192.png" alt=""><span>/bunny</span><button type="button" class="px" aria-label="Fechar aviso">${S(12,'<path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')}</button></div><button type="button" class="pb"><span class="pic ${stat(c)}">${pic(who(c))}</span><span>${html}</span></button>${c===BOT||!friend(c)&&c!==ALL&&!isG(c)?'':'<button type="button" class="po">Opções</button>'}`;
  b.querySelector('.px').onclick=f;b.querySelector('.pb').onclick=abre;const o=b.querySelector('.po');if(o)o.onclick=()=>{if(abre()&&$('opts').hidden)setTimeout(()=>pop('opts'),60)};
  $('toasts').append(b);const l=[...$('toasts').children].filter(x=>!x.id&&!x.classList.contains('bye'));if(l.length>(innerWidth>719?5:2))l[0].remove();let t=setTimeout(f,innerWidth>719?7000:4500);b.onpointerenter=()=>clearTimeout(t);b.onpointerleave=()=>{clearTimeout(t);t=setTimeout(f,3000)}}
function arrive(c,m){const men=(isG(c)||c===ALL)&&menMim(m);if(mine(m)||!vis(c,m)||quiet(c)&&!(men&&st!=='bz'))return;const n=N(who(m.a));
  if(m.k==='n'){if(!seen(c)&&c!==open)go(c);shake()}
  else if(m.k==='w'){if(open===c)scene(m.x);else{snd.msg();toast(c,`${n} mandou uma cena`)}}
  else{snd.msg();if(!seen(c))toast(c,(isG(c)?`<small>${esc(who(c).nick)}</small><br>`:'')+(gid(m.x)?`${n} mandou um GIF`:fid(m.x)?`${n} mandou uma figurinha`:foto(m.x)?`${n} mandou uma foto`:jogoDe(m.x)?(jogoDe(m.x)==='velha'?`${n} chamou para o jogo da velha`:`${n} escolheu uma palavra. Salve os balões!`):enqDe(m.x)?`${n} abriu uma enquete`:coberta(m)?`<b>${n} diz:</b><br>Mensagem coberta`:`<b>${n} ${men?'mencionou você:':'diz:'}</b><br>${rich(menT(m.x).slice(0,80))}`))}}

/* ---------- sending ---------- */
function put(c,m){get(c).set(m.i,m);if(c===BOT)return botReply(m);push(c,m)}
async function push(c,m){delete m.bad;
  const {error}=await sb.from('mensagens').insert({id:m.i,de:me,para:c===ALL||isG(c)?null:c,...(isG(c)?{grupo:c.slice(2)}:{}),tipo:m.k,texto:m.x,...(m.r?{resposta:m.r}:{})});
  if(error?.message==='palavra'){get(c).delete(m.i);if(open===c&&!$('txt').value){$('txt').value=menT(m.x);cresce()}$('nao').hidden=false;drawLog();paint()}else if(error?.message==='rapido'){m.bad=true;say('Calma! Foram muitas mensagens em pouco tempo. Espere um minuto e tente de novo.')}else if(error?.code==='42501'){m.bad=true;conta();say(c===ALL?'Você não está mais nesta sala.':isG(c)?'Você não faz mais parte desse grupo.':'Vocês precisam ser amigos para conversar. Mande um pedido de amizade.')}else if(error&&error.code!=='23505'){m.bad=true;say('Sem conexão com a turma. Sua mensagem ficou guardada para tentar de novo.')}else say('');drawLog()}
function emit(k,x=''){if(!open)return;if(open!==BOT&&!db)return say('Ainda sem conexão com a turma. Tente em instantes.');
  put(open,{i:uid(),t:Date.now(),k,x,a:eMeu(),r:k==='t'&&resp||''});if(k==='t'&&resp){resp='';drawRep()}typing(false);linha=null;drawLog(true);paint()}
function botReply(m){if(blk.has(BOT))return;const r=m.k==='n'?['n','']:m.k==='w'?['w',Object.keys(FX)[Math.random()*Object.keys(FX).length|0]]:['t',/oi|olá|ola/i.test(m.x)?'Oi! Tenta me chamar a atenção :P':`Recebi "${m.x.slice(0,120)}" ;) Agora me manda uma cena!`];if(gid(m.x))r[1]='Adorei esse GIF :D';if(fid(m.x))r[1]='Que figurinha linda! (L)';if(foto(m.x))r[1]='Que foto linda! (\'.\')';
  botTy=true;paint();setTimeout(()=>{botTy=false;const g={i:'b'+Date.now(),t:Date.now(),k:r[0],x:r[1],a:BOT};get(BOT).set(g.i,g);arrive(BOT,g);drawLog();paint()},1300)}
let tt,isTy=false;function typing(on){clearTimeout(tt);const w=!!on&&st!=='off'&&!!open&&open!==BOT;if(w!==isTy){isTy=w;dm?.send({type:'broadcast',event:'ty',payload:{id:me,on:w}})}if(w)tt=setTimeout(()=>typing(false),3500)}
let dT;const dita=(c,x)=>{if(typeof x?.id!=='string')return;clearTimeout(grpTy.get(x.id)?.t);if(x.on===true)grpTy.set(x.id,{c,t:setTimeout(()=>{grpTy.delete(x.id);drawTy()},5000)});else grpTy.delete(x.id);drawTy()};
function joinDm(){if(dm){sb.removeChannel(dm);dm=null}dmTy=false;isTy=false;if(!db||!open||open===BOT)return;if(open===ALL){if(naSala())dm=sb.channel('sala',{config:{private:true}}).on('broadcast',{event:'ty'},({payload})=>dita(ALL,payload)).subscribe();return}
  if(isG(open)){const c=open;if(grs.has(c))dm=sb.channel('grupo:'+c.slice(2),{config:{private:true}}).on('broadcast',{event:'ty'},({payload})=>dita(c,payload)).subscribe();return}
  dm=sb.channel('dm:'+[me,open].sort().join(':'),{config:{private:true}}).on('broadcast',{event:'ty'},({payload})=>{dmTy=payload?.on===true;clearTimeout(dT);if(dmTy)dT=setTimeout(()=>{dmTy=false;drawTy()},5000);drawTy()});dm.subscribe()}

/* ---------- connecting ---------- */
const say=t=>{$('note').textContent=t;$('note').hidden=!t};
/* moods do dia: ate 3, valem 24 horas */
const MOOD={"feliz": ["feliz", "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#ffd84f\"/><circle cx=\"8.700\" cy=\"10\" r=\"1.300\" fill=\"#3a0a1e\"/><circle cx=\"15.300\" cy=\"10\" r=\"1.300\" fill=\"#3a0a1e\"/><path d=\"M7.500 14c1.500 3.500 7.500 3.500 9 0\" fill=\"none\" stroke=\"#3a0a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"], "sexy": ["se sentindo sexy", "<path d=\"M2 11c3-5 6-6 8-4.500 1.200.8 2.800.8 4 0C16 5 19 6 22 11c-3 6-6.500 8-10 8S5 17 2 11Z\" fill=\"#ff3d7f\"/><path d=\"M2 11c4 .3 6-1 10-.2 4-.8 6 .5 10 .2-3 2.700-6.500 3.500-10 3.500S5 13.700 2 11Z\" fill=\"#fff\"/>"], "raiva": ["com raiva", "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#ff5a4a\"/><circle cx=\"8.700\" cy=\"10\" r=\"1.300\" fill=\"#3a0a1e\"/><circle cx=\"15.300\" cy=\"10\" r=\"1.300\" fill=\"#3a0a1e\"/><path d=\"M6 6.800l3.700 1.700M18 6.800l-3.700 1.700M8 17c2-2.600 6-2.600 8 0\" fill=\"none\" stroke=\"#3a0a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"], "amor": ["in love", "<path d=\"M12 20.500C4 15 2.500 11 3.500 7.700 4.700 4 9.500 3.700 12 7.500c2.500-3.800 7.300-3.500 8.500.200 1 3.300-.5 7.300-8.500 12.800Z\" fill=\"#ff5c9d\"/><path d=\"M7 7.500c-1 .7-1.300 2-1 3\" stroke=\"#fff\" stroke-width=\"1.800\" fill=\"none\" stroke-linecap=\"round\"/>"], "surto": ["surtando", "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#c79bff\"/><circle cx=\"8.500\" cy=\"10\" r=\"2.700\" fill=\"#fff\"/><circle cx=\"15.500\" cy=\"10\" r=\"2.700\" fill=\"#fff\"/><circle cx=\"9\" cy=\"10.300\" r=\"1\" fill=\"#3a0a1e\"/><circle cx=\"15\" cy=\"9.500\" r=\"1\" fill=\"#3a0a1e\"/><path d=\"M7 16.500l2-1.500 2 1.500 2-1.500 2 1.500 2-1.500\" fill=\"none\" stroke=\"#3a0a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"], "sono": ["com sono", "<path d=\"M19.500 15.500A9 9 0 1 1 10 3.500a7.200 7.200 0 0 0 9.500 12Z\" fill=\"#8fb4ff\"/><path d=\"M14.500 4h5l-5 5.500h5\" fill=\"none\" stroke=\"#5a7fe0\" stroke-width=\"1.800\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>"], "fome": ["com fome", "<path d=\"M12 21 3.500 6.500C8.500 3 15.500 3 20.500 6.500Z\" fill=\"#ffc34d\"/><path d=\"M3.500 6.500C8.500 3 15.500 3 20.500 6.500l-1.200 2C15 5.800 9 5.800 4.700 8.500Z\" fill=\"#d9772f\"/><circle cx=\"10\" cy=\"10.500\" r=\"1.800\" fill=\"#ff4d4d\"/><circle cx=\"14.200\" cy=\"11.500\" r=\"1.600\" fill=\"#ff4d4d\"/><circle cx=\"12\" cy=\"15.500\" r=\"1.400\" fill=\"#ff4d4d\"/>"], "fofoca": ["querendo fofoca", "<path d=\"M3 5.500h13v9H9l-4 3.500v-3.500H3Z\" fill=\"#ff86b0\"/><path d=\"M11 10h10v7.500h-1.500V21l-3.500-3.500h-5Z\" fill=\"#7fd4ff\"/><g fill=\"#fff\"><circle cx=\"13.500\" cy=\"13.700\" r=\"1\"/><circle cx=\"16\" cy=\"13.700\" r=\"1\"/><circle cx=\"18.500\" cy=\"13.700\" r=\"1\"/></g>"], "fossa": ["na fossa", "<path d=\"M12 20.500C4 15 2.500 11 3.500 7.700 4.700 4 9.500 3.700 12 7.500c2.500-3.800 7.300-3.500 8.500.200 1 3.300-.5 7.300-8.500 12.800Z\" fill=\"#7f8dd6\"/><path d=\"m12 7.500-2 4 3.500 2-2 5.500\" stroke=\"#fff\" stroke-width=\"1.700\" fill=\"none\" stroke-linejoin=\"round\"/>"], "boa": ["de boa", "<path d=\"M12 3c2.500 3 2.500 6.500 0 10-2.500-3.500-2.500-7 0-10Z\" fill=\"#ff9dc4\"/><path d=\"M4 8c4 0 7 2.500 8 8-5 .5-8-2.500-8-8ZM20 8c-4 0-7 2.500-8 8 5 .5 8-2.500 8-8Z\" fill=\"#ff6fa5\"/><path d=\"M4 16.500c3 3.500 13 3.500 16 0-3 1-13 1-16 0Z\" fill=\"#7bcf8f\"/>"], "diva": ["modo diva", "<path d=\"M3 8l4.500 4L12 5l4.500 7L21 8l-1.800 10.500H4.800Z\" fill=\"#ffd24d\"/><g fill=\"#ff5c9d\"><circle cx=\"12\" cy=\"14.500\" r=\"1.600\"/><circle cx=\"7.500\" cy=\"15\" r=\"1.200\"/><circle cx=\"16.500\" cy=\"15\" r=\"1.200\"/></g>"], "role": ["querendo rolê", "<circle cx=\"12\" cy=\"13\" r=\"8.500\" fill=\"#c9b8ff\"/><path d=\"M12 1v4M4 11h16M4 15.500h16M12 4.500c-4 4-4 13 0 17M12 4.500c4 4 4 13 0 17\" stroke=\"#7a5fd0\" stroke-width=\"1.300\" fill=\"none\"/><path d=\"M18.500 2l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200L15.500 5l2.200-.8Z\" fill=\"#fff\"/>"], "carente": ["carente", "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#ffb0cd\"/><ellipse cx=\"8.500\" cy=\"10.500\" rx=\"2.200\" ry=\"2.700\" fill=\"#3a0a1e\"/><ellipse cx=\"15.500\" cy=\"10.500\" rx=\"2.200\" ry=\"2.700\" fill=\"#3a0a1e\"/><circle cx=\"9.200\" cy=\"9.500\" r=\".9\" fill=\"#fff\"/><circle cx=\"16.200\" cy=\"9.500\" r=\".9\" fill=\"#fff\"/><path d=\"M10 16.500c1.200-1 2.800-1 4 0\" fill=\"none\" stroke=\"#3a0a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"], "saudade": ["com saudade", "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#9fd3ff\"/><circle cx=\"8.700\" cy=\"10\" r=\"1.300\" fill=\"#3a0a1e\"/><circle cx=\"15.300\" cy=\"10\" r=\"1.300\" fill=\"#3a0a1e\"/><path d=\"M9 16c2-1.500 4-1.500 6 0\" fill=\"none\" stroke=\"#3a0a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16.500 12c1.800 2.300 1.800 4.500 0 4.500s-1.800-2.200 0-4.500Z\" fill=\"#3b8cff\"/>"]};
const moodsDe=x=>x.moods&&x.mem&&Date.now()-x.mem<864e5?x.moods.split(','):[],pilula=(k,tag='span',x='')=>`<${tag} class="pil"${x}>${S(24,MOOD[k][1])}<b>${MOOD[k][0]}</b></${tag}>`;
const okP=d=>({bio:String(d.bio||'').slice(0,160),moods:String(d.moods||'').split(',').filter(k=>Object.hasOwn(MOOD,k)).slice(0,3).join(','),mem:Date.parse(d.mem)||0,capa:/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.jpg$/.test(d.capa)?d.capa:'',desde:Date.parse(d.desde)||0,nick:String(d.nick||'Sem nome').slice(0,60),msg:String(d.msg||'').slice(0,140),song:String(d.song||'').slice(0,100),nr:String(d.nr||'').slice(0,1000),sr:String(d.sr||'').slice(0,1600),av:d.av|0,col:d.col|0,img:typeof d.img==='string'?d.img:''});
let saved='';async function saveP(){store.set('som',{snd:P.snd});if(!db)return;const b={apelido:P.nick,frase:P.msg,apelido_estilo:P.nr||'',frase_estilo:P.sr||'',musica:P.song,avatar:P.av,cor:P.col,foto:P.img,bio:P.bio||'',moods:moodsDe(P).join(','),capa:P.capa||''},j=JSON.stringify(b);if(j===saved)return true;const {error}=await sb.from('perfis').update(b).eq('id',me);if(error?.message==='palavra'){const o=people.get(me);if(o)P={...P,...o};drawMe();drawLog();say('Seu perfil não foi salvo: tem uma palavra que não entra no /bunny.')}else if(error)say('Seu perfil não foi salvo. Tente de novo em instantes.');else{saved=j;return true}}
const fromP=d=>okP({nick:d.apelido,msg:d.frase,nr:d.apelido_estilo,sr:d.frase_estilo,song:d.musica,av:d.avatar,col:d.cor,img:d.foto,bio:d.bio,moods:d.moods,mem:d.mood_em,capa:d.capa,desde:d.criado_em});
let ready=false,tok='';sb.auth.onAuthStateChange((_,x)=>{tok=x?.access_token||''});
/* no celular, minimizar não derruba: o servidor guarda a conexão e uma notificação fixa mostra que está ligada */
const MOB=/Android|iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),apar=(()=>{let k=store.get('aparelho','');if(!/^[0-9a-f-]{36}$/.test(k)){k=crypto.randomUUID();store.set('aparelho',k)}return k})();
const API='https://htkodjpxxhhyaoqimdod.supabase.co/rest/v1/rpc/',CHAVE='sb_publishable_MFbqrsmMrb466YV31k3PXQ_e9v4-jEf';let mini0=false,indo=false;
const jaVai=(f,b)=>{if(tok)try{fetch(API+f,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:CHAVE,Authorization:'Bearer '+tok},body:JSON.stringify(b)}).catch(()=>{})}catch{}};
const ligada=async on=>{try{const g=await navigator.serviceWorker?.getRegistration();if(!g||!('Notification' in window)||Notification.permission!=='granted')return;
  if(on&&document.hidden)await g.showNotification('/bunny',{body:`Você continua ${LBL[st].toLowerCase()}. Toque para voltar.`,icon:'toy-192.png',badge:'selo.png',tag:'ligada',silent:true,requireInteraction:true,actions:[{action:'offline',title:'Ficar offline'}],data:{conversa:'',apar,u:API+'desligar_aparelho',k:CHAVE}});
  if(!on||!document.hidden)(await g.getNotifications({tag:'ligada'})).forEach(n=>n.close())}catch{}};
function minimiza(){if(!MOB||!db||indo||st==='off'||!store.get('minz',true)||!store.get('push',false))return;mini0=true;clearTimeout(idle);jaVai('minimizar',{p_aparelho:apar,p_sessao:sess,p_status:st});if(!iOS)ligada(true)}
async function voltou(){mini0=false;ligada(false);await beat();if(MOB&&!document.hidden)await sb.rpc('minimizar',{p_aparelho:apar,p_sessao:sess,p_status:null}).then(()=>{},()=>{})}
const beat=()=>mini0&&document.hidden?null:db&&navigator.onLine!==false?sb.rpc('bater',{p_sessao:sess,p_status:st}).then(r=>{if(r?.error?.code==='42501')conta()},()=>{}):null,setSt=()=>{const b=beat();spLoop(400);return b};
const setPres=(id,s)=>{if(LBL[s]&&s!=='off')live.set(id,{st:s});else live.delete(id)};
const setAmz=d=>{const o=d.a===me?d.b:d.a;amz.set(o,{estado:d.estado,de:d.de});return o};
async function syncPres(){const {data,error}=await sb.from('presenca').select('*').limit(500);if(!error){live.clear();data.forEach(d=>setPres(d.id,d.status));paint()}}
async function syncT(id){const {data}=await sb.from('tocando').select('*').limit(500);const d=data?.find(x=>x.id===id);if(d){setT(d);paint()}}
let grT;const reGr=()=>{clearTimeout(grT);grT=setTimeout(async()=>{const tinha=new Set(grs.keys());if(!await syncSoc())return;let novo=false;for(const c of grs.keys())if(!tinha.has(c)){novo=true;if(grs.get(c).dona!==me&&!quiet(c)){snd.in();toast(c,`<b>${N(who(c))}</b><br>você entrou neste grupo`)}}
  if(novo||[...grs.values()].some(g=>[...g.m].some(i=>!people.has(i))))await sync();[...tinha].forEach(c=>{if(!grs.has(c)&&tabs.includes(c))shut(c)});if($('gd').open)$('gd').dataset.g&&!grs.has($('gd').dataset.g)?$('gd').close():0;drawLog();paint()},250)};
let orgT;const saveOrg=()=>{store.set('org',org);paint();if(!db)return;clearTimeout(orgT);orgT=setTimeout(async()=>{const {error}=await sb.from('organizacao').upsert({quem:me,dados:org});if(error)say('A organização da lista não foi salva. Tente de novo.')},500)};
const okOrg=d=>({gol:d?.gol!==false,cob:d?.cob!==false,pal:Array.isArray(d?.pal)?d.pal.filter(x=>typeof x==='string').map(x=>x.slice(0,40)).slice(0,100):[],fav:Array.isArray(d?.fav)?d.fav.filter(x=>typeof x==='string').slice(0,300):[],cats:Array.isArray(d?.cats)?d.cats.filter(k=>k&&typeof k.id==='string'&&typeof k.n==='string').map(k=>({id:k.id,n:k.n.slice(0,24),cor:(k.cor|0)%12})).slice(0,20):[],cat:d?.cat&&typeof d.cat==='object'?Object.fromEntries(Object.entries(d.cat).filter(([,v])=>typeof v==='string')):{},modo:d?.modo==='categoria'?'categoria':'status',fech:Array.isArray(d?.fech)?d.fech.filter(x=>typeof x==='string').slice(0,40):[]});
async function syncSoc(){const R=await Promise.all(['amizades','bloqueios','silenciados','presenca','grupos','grupo_membros','organizacao','tocando','sala'].map(t=>sb.from(t).select('*').limit(1000)));if(R.some(x=>x.error))return false;
  amz.clear();R[0].data.forEach(setAmz);blk.clear();R[1].data.forEach(d=>blk.add(d.alvo));mut.clear();R[2].data.forEach(d=>mut.add(d.alvo));{const q=store.get('robo',{});if(cuida&&q.b)blk.add(BOT);if(cuida&&q.m)mut.add(BOT)}live.clear();R[3].data.forEach(d=>setPres(d.id,d.status));sala.clear();R[8].data.forEach(d=>d.ativo&&sala.add(d.pessoa));if(db&&!naSala()&&tabs.includes(ALL))setTimeout(()=>shut(ALL));toca.clear();R[7].data.forEach(setT);grs.clear();R[4].data.forEach(g=>grs.set('g:'+g.id,{nome:String(g.nome),cor:g.cor|0,dona:g.dona,m:new Set()}));R[5].data.forEach(x=>{if(x.ativo)grs.get('g:'+x.grupo)?.m.add(x.pessoa)});if(R[6].data[0]&&!orgT){org=okOrg(R[6].data[0].dados);guardaPal()}return true}
const place=d=>d.grupo?'g:'+d.grupo:d.para===null?ALL:d.de===me?d.para:d.de;
const toM=d=>({i:d.id,t:Date.parse(d.criado_em)||Date.now(),k:String(d.tipo),x:String(d.texto),a:d.de,r:d.resposta||'',d:!!d.apagada});
async function sync(){
  const [p,m,soc,rc,jj,pp,ee,vv]=await Promise.all([sb.from('perfis').select('*').limit(500),sb.from('mensagens').select('*').order('criado_em',{ascending:false}).limit(500),syncSoc(),sb.from('reacoes').select('*').order('mudou_em',{ascending:false}).limit(1000),sb.from('jogos').select('*').order('mudou_em',{ascending:false}).limit(200),sb.from('coelhinhas').select('*').limit(300),sb.from('enquetes').select('*').order('mudou_em',{ascending:false}).limit(200),sb.from('votos').select('*').order('mudou_em',{ascending:false}).limit(1000)]);
  if(!soc||p.error||m.error)return false;
  people.clear();p.data.forEach(d=>people.set(d.id,fromP(d)));rostos();
  m.data.forEach(d=>get(place(d)).set(d.id,toM(d)));if(!rc.error)rc.data.forEach(setR);if(!jj.error)jj.data.forEach(d=>jg.set(d.id,d));if(!pp.error)pp.data.forEach(d=>pets.set(petC(d),d));if(!ee.error)ee.data.forEach(d=>eqs.set(d.id,d));if(!vv.error)vv.data.forEach(poeV);
  return true}
/* rosto dos amigos guardado no aparelho, para a notificação mostrar quem é */
const rosto=new Map();let roT;const rostos=()=>{clearTimeout(roT);roT=setTimeout(async()=>{try{const C=await caches.open('rostos-v1');for(const [i,p] of people){if(i===me||!friend(i))continue;const k=p.img||'av'+p.av;if(rosto.get(i)===k)continue;
    const im=new Image(),u=p.img&&pic(p).startsWith('<img')?p.img:URL.createObjectURL(new Blob([pic(p).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" ')],{type:'image/svg+xml'}));im.src=u;await im.decode();const c=document.createElement('canvas');c.width=c.height=128;c.getContext('2d').drawImage(im,0,0,128,128);if(!p.img)URL.revokeObjectURL(u);
    const b=await new Promise(f=>c.toBlob(f,'image/png'));if(b){await C.put('rosto/'+i,new Response(b));rosto.set(i,k)}}}catch{}},1500)};
let trying;async function connect(){
  clearTimeout(trying);if(!await sync()){say('Sem internet no momento. Tentando de novo…');trying=setTimeout(connect,5000);return}
  const mineP=people.get(me);
  if(!mineP){const {data:x,error:y}=await sb.rpc('minha_conta');if(y){trying=setTimeout(connect,5000);return}if(x?.suspensa)return suspende(x.suspensa);await sb.auth.signOut();location.reload();return}
  P={...P,...mineP};db=sb;say('');drawMe();drawLog(true);paint();
  await sb.realtime.setAuth();let first=true;
  room=sb.channel('turma',{config:{private:true}});
  room.on('postgres_changes',{event:'INSERT',schema:'public',table:'mensagens'},({new:d})=>{const c=place(d),m=toM(d),had=get(c).has(m.i);get(c).set(m.i,m);if(!had)arrive(c,m);drawLog();paint()})
   .on('postgres_changes',{event:'UPDATE',schema:'public',table:'mensagens'},({new:d})=>{if(!d.id)return;const c=place(d);esquece(get(c).get(d.id));get(c).set(d.id,toM(d));drawLog();paint()})
   .on('postgres_changes',{event:'*',schema:'public',table:'reacoes'},({eventType,new:d})=>{if(eventType==='DELETE'||!d.mensagem)return;setR(d);drawLog()})
   .on('postgres_changes',{event:'*',schema:'public',table:'jogos'},({eventType,new:d})=>{if(eventType!=='DELETE'&&d.id)chegaJ(d)})
   .on('postgres_changes',{event:'*',schema:'public',table:'enquetes'},({eventType,new:d})=>{if(eventType!=='DELETE'&&d.id){eqs.set(d.id,d);drawLog();paint()}})
   .on('postgres_changes',{event:'*',schema:'public',table:'votos'},({eventType,new:d})=>{if(eventType!=='DELETE'&&d.enquete&&poeV(d)){drawLog();if(vtA===d.enquete)drawVt()}})
   .on('postgres_changes',{event:'*',schema:'public',table:'coelhinhas'},({eventType,new:d})=>{if(eventType!=='DELETE'&&d.chave)chegaPet(d)})
   .on('postgres_changes',{event:'*',schema:'public',table:'perfis'},({eventType,new:d,old})=>{if(eventType==='DELETE')people.delete(old.id);else people.set(d.id,fromP(d));if($('pe').open)drawPe();rostos();drawLog();paint()})
   .on('postgres_changes',{event:'*',schema:'public',table:'presenca'},({eventType,new:d})=>{if(eventType==='DELETE'||!d.id||d.id===me)return;const was=live.has(d.id);setPres(d.id,d.status);if(!was&&live.has(d.id))syncT(d.id);
     if(!was&&(d.status==='on'||d.status==='aw')&&friend(d.id)&&!blk.has(d.id)&&!quiet(d.id)){snd.in();toast(d.id,`<b>${N(who(d.id))}</b><br>acabou de entrar`)}paint()})
   .on('postgres_changes',{event:'*',schema:'public',table:'amizades'},async({eventType,new:d})=>{if(eventType==='DELETE'||!d.a)return;const o=d.a===me?d.b:d.a,was=amz.get(o)?.estado;setAmz(d);
     if(!people.has(o))await sync();
     if(d.estado==='pedido'&&d.de!==me&&!blk.has(o)&&was!=='pedido'&&st!=='bz'){snd.msg();toast(o,`<b>${N(who(o))}</b><br>quer ser seu contato`)}
     if(d.estado==='aceita'&&was!=='aceita'){if(d.de===me&&st!=='bz'){snd.in();toast(o,`<b>${N(who(o))}</b><br>agora está na sua lista`)}syncPres();if(open===o)joinDm()}
     if(d.estado==='nenhuma'){live.delete(o);if(tabs.includes(o))shut(o)}paint()})
   .on('postgres_changes',{event:'*',schema:'public',table:'tocando'},({eventType,new:d})=>{if(eventType==='DELETE'||!d.id||d.id===me)return;setT(d);paint()})
   .on('postgres_changes',{event:'*',schema:'public',table:'sala'},({eventType,new:d})=>{if(eventType==='DELETE'||!d.pessoa||d.pessoa===me)return;d.ativo?sala.add(d.pessoa):sala.delete(d.pessoa);if(d.ativo&&!people.has(d.pessoa))sync().then(paint);paint()})
   .on('postgres_changes',{event:'*',schema:'public',table:'grupos'},()=>reGr())
   .on('postgres_changes',{event:'*',schema:'public',table:'grupo_membros'},()=>reGr())
   .subscribe(async s=>{ready=s==='SUBSCRIBED';if(ready){say('');if(first&&!document.hidden)voltou();setSt();if(!first&&await sync()){drawLog();paint()}first=false}else if(s!=='CLOSED')say('Reconectando…')});
  setInterval(()=>{beat();syncPres()},60000);
  joinDm();goPush();pushCheck();conta();spIni();fimAbre(2200)}
/* ---------- Spotify ---------- */
// O Client ID é público. A autorização de cada pessoa fica só no aparelho dela.
const SPID='78b9228365cd4d79b8f4b0a2315b2287',spR=location.origin+'/';
let spT,spBusy=false,spUlt='',spMsg='',spVem=null;
{const q=new URLSearchParams(location.search);if(q.has('state')&&(q.has('code')||q.has('error'))){spVem={c:q.get('code'),s:q.get('state')};history.replaceState(null,'',location.pathname)}}
const spK=()=>{const k=store.get('spotify',null);return k&&k.u===me&&k.r?k:null};
const spTxt=()=>{const on=!!spK();$('spW').hidden=!SPID;$('spB').textContent=on?'Desconectar do Spotify':'Conectar ao Spotify';$('spI').textContent=spMsg||(on?'Conectado. Seus amigos veem a música enquanto você aparece online. No invisível, ela some.':'Mostre sozinho a música que está tocando no seu Spotify.')};
const spPost=async b=>{const x=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:SPID,...b})});const d=await x.json().catch(()=>({}));if(!x.ok)throw Object.assign(new Error('spotify'),{fim:d.error==='invalid_grant'});return d};
const spGuarda=(d,r)=>store.set('spotify',{u:me,a:d.access_token,r:d.refresh_token||r,e:Date.now()+(d.expires_in||3600)*1000-60000});
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function spLiga(){const v=b64u(crypto.getRandomValues(new Uint8Array(48))),s=b64u(crypto.getRandomValues(new Uint8Array(16)));store.set('spotifyIda',{v,s,u:me});
  const h=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));location.assign('https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:SPID,response_type:'code',redirect_uri:spR,scope:'user-read-currently-playing',state:s,code_challenge_method:'S256',code_challenge:h}))}
async function spToca(t){const k=t?t.f:'';if(k===spUlt&&!t)return;const {error}=await sb.rpc('tocar',t?{p_faixa:t.f,p_nome:t.n,p_artista:t.a,p_capa:t.c||null}:{p_faixa:null});if(!error)spUlt=k;t?toca.set(me,t):toca.delete(me);drawMe();paint()}
async function spTira(){clearTimeout(spT);store.set('spotify',null);store.set('spotifyIda',null);spUlt='x';if(db)try{await spToca(null)}catch{}}
const spTok=()=>{const f=async()=>{const k=spK();if(!k)return'';if(k.e>Date.now())return k.a;try{const d=await spPost({grant_type:'refresh_token',refresh_token:k.r});if(!spK())return'';spGuarda(d,k.r);return d.access_token}catch(e){if(e.fim){await spTira();spMsg='A conexão com o Spotify venceu. Conecte de novo.';say(spMsg);setTimeout(()=>say(''),6000);spTxt()}throw e}};return navigator.locks?navigator.locks.request('bunny-spotify',f):f()};
function spLoop(ms){clearTimeout(spT);if(SPID&&db&&spK())spT=setTimeout(spOlha,ms)}
async function spOlha(){if(spBusy)return spLoop(3000);spBusy=true;let ms=30000;
  try{if(st==='off')await spToca(null);
    else{const a=await spTok();if(a){const x=await fetch('https://api.spotify.com/v1/me/player/currently-playing',{headers:{Authorization:'Bearer '+a}});
      if(x.status===429)ms=Math.max(60000,(+x.headers.get('Retry-After')||60)*1000);
      else if(x.status===401){const k=spK();if(k)store.set('spotify',{...k,e:0});ms=5000}
      else if(x.status===403){spMsg='O Spotify ainda não liberou a sua conta neste app. Peça para a dona do /bunny liberar o e-mail do seu Spotify.';spTxt();ms=300000}
      else if(x.status===204){spMsg='';await spToca(null)}
      else if(x.ok){spMsg='';const d=await x.json(),i=d.item;
        if(st!=='off'&&spK()&&d.is_playing&&i?.type==='track'&&/^[A-Za-z0-9]{22}$/.test(i.id||'')){await spToca({f:i.id,n:String(i.name).slice(0,200),a:(i.artists||[]).map(z=>z.name).join(', ').slice(0,200),c:([...(i.album?.images||[])].sort((p,q)=>p.width-q.width).find(z=>z.width>=200)?.url||'').match(/\/image\/([0-9a-f]{20,64})$/)?.[1]||''});
          const f=i.duration_ms-d.progress_ms+1500;if(f>0)ms=Math.min(ms,Math.max(3000,f))}
        else await spToca(null)}}}}catch{}
  spBusy=false;spLoop(ms)}
async function spIni(){spTxt();const v=spVem,i=store.get('spotifyIda',null);spVem=null;if(v){store.set('spotifyIda',null);
    if(v.c&&i&&i.s===v.s&&i.u===me)try{spGuarda(await spPost({grant_type:'authorization_code',code:v.c,redirect_uri:spR,code_verifier:i.v}));spMsg='';say('Spotify conectado!')}catch{say('Não consegui conectar ao Spotify. Tente de novo.')}
    else say('O Spotify não foi conectado.');
    setTimeout(()=>say(''),5000);spTxt()}
  spLoop(300)}
$('spB').onclick=async()=>{if(spK()){spMsg='';await spTira();spTxt()}else spLiga()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)spLoop(500)});

/* ---------- avisos com o app fechado ---------- */
const canPush='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),inst=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
const b64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const curSub=async()=>canPush?(await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription())||null:null;
let vapid;const getKey=async()=>vapid??=(await (await fetch('https://htkodjpxxhhyaoqimdod.supabase.co/functions/v1/avisar')).json()).chave;
async function pushOn(){
  if(!canPush)return iOS&&!inst?'No iPhone, primeiro adicione o /bunny à Tela de Início e abra pelo ícone.':'Este navegador não aceita avisos com o app fechado.';
  try{
    if(await Notification.requestPermission()!=='granted')return 'Os avisos estão bloqueados. Libere as notificações do /bunny nos ajustes do celular.';
    const key=b64(await getKey()),reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();
    if(s&&s.options.applicationServerKey&&String(new Uint8Array(s.options.applicationServerKey))!==String(key)){await s.unsubscribe();s=null}
    s??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
    const j=s.toJSON(),{error}=await sb.rpc('salvar_push',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});
    if(error)throw error;store.set('push',true);return ''
  }catch{return 'Não consegui ativar agora. Tente de novo em instantes.'}}
async function pushOff(){store.set('push',false);try{const s=await curSub();if(s){await sb.rpc('remover_push',{p_endpoint:s.endpoint});await s.unsubscribe()}}catch{}}
async function pushCheck(){const want=store.get('push',null);
  if(want&&canPush&&Notification.permission==='granted')return void pushOn();
  if(want!==null||store.get('pushAdiado',0)>Date.now()-6048e5)return;
  if(canPush&&Notification.permission!=='denied'){$('pushT').textContent='Quer receber as mensagens mesmo com o /bunny fechado?';$('push').hidden=false}
  else if(iOS&&!inst){$('pushT').textContent='Para receber avisos no iPhone, toque em Compartilhar, depois em Adicionar à Tela de Início, e abra pelo ícone.';$('pushB').hidden=true;$('push').hidden=false}}
$('pushB').onclick=async()=>{$('pushB').disabled=true;const m=await pushOn();$('pushB').disabled=false;$('push').hidden=!m;if(m)$('pushT').textContent=m;else if(cuida)toast(BOT,'<b>Avisos ligados!</b><br>Agora dá para fechar o app sem perder nada.');else say('Avisos ligados! Agora dá para fechar o app sem perder nada.')};
$('pushN').onclick=()=>{store.set('pushAdiado',Date.now());$('push').hidden=true};
$('ntfT').onclick=async()=>{const {data,error}=await sb.rpc('testar_aviso');$('ntfM').textContent=error?'Não consegui agora. Tente de novo.':data==='sem_avisos'?'Ligue os avisos primeiro.':data==='espere'?'Espere uns segundos e toque de novo.':'Bloqueie o celular agora. O aviso chega em 10 segundos. Se não aparecer, libere as notificações do /bunny na tela de bloqueio, nas configurações do celular.'};
$('cpl').onchange=e=>{store.set('capaLista',e.target.checked);drawCp()};
$('jnl').onchange=e=>store.set('janelinha',e.target.checked);
$('mz').onchange=e=>store.set('minz',e.target.checked);
$('ntf').onchange=async e=>{const on=e.target.checked;soMeu();$('ntfM').textContent=on?'Ativando…':'';if(on){const m=await pushOn();$('ntfM').textContent=m||'Avisos ligados neste aparelho.';if(m){e.target.checked=false;soMeu()}else $('push').hidden=true}else await pushOff()};
let goTo=location.hash.startsWith('#c-')?decodeURIComponent(location.hash.slice(3)):'';
const goPush=()=>{if(goTo&&db&&(goTo===ALL&&naSala()||goTo===BOT&&cuida||grs.has(goTo)||friend(goTo)))go(goTo);if(db)goTo=''};
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(typeof e.data?.abrir==='string'){goTo=e.data.abrir;goPush()}});
try{const r=JSON.parse(sessionStorage.getItem('volta'));sessionStorage.removeItem('volta');if(r){Object.assign(drafts,r.d);goTo||=r.o||''}}catch{}
const cvL=location.hash.match(/^#convite-([A-Za-z0-9]{10})$/)?.[1]||'';
if(location.hash)history.replaceState(null,'',location.pathname);

/* abertura: a coelhinha no fundo cromado enquanto a lista carrega */
/* coelhinha: aparece parada na hora e comeca a se mexer quando a animacao termina de chegar */
if(!still){const q=new Image();q.src='coelhinha-hd.webp';q.decode().then(()=>document.querySelectorAll('.toy img').forEach(x=>x.src=q.src)).catch(()=>{})}
const t0=performance.now();let abriu=false;function fimAbre(min){if(abriu)return;abriu=true;setTimeout(()=>{const a=$('abre');a.classList.add('vai');setTimeout(()=>a.remove(),still?0:480)},Math.max(0,min-(performance.now()-t0)))}
$('abre').onclick=()=>fimAbre(0);setTimeout(()=>fimAbre(0),5000);
function start(){if(started)return;started=true;$('login').hidden=true;$('app').hidden=false;drawMe();if(innerWidth>719){const t=tabs.at(-1);if(t&&special(t))go(t);else if(cuida)go(BOT)}drawList();connect()}
async function enter(){const {data}=await sb.auth.getSession();if(!data.session){fimAbre(1100);return false}me=data.session.user.id;start();return true}

/* ---------- controls ---------- */
let novo=false,rec=false;const mode=(n,q=false)=>{novo=n;rec=q;$('recF').hidden=!q;$('recC').required=q;$('fg').hidden=n||q;$('pwL').textContent=q?'Nova senha':'Senha';$('new').hidden=!n;$('stw').hidden=n||q;$('inv').required=$('nick0').required=$('ac18').required=$('acRe').required=n;$('acW').hidden=!n;$('pw').autocomplete=n||q?'new-password':'current-password';$('goB').textContent=n?'Criar minha conta':q?'Trocar senha e entrar':'Entrar';$('sw').textContent=n?'Já tenho conta':q?'Voltar':'Tenho um convite';$('err').textContent=''};
$('sw').onclick=()=>{mode(!novo&&!rec);$('login').scrollTop=0};$('fg').onclick=()=>mode(false,true);
const ERR={apelido:'Esse apelido tem uma palavra que não entra no /bunny. Escolha outro.',fora:'Esse e-mail não pode mais entrar no /bunny.',convite:'Esse convite não existe, já acabou ou venceu. Confira o código.',email:'Já existe uma conta com esse e-mail. Toque em "Já tenho conta".',senha:'Escolha uma senha mais forte, com pelo menos 8 caracteres.',dados:'Confira o e-mail e o apelido.',codigo:'E-mail ou código de recuperação não conferem. O código só vale uma vez.'};
$('enter').onsubmit=async e=>{e.preventDefault();const b=$('goB'),email=$('mail').value.trim(),password=$('pw').value;
  try{ac=new (window.AudioContext||webkitAudioContext)();ac.resume()}catch{}
  b.disabled=true;$('err').textContent='';let msg='';
  try{
    if(novo){const {error}=await sb.functions.invoke('cadastro',{body:{email,senha:password,apelido:$('nick0').value.trim(),maior:$('ac18').checked,regras:$('acRe').checked,convite:$('inv').value.replace(/\W/g,'')}});
      if(error){let k='';try{k=(await error.context.json()).erro}catch{}msg=ERR[k]||'Não consegui criar a conta agora. Tente de novo em instantes.'}}
    if(rec){const {error}=await sb.functions.invoke('nova-senha',{body:{email,senha:password,codigo:$('recC').value}});if(error){let k='';try{k=(await error.context.json()).erro}catch{}msg=ERR[k]||'Não consegui trocar a senha agora. Tente de novo em instantes.'}}
    if(!msg){const {error}=await sb.auth.signInWithPassword({email,password});if(error)msg=error.code==='invalid_credentials'?'E-mail ou senha não conferem.':'Não consegui entrar agora. Tente de novo em instantes.'}
    if(!msg){st=$('st0').value;$('pw').value='';if(await enter())snd.in()}
  }catch{msg='Sem conexão. Confira sua internet.'}
  b.disabled=false;$('err').textContent=msg};
const sairConta=async()=>{await spTira();await pushOff();store.set('push',null);store.set('abas',[]);store.set('cuida',false);try{await caches.delete('figurinhas-v1');await caches.delete('fotos-v1');await caches.delete('rostos-v1');await caches.delete('protecao-v1')}catch{}if(db){await sb.rpc('minimizar',{p_aparelho:apar,p_sessao:sess,p_status:null}).then(()=>{},()=>{});await sb.rpc('bater',{p_sessao:sess,p_status:'off'}).then(()=>{},()=>{})}await sb.auth.signOut({scope:'local'});location.reload()};
$('out').onclick=()=>confirmar('Sair da sua conta neste aparelho? Suas conversas continuam salvas. Para voltar, é só entrar com o seu e-mail e a sua senha.','Sair',sairConta);
addEventListener('pointerdown',()=>{try{ac??=new (window.AudioContext||webkitAudioContext)();ac.state==='suspended'&&ac.resume()}catch{}});
$('filt').onclick=e=>{const b=e.target.closest('[data-fl]');if(b){filtro=b.dataset.fl;drawList()}};
$('buB').onclick=()=>{const on=$('ordW').hidden;$('ordW').hidden=!on;$('buB').setAttribute('aria-expanded',on);if(on)$('bus').focus();else{$('bus').value='';busca='';drawList()}};
$('bus').oninput=e=>{busca=e.target.value.trim();drawList()};
let ctx=null;const cur=()=>ctx||open;
$('oFav').onclick=()=>{pop();const c=cur();org.fav=eFav(c)?org.fav.filter(x=>x!==c):[...org.fav,c];saveOrg()};
/* categorias */
let catDe='',catCor=0;const cores=(el,v)=>$(el).innerHTML=GCOR.map((c,i)=>`<button type="button" class="kq ${i===v?'sel':''}" data-n="${i}" style="background:${c}" aria-label="Cor ${i+1}" aria-pressed="${i===v}"></button>`).join('');
function drawCat(){$('catT').textContent=`Onde guardar ${who(catDe).nick}?`;const a=org.cat[catDe];$('catL').innerHTML=org.cats.map(k=>`<div class="ask"><button type="button" class="ck" data-k="${esc(k.id)}" aria-pressed="${a===k.id}" style="--g:${GCOR[k.cor]}">${esc(k.n)}</button><button type="button" data-kd="${esc(k.id)}">Apagar</button></div>`).join('')+(a?'<button type="button" data-k="" style="width:100%">Tirar da categoria</button>':'');cores('catC',catCor)}
$('oCat').onclick=()=>{pop();catDe=cur();catCor=org.cats.length%12;$('catN').value='';drawCat();$('catD').showModal()};$('catX').onclick=()=>$('catD').close();
$('catC').onclick=e=>{const b=e.target.closest('[data-n]');if(b){catCor=+b.dataset.n;cores('catC',catCor)}};
const poeCat=k=>{if(k)org.cat[catDe]=k;else delete org.cat[catDe];if(k)filtro='c:'+k;saveOrg();$('catD').close()};
$('catL').onclick=e=>{const k=e.target.closest('[data-k]'),d=e.target.closest('[data-kd]');if(d){const id=d.dataset.kd;org.cats=org.cats.filter(x=>x.id!==id);Object.keys(org.cat).forEach(i=>{if(org.cat[i]===id)delete org.cat[i]});saveOrg();drawCat()}else if(k)poeCat(k.dataset.k)};
$('catF').onsubmit=e=>{e.preventDefault();const n=$('catN').value.trim();if(!n)return;let k=org.cats.find(x=>x.n.toLowerCase()===n.toLowerCase());if(!k){if(org.cats.length>=20)return;k={id:uid().slice(0,8),n:n.slice(0,24),cor:catCor};org.cats.push(k)}poeCat(k.id)};
/* grupos */
let gCor=0,gSel=new Set();const GE={palavra:'Esse nome tem uma palavra que não entra no /bunny.',limite:'Você já criou grupos demais.',cheio:'Um grupo aceita até 50 pessoas.'};
function drawGd(){const c=$('gd').dataset.g||'',g=grs.get(c),mand=!c||g?.dona===me,am=[...people.keys()].filter(friend).filter(i=>!blk.has(i)).sort(byNick),dentro=c?gente(c):[];
  $('gdT').textContent=c?(mand?'Editar grupo':'Participantes'):'Criar grupo';$('gdE').hidden=!mand;cores('gdC',gCor);
  const li=(i,on,trava)=>`<label class="gp"><input type="checkbox" data-gp="${esc(i)}" ${on?'checked':''} ${trava?'disabled':''}><span class="pic ${stat(i)}">${pic(who(i))}</span><span class="cut">${N(who(i))}</span>${i===g?.dona?'<small>criou o grupo</small>':''}</label>`;
  $('gdL').innerHTML=mand?[...new Set([...dentro.filter(i=>i!==me),...am])].map(i=>li(i,gSel.has(i))).join('')||'<p class="tip">Adicione amigos à sua lista primeiro. Depois dá para juntar todo mundo aqui.</p>':dentro.map(i=>`<div class="gp"><span class="pic ${i===me?st:stat(i)}">${pic(who(i))}</span><span class="cut">${N(who(i))}</span>${i===g?.dona?'<small>criou o grupo</small>':i===me?'<small>você</small>':''}</div>`).join('');
  $('gdS').hidden=!mand;$('gdS').textContent=c?'Salvar':'Criar grupo'}
const abreGd=c=>{const g=grs.get(c);$('gd').dataset.g=c||'';$('gdN').value=g?.nome||'';gCor=g?g.cor:Math.random()*10|0;gSel=new Set(c?gente(c).filter(i=>i!==me):[]);$('gdM').textContent='';drawGd();$('gd').showModal()};
$('gruB').onclick=()=>{if(!db)return say('Ainda sem conexão com a turma. Tente em instantes.');abreGd('')};$('oGru').onclick=()=>{pop();abreGd(cur())};$('gdX').onclick=()=>$('gd').close();
$('gdC').onclick=e=>{const b=e.target.closest('[data-n]');if(b){gCor=+b.dataset.n;cores('gdC',gCor)}};
$('gdL').onchange=e=>{const i=e.target.dataset.gp;if(i)e.target.checked?gSel.add(i):gSel.delete(i)};
$('gdF').onsubmit=async e=>{e.preventDefault();const c=$('gd').dataset.g,n=$('gdN').value.trim(),b=$('gdS');if(!n)return;if(!c&&!gSel.size){$('gdM').textContent='Escolha pelo menos um amigo.';return}
  b.disabled=true;$('gdM').textContent='Salvando…';const era=c?gente(c):[],R=c?await sb.rpc('editar_grupo',{p_grupo:c.slice(2),p_nome:n,p_cor:gCor,p_por:[...gSel].filter(i=>!era.includes(i)),p_tirar:era.filter(i=>i!==me&&!gSel.has(i))}):await sb.rpc('criar_grupo',{p_nome:n,p_cor:gCor,p_pessoas:[...gSel]});b.disabled=false;
  if(R.error){$('gdM').textContent=GE[R.error.message]||'Não consegui salvar agora. Tente de novo.';return}
  await syncSoc();$('gd').close();if(!c)go('g:'+R.data);drawLog();paint()};
async function salaVai(on){const {error}=await sb.rpc('participar_sala',{p_entrar:on});if(error)return say('Não consegui agora. Tente de novo.');if(!on){shut(ALL);get(ALL).clear()}await sync();if(on)go(ALL);drawLog();paint()}
const salaP=on=>confirmar(on?'Entrar na sala Todo mundo? Quem está nela vê você e o que você escrever ali. Você vê as mensagens a partir de agora.':'Sair da sala Todo mundo? Você deixa de ver as mensagens e de receber os avisos dela. Pode voltar quando quiser.',on?'Entrar':'Sair',()=>salaVai(on));
$('oSai').onclick=()=>{pop();const c=cur();if(c===ALL)return salaP(!naSala());confirmar(`Sair do grupo ${who(c).nick}? Você deixa de receber as mensagens dele.`,'Sair',async()=>{const {error}=await sb.rpc('sair_do_grupo',{p_grupo:c.slice(2)});if(error)return say('Não consegui sair agora. Tente de novo.');shut(c);await syncSoc();paint()})};
/* barra de rolagem da lista: aparece so quando nao cabe tudo, e da para arrastar */
{const L=$('list'),B=$('rol'),T=B.firstElementChild;let y0=null;
const mede=()=>{const f=L.scrollHeight-L.clientHeight;B.hidden=f<8||!L.clientHeight;if(B.hidden)return;const h=L.clientHeight-20,t=Math.max(44,h*L.clientHeight/L.scrollHeight);B.style.top=L.offsetTop+8+'px';B.style.height=h+'px';T.style.height=t+'px';T.style.transform=`translateY(${(h-t)*Math.min(1,Math.max(0,L.scrollTop/f))}px)`};
L.addEventListener('scroll',mede,{passive:true});new ResizeObserver(mede).observe(L);new MutationObserver(mede).observe(L,{childList:true,subtree:true});
const vai=y=>{const t=T.offsetHeight,h=B.clientHeight-t;if(h>0)L.scrollTop=(y-B.getBoundingClientRect().top-y0)/h*(L.scrollHeight-L.clientHeight)};
B.onpointerdown=e=>{e.preventDefault();const r=T.getBoundingClientRect();y0=e.clientY>=r.top&&e.clientY<=r.bottom?e.clientY-r.top:r.height/2;B.setPointerCapture(e.pointerId);B.classList.add('pega');vai(e.clientY)};B.onpointermove=e=>{if(y0!==null)vai(e.clientY)};B.onpointerup=B.onpointercancel=()=>{y0=null;B.classList.remove('pega')}}
/* pessoas do grupo e perfil de cada uma */
const euId=i=>i===me||i==='eu',stE=i=>euId(i)?LBL[st]:friend(i)||i===BOT||live.has(i)?LBL[stat(i)]:'';
let gtC='';function drawGt(){const c=gtC,g=grs.get(c),l=(c===ALL?[...sala].filter(i=>i===me||people.has(i)):gente(c)).sort((x,y)=>(y===me)-(x===me)||live.has(y)-live.has(x)||byNick(x,y));
  $('gtT').textContent=bare(who(c).nick);$('gtN').textContent=l.length===1?'1 pessoa':l.length+' pessoas';
  $('gtL').innerHTML=l.map(i=>{const p=who(i),s=M(p),e=i===me?'você':i===g?.dona?'criou o grupo':stE(i).toLowerCase();return `<button type="button" class="ct" data-pe="${esc(i)}"><span class="pic ${i===me?st:stat(i)}">${pic(p)}</span><span><b class="cut">${N(p)}</b>${s?`<small class="cut">${s}</small>`:''}</span><em class="hr">${esc(e)}</em></button>`}).join('');
  $('gtE').hidden=g?.dona!==me}
function abreGt(c){gtC=c;drawGt();$('gt').showModal()}
$('gtX').onclick=()=>$('gt').close();$('gt').onclick=e=>{if(e.target===$('gt'))return $('gt').close();const b=e.target.closest('[data-pe]');if(b)abrePe(b.dataset.pe)};$('gtE').onclick=()=>{const c=gtC;$('gt').close();abreGd(c)};
let peI='';function drawPe(){const i=peI,eu=euId(i),x=eu?P:who(i),s=M(x),z=amz.get(i),t=tocaDe(eu?me:i),e=stE(i),c=x.capa,u=c?fts.get(c):'';if(c&&u===undefined)pegaFoto(c);
  if($('peF').dataset.u!==(u||'')){$('peF').dataset.u=u||'';$('peF').innerHTML=u?`<img alt="" src="${u}">`:'';const m=$('peF').firstChild;if(m)m.onload=()=>m.classList.toggle('pe1',m.naturalHeight>m.naturalWidth*1.25)}
  $('pe').classList.toggle('sem',!c);$('peP').hidden=!!c;$('peP').className='pic';$('peP').innerHTML=pic(x);$('peT').innerHTML=moodsDe(x).map(k=>pilula(k)).join('');
  $('peN').innerHTML=N(x);$('peM').innerHTML=s;$('peM').hidden=!s;$('peR').textContent=x.bio||'';$('peR').hidden=!x.bio;$('peS').textContent=e;$('peS').className=eu?st:stat(i);$('peS').hidden=!e;
  const cp=[];if(t)cp.push(`<a class="cp" href="https://open.spotify.com/track/${t.f}" target="_blank" rel="noopener noreferrer">${t.c?`<img src="https://i.scdn.co/image/${t.c}" alt="">`:'<i class="cd"></i>'}<span><b class="cut">${esc(t.n)}</b><small class="cut">${esc(t.a)}</small></span></a>`);else if(x.song)cp.push(`<div class="cp"><i class="cd"></i><span><b class="cut">${esc(x.song)}</b><small>Ouvindo</small></span></div>`);
  if(x.desde)cp.push(`<div class="cp so"><span><b>Chegou no /bunny</b><small>em ${new Date(x.desde).toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</small></span></div>`);$('peL').innerHTML=cp.join('');$('peL').hidden=!cp.length;
  const b=(k,n)=>`<button type="button" data-pa="${k}" class="go">${n}</button>`;
  $('peB').innerHTML=eu?b('eu','Editar meu perfil'):blk.has(i)?b('des','Desbloquear'):i===BOT||friend(i)?b('fala','Conversar')+'<button type="button" data-pa="mais" class="fx" aria-label="Mais opções"><svg class="t" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor" stroke="none"><circle cx="12" cy="5.500" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="12" cy="18.500" r="1.600"/></g></svg></button>':z?.estado==='pedido'?(z.de===me?'<p>Pedido de amizade enviado.</p>':b('sim','Aceitar amizade')):b('add','Adicionar aos amigos');if(!eu&&i!==BOT&&!friend(i))$('peB').innerHTML+='<button type="button" data-pa="den" class="zdl">Denunciar</button>'}
function abrePe(i){if(i!==BOT&&!euId(i)&&!people.has(i))return say('Essa pessoa não está mais por aqui.');peI=i;$('peE').textContent='';const c=(euId(i)?P:who(i)).capa;if(c&&fts.get(c)===null)fts.delete(c);drawPe();if(!$('pe').open)$('pe').showModal();$('pe').scrollTop=0}
$('peX').onclick=()=>$('pe').close();$('pe').onclick=async e=>{if(e.target===$('pe'))return $('pe').close();const b=e.target.closest('[data-pa]');if(!b)return;const k=b.dataset.pa,i=peI,sai=()=>{$('pe').close();if($('gt').open)$('gt').close()};
  if(k==='eu'){sai();return $('prof').open?0:$('mePic').click()}if(k==='fala'){sai();return go(i)}if(k==='mais'){sai();return menuC(i)}if(k==='den'){sai();return abreDen('perfil',i,i)}
  b.disabled=true;if(k==='des')await tune('bloquear',i,false);else if(k==='sim')await answer(i,true);else if(k==='add'){const q=await ask({p_id:i});$('peE').textContent=q?RES[q]||'':'Não consegui enviar agora. Tente de novo.'}
  if(peI===i)drawPe();if($('gt').open)drawGt()};
$('wAb').onclick=()=>{if(!open)return;pop();isG(open)||open===ALL?abreGt(open):abrePe(open)};
/* apertar e segurar (ou botao direito) em um contato */
let segT,segurou=false,segXY=null;function menuC(c){if(!db)return;segurou=true;navigator.vibrate?.(25);rotulos(c);$('mcP').innerHTML=`<span class="pic ${stat(c)}">${pic(who(c))}</span><span><b class="cut">${N(who(c))}</b><small>${isG(c)?`${gente(c).length} pessoas`:c===ALL?(naSala()?`${sala.size} ${sala.size===1?'pessoa':'pessoas'} na sala`:'Você não está nesta sala'):LBL[stat(c)]}</small></span>`;
  $('mcL').innerHTML='<button type="button" class="go" data-mc="">Abrir conversa</button>'+[...$('opts').children].filter(b=>!b.hidden).map(b=>`<button type="button" data-mc="${b.id}">${esc(b.textContent)}</button>`).join('');$('mc').dataset.c=c;mcAt=Date.now();if(open)rotulos(open);$('mc').showModal()}
$('list').addEventListener('pointerdown',e=>{segurou=false;const b=e.target.closest('[data-c]');clearTimeout(segT);if(!b||e.button)return;segXY=[e.clientX,e.clientY];const c=b.dataset.c;segT=setTimeout(()=>menuC(c),480)});
$('list').addEventListener('pointermove',e=>{if(segXY&&Math.hypot(e.clientX-segXY[0],e.clientY-segXY[1])>12)clearTimeout(segT)});
['pointerup','pointercancel','pointerleave'].forEach(n=>$('list').addEventListener(n,()=>clearTimeout(segT)));$('list').addEventListener('scroll',()=>clearTimeout(segT),{passive:true});
$('list').addEventListener('contextmenu',e=>{const b=e.target.closest('[data-c]');if(!b)return;e.preventDefault();clearTimeout(segT);if(!$('mc').open)menuC(b.dataset.c)});
let mcAt=0;$('mcL').onclick=e=>{const b=e.target.closest('[data-mc]');if(!b||Date.now()-mcAt<250)return;const c=$('mc').dataset.c;$('mc').close();if(!b.dataset.mc)return go(c);ctx=c;try{$(b.dataset.mc).onclick()}finally{ctx=null}};
$('mcX').onclick=()=>$('mc').close();$('mc').onclick=e=>{if(e.target===$('mc')&&Date.now()-mcAt>600)$('mc').close()};
$('list').onclick=async e=>{if(segurou){segurou=false;return}if(await act(e))return;const b=e.target.closest('[data-c]');if(b)b.dataset.c===ALL&&!naSala()?salaP(true):go(b.dataset.c)};
/* amigos, bloqueio e silencio */
const openAdd=()=>{$('addM').textContent='';if(!$('add').open)$('add').showModal();drawAdd()};
let cvC='';async function convite(){$('cvM').textContent='';const {data,error}=await sb.rpc('meu_convite');if(error||!data)return $('cvM').textContent='Não consegui buscar o seu código agora. Feche e abra de novo.';cvC=data.restam>0?data.codigo:'';$('cvB').disabled=!cvC;$('cvV').textContent=cvC||'—';
  $('cvT').textContent=cvC?`Quem criar a conta com o seu código entra direto na sua lista. Ainda vale para ${data.restam} ${data.restam===1?'pessoa':'pessoas'}.`:'Seu código já foi todo usado. Um novo aparece aqui em alguns dias.'}
$('cvB').onclick=async()=>{const t=`Vem conversar comigo no /bunny, tipo um MSN só nosso 🐰\n\nAbre este link e cria sua conta:\n${location.origin}/#convite-${cvC}\n\nSe pedir, o código é ${cvC}`;
  if(navigator.share)try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t);$('cvM').textContent='Convite copiado! Cole na conversa com a pessoa.'}catch{$('cvM').textContent='Não consegui copiar. Mande o código acima.'}};
$('addB').onclick=()=>{openAdd();if(db)convite()};$('addX').onclick=()=>$('add').close();
const RES={pedido:'Pedido enviado! Quando a pessoa aceitar, ela entra na sua lista.',aceita:'Pronto, vocês já são amigos!',ja:'Essa pessoa já está na sua lista.',voce:'Esse e-mail é o seu. :)',bloqueada:'Você bloqueou essa pessoa. Desbloqueie antes de adicionar.',nao_achei:'Não achei ninguém com esse e-mail no /bunny. Mande o link e o código de convite para ela.'};
async function ask(b){const {data,error}=await sb.rpc('pedir_amizade',b);$('addM').textContent=error?'Não consegui enviar agora. Tente de novo.':RES[data]||'';await syncSoc();paint();return data}
$('addF').onsubmit=async e=>{e.preventDefault();if(!db)return;const r=await ask({p_email:$('addE').value.trim()});if(r==='pedido'||r==='aceita')$('addE').value=''};
async function tune(tipo,c,on){const S0=tipo==='bloquear'?blk:mut;on?S0.add(c):S0.delete(c);drawLog();paint();if(c===BOT){store.set('robo',{b:blk.has(BOT),m:mut.has(BOT)});return}const {error}=await sb.rpc('ajustar',{p_tipo:tipo,p_alvo:c,p_ligado:on});if(error){on?S0.delete(c):S0.add(c);say('Não consegui salvar agora. Tente de novo.');drawLog();paint()}else if(tipo==='bloquear'){await sync();if(open===c)joinDm();drawLog();paint()}}
async function answer(c,ok){const {error}=await sb.rpc('responder_amizade',{p_id:c,p_aceitar:ok});if(error)return say('Não consegui responder agora. Tente de novo.');await syncSoc();paint()}
const act=async e=>{const b=e.target.closest('[data-act]');if(!b)return false;b.disabled=true;const c=b.dataset.id,a=b.dataset.act;
  if(a==='sim'||a==='nao')await answer(c,a==='sim');else if(a==='mais')await ask({p_id:c});else await tune('bloquear',c,a==='bloq');return true};
$('addL').onclick=act;
let sure;const confirmar=(t,ok,f)=>{$('sureT').textContent=t;$('sureY').textContent=ok;sure=f;$('sure').showModal()};
$('sureN').onclick=()=>$('sure').close();$('sureY').onclick=()=>{$('sure').close();sure?.()};
$('opt').onclick=()=>pop('opts');
$('oSil').onclick=()=>{pop();const c=cur();tune('silenciar',c,!mut.has(c))};
$('oBlo').onclick=()=>{pop();const c=cur();if(blk.has(c))return tune('bloquear',c,false);confirmar(`Bloquear ${who(c).nick}? Você vai aparecer offline e não vai receber mensagens dessa pessoa. Ela não é avisada.`,'Bloquear',()=>tune('bloquear',c,true))};
$('oRem').onclick=()=>{pop();const c=cur();confirmar(`Remover ${who(c).nick} da sua lista? Vocês deixam de ser amigos e não conversam mais em particular.`,'Remover',async()=>{await answer(c,false);shut(c)})};
$('tabs').onclick=e=>{const x=e.target.closest('[data-x]'),t=e.target.closest('[data-tab]');if(x)shut(x.dataset.x);else if(t)go(t.dataset.tab)};
addEventListener('pagehide',e=>{if(!db)return;indo=true;if(mini0&&!e.persisted){jaVai('minimizar',{p_aparelho:apar,p_sessao:sess,p_status:null});ligada(false)}else if(!mini0)jaVai('bater',{p_sessao:sess,p_status:st,p_saindo:true})});addEventListener('pageshow',()=>{indo=false});
addEventListener('pageshow',e=>{if(e.persisted)beat()});
$('back').onclick=()=>{pop();mais(false);typing(false);open=null;joinDm();$('app').classList.remove('open');paint()};
$('st').onchange=e=>{st=e.target.value;auto=false;setSt();drawMe()};
/* ---------- responder, reagir, apagar ---------- */
let resp='',mmI='',mmAt=0,mmT,mmXY=null,mmSeg=false;
function drawRep(){const m=resp&&open&&get(open).get(resp);$('rep').hidden=!m;if(m)$('repT').innerHTML=`<b>Respondendo a ${mine(m)?'você':N(who(m.a))}</b><span>${resumo(m)}</span>`}
$('repX').onclick=()=>{resp='';drawRep()};
async function reage(i,e){const eu=eMeu(),a=rea.get(i)?.get(eu)||null,n=a===e?null:e;setR({mensagem:i,pessoa:eu,emoji:n});drawLog();if(open===BOT)return;
  const {error}=await sb.rpc('reagir',{p_mensagem:i,p_emoji:n});if(error){setR({mensagem:i,pessoa:eu,emoji:a});drawLog();say('Não consegui reagir agora. Tente de novo.')}}
function menuM(i){const m=open&&get(open).get(i);if(!m||m.d||m.k!=='t')return;mmI=i;dz=null;mmSeg=true;mmAt=Date.now();navigator.vibrate?.(25);const eu=mine(m),R=rea.get(i),tx=!gid(m.x)&&!fid(m.x)&&!foto(m.x)&&!jogoDe(m.x)&&!enqDe(m.x);
  $('mmR').hidden=!!m.bad;$('mmR').innerHTML=RAP.map(e=>`<button type="button" data-rx="${esc(e)}" aria-label="Reagir com ${esc(e)}" aria-pressed="${R?.get(eMeu())===e}">${emo(e)}</button>`).join('')+'<button type="button" id="mmMais" aria-label="Mais emojis">+</button>';$('mmE').hidden=true;
  $('mmQ').innerHTML=`Enviada às ${hm(m.t)}`+(R?.size?'<br>':'')+(R?.size?[...R].map(([p,e])=>`${emo(e)} ${esc(nomeDe(p))}`).join(' · '):'');
  $('mmL').innerHTML=(m.bad?'':'<button type="button" class="go" data-mm="resp">Responder</button>')+(tx?'<button type="button" data-mm="copia">Copiar texto</button>':'')+(fid(m.x)?'<button type="button" data-mm="guarda">Guardar figurinha</button>':'')+(eu?`<button type="button" data-mm="apaga">${m.bad?'Descartar':'Apagar para todo mundo'}</button>`:open===BOT?'':'<button type="button" data-mm="den">Denunciar</button>');$('mm').showModal()}
$('mmR').onclick=e=>{if(Date.now()-mmAt<250)return;if(e.target.id==='mmMais'){const E=$('mmE');E.hidden=!E.hidden;if(!E.innerHTML)E.innerHTML=[...RSET].map(k=>`<button type="button" data-rx="${esc(k)}" aria-label="${esc(k)}">${emo(k)}</button>`).join('');return}const b=e.target.closest('[data-rx]');if(b){$('mm').close();reage(mmI,b.dataset.rx)}};
$('mmE').onclick=e=>{const b=e.target.closest('[data-rx]');if(b){$('mm').close();reage(mmI,b.dataset.rx)}};
$('mmL').onclick=async e=>{const b=e.target.closest('[data-mm]'),c=open,m=c&&get(c).get(mmI);if(!b||!m||Date.now()-mmAt<250)return;$('mm').close();const k=b.dataset.mm;
  if(k==='resp'){resp=mmI;drawRep();$('txt').focus()}
  if(k==='copia')try{await navigator.clipboard.writeText(menT(m.x))}catch{say('Não consegui copiar.')}
  if(k==='guarda')keepFig(fid(m.x));
  if(k==='den')abreDen('mensagem',m.i,m.a,m);
  if(k==='apaga'){if(m.bad){esquece(m);get(c).delete(m.i);drawLog();return paint()}
    confirmar('Apagar esta mensagem para todo mundo? Não dá para desfazer.','Apagar',async()=>{if(c!==BOT){const {error}=await sb.rpc('apagar_mensagem',{p_id:m.i});if(error)return say('Não consegui apagar agora. Tente de novo.');const f=foto(m.x);if(f)sb.storage.from('fotos').remove([f.p]).then(()=>{},()=>{})}
      esquece(m);get(c).set(m.i,{...m,x:'',r:'',d:true});rea.delete(m.i);if(resp===m.i){resp='';drawRep()}drawLog();paint()})}};
$('mmX').onclick=()=>$('mm').close();$('mm').onclick=e=>{if(e.target===$('mm')&&Date.now()-mmAt>600)$('mm').close()};
$('log').addEventListener('pointerdown',e=>{mmSeg=false;clearTimeout(mmT);const p=e.target.closest('[data-m]');if(!p||e.button||e.pointerType==='mouse')return;mmXY=[e.clientX,e.clientY];mmT=setTimeout(()=>menuM(p.dataset.m),450)});
$('log').addEventListener('pointermove',e=>{if(mmXY&&Math.hypot(e.clientX-mmXY[0],e.clientY-mmXY[1])>12)clearTimeout(mmT)});
['pointerup','pointercancel','pointerleave'].forEach(n=>$('log').addEventListener(n,()=>clearTimeout(mmT)));$('log').addEventListener('scroll',()=>clearTimeout(mmT),{passive:true});
$('log').addEventListener('contextmenu',e=>{const p=e.target.closest('[data-m]');if(!p)return;e.preventDefault();clearTimeout(mmT);if(!$('mm').open)menuM(p.dataset.m);if(e.pointerType==='mouse')mmSeg=false});

/* deslizar para a direita: responder */
let dz=null;const dzFim=ok=>{const z=dz;dz=null;if(!z?.on)return;z.p.style.transition='transform .18s ease-out';z.p.style.transform='';z.s.remove();setTimeout(()=>{z.p.style.transition=''},200);
  if(ok&&z.d>=56&&get(open).has(z.i)){resp=z.i;drawRep();$('txt').focus()}};
$('log').addEventListener('pointerdown',e=>{if(dz)dzFim(false);const p=e.target.closest('[data-m]'),m=p&&open&&get(open).get(p.dataset.m);if(!m||m.bad||!e.isPrimary||e.pointerType==='mouse')return;dz={p,i:m.i,x:e.clientX,y:e.clientY,d:0,on:false,s:null}});
$('log').addEventListener('pointermove',e=>{if(!dz||!e.isPrimary)return;const x=e.clientX-dz.x,y=Math.abs(e.clientY-dz.y);
  if(!dz.on){if(y>12||x<-12){dz=null;return}if(x<12||x<y*1.500)return;dz.on=true;mmSeg=true;clearTimeout(mmT);dz.s=document.createElement('span');dz.s.className='dzs';dz.s.innerHTML=S(24,'<path d="M10 5 3.500 11.500 10 18v-4c5 0 8 1.500 10.500 5-.500-6.500-4-10-10.500-10.500Z" fill="currentColor"/>');dz.p.before(dz.s);dz.s.style.top=dz.p.offsetTop+dz.p.offsetHeight/2-15+'px'}
  const a=dz.d;dz.d=Math.max(0,x);const v=dz.d<72?dz.d:72+(dz.d-72)*.15;dz.p.style.transform=`translateX(${Math.min(92,v)}px)`;dz.s.style.opacity=Math.min(1,dz.d/56);dz.s.classList.toggle('ok',dz.d>=56);if(a<56&&dz.d>=56)navigator.vibrate?.(20)});
addEventListener('pointerup',()=>dzFim(true));addEventListener('pointercancel',()=>dzFim(false));

/* ---------- fotos ---------- */
const fts=new Map(),ftC=()=>caches.open('fotos-v1');
function fotoH(f){const u=fts.get(f.p),k=Math.min(1,230/f.w,300/f.h);if(u===undefined)pegaFoto(f.p);
  return `<button type="button" class="ftB${u?'':' wait'}" data-ft="${f.p}" aria-label="${u?'Abrir foto':u===null?'Carregar foto de novo':'Carregando foto'}" style="width:${Math.max(60,Math.round(f.w*k))}px;aspect-ratio:${f.w}/${f.h}">${u?`<img alt="Foto" src="${u}">`:u===null?'Toque para carregar':''}</button>`}
async function pegaFoto(p){fts.set(p,'');let b=null;try{const h=await (await ftC()).match('foto/'+p);if(h)b=await h.blob()}catch{}
  if(!b&&db)try{const {data,error}=await sb.storage.from('fotos').download(p);if(!error&&data){b=data;guardaFoto(p,b)}}catch{}
  fts.set(p,b?URL.createObjectURL(new Blob([b],{type:'image/jpeg'})):null);drawLog();if($('pe').open)drawPe();if($('prof').open)drawCapa();if($('mod').open)drawMod();if(p===P.capa&&fts.get(p))drawCp()}
async function guardaFoto(p,b){try{const c=await ftC();await c.put('foto/'+p,new Response(b));const k=await c.keys();for(const x of k.slice(0,Math.max(0,k.length-200)))await c.delete(x)}catch{}}
function esquece(m){const f=m&&foto(m.x);if(!f)return;const u=fts.get(f.p);if(u)URL.revokeObjectURL(u);fts.delete(f.p);ftC().then(c=>c.delete('foto/'+f.p)).catch(()=>{})}
async function reduz(u){const im=new Image();im.src=u;await im.decode();let lado=1280,b,c;for(const q of [.82,.7,.6]){const k=Math.min(1,lado/Math.max(im.naturalWidth,im.naturalHeight));c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);b=await new Promise(f=>c.toBlob(f,'image/jpeg',q));if(b&&b.size<650000)break;lado=1000}
    if(!b||b.size>690000)throw 0;return{b,w:c.width,h:c.height}}
let ftB=null,ftConv='';
$('ftN').onchange=async e=>{const a=e.target.files[0];e.target.value='';if(!a||!open)return;ftConv=open;const u=URL.createObjectURL(a);
  try{const {b,w,h}=await reduz(u);if(ftB)URL.revokeObjectURL(ftB.u);ftB={b,w,h,u:URL.createObjectURL(b)};pop();$('ftP').src=ftB.u;$('ftE').textContent='';$('ftS').disabled=false;$('ftD').showModal()}
  catch{say('Não consegui abrir essa foto. Tente outra.');setTimeout(()=>say(''),4000)}URL.revokeObjectURL(u)};
$('bFt').onclick=()=>{if(open!==BOT&&!db)return say('Ainda sem conexão com a turma. Tente em instantes.');$('ftN').click()};
$('ftX').onclick=()=>$('ftD').close();
$('ftS').onclick=async()=>{const f=ftB,c=ftConv;if(!f)return;if(c!==BOT&&!db)return $('ftE').textContent='Sem conexão. Tente em instantes.';$('ftS').disabled=true;$('ftE').textContent='Enviando…';const p=`${me||uid()}/${uid()}.jpg`;
  if(c!==BOT){let er;try{er=(await sb.storage.from('fotos').upload(p,f.b,{contentType:'image/jpeg',cacheControl:'31536000'})).error}catch(x){er=x}if(er){$('ftE').textContent='Não consegui enviar. Confira a internet e tente de novo.';$('ftS').disabled=false;return}guardaFoto(p,f.b)}
  fts.set(p,f.u);ftB=null;$('ftD').close();const q=c===open?resp:'';put(c,{i:uid(),t:Date.now(),k:'t',x:`foto:${p}:${f.w}x${f.h}`,a:c===BOT?'eu':me,r:q||''});if(q){resp='';drawRep()}drawLog(true);paint()};
$('verX').onclick=()=>$('ver').close();$('ver').onclick=e=>{if(e.target===$('ver'))$('ver').close()};

$('log').onclick=e=>{if(e.target.closest('[data-lk]'))e.preventDefault();if(mmSeg){mmSeg=false;return}
  const vb=e.target.closest('[data-vt]');if(vb)return vota(vb.dataset.ve,+vb.dataset.vt);const vq=e.target.closest('[data-vq]');if(vq){vtA=vq.dataset.vq;drawVt();return abreX('vt')}const vx=e.target.closest('[data-vx]');if(vx)return confirmar('Encerrar esta enquete? Ninguém mais vai poder votar, mas o resultado continua aparecendo.','Encerrar',async()=>{const {error}=await sb.rpc('encerrar_enquete',{p_id:vx.dataset.vx});if(error)return say('Não consegui encerrar agora. Tente de novo.');await pegaE(vx.dataset.vx)});const jb=e.target.closest('[data-jg]');if(jb)return abreJ(jb.dataset.jg);const lk=e.target.closest('[data-lk]');if(lk)return pedeLk(lk.dataset.lk);const cb=e.target.closest('[data-cb]');if(cb){vistas.add(cb.dataset.cb);drawLog();return paint()}
  const pe=e.target.closest('[data-pe]');if(pe)return abrePe(pe.dataset.pe);
  const x=e.target.closest('[data-rx]');if(x)return reage(x.dataset.rm,x.dataset.rx);
  const q=e.target.closest('[data-ir]');if(q){const a=[...$('log').querySelectorAll('[data-m]')].find(z=>z.dataset.m===q.dataset.ir);if(a){a.scrollIntoView({block:'center',behavior:still?'auto':'smooth'});a.classList.remove('acha');void a.offsetWidth;a.classList.add('acha')}return}
  const g=e.target.closest('[data-ft]');if(g){const p=g.dataset.ft,u=fts.get(p);if(u){$('verI').src=u;$('verS').href=u;$('ver').showModal()}else if(u===null){fts.delete(p);drawLog()}return}
  const f=e.target.closest('[data-fig]');if(f)return keepFig(f.dataset.fig);const w=e.target.dataset.w,r=e.target.dataset.r;if(w)scene(w);if(r&&open&&get(open).has(r))push(open,get(open).get(r))};
$('send').onsubmit=e=>{e.preventDefault();const t=$('txt').value.trim();if(!t||!open)return;if(open!==BOT&&!db)return say('Ainda sem conexão com a turma. Tente em instantes.');emit('t',codMen(t));$('arr').hidden=true;$('txt').value='';drafts[open]='';cresce();$('txt').focus()};
$('txt').onclick=()=>arroba();$('txt').onblur=()=>setTimeout(()=>{$('arr').hidden=true},150);$('txt').oninput=()=>{cresce();arrI=0;arroba();drafts[open]=$('txt').value;typing(!!$('txt').value)};
$('txt').onkeydown=e=>{if(!$('arr').hidden){const l=[...$('arr').children],k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();arrI=(arrI+k+l.length)%l.length;l.forEach((b,z)=>b.setAttribute('aria-selected',z===arrI));return}if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();return poeMen(l[arrI].dataset.mi)}if(e.key==='Escape'){$('arr').hidden=true;return}}if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(hover:hover)').matches){e.preventDefault();$('send').requestSubmit()}};
$('desce').onclick=()=>{const L=$('log');linha=null;L.scrollTo({top:L.scrollHeight,behavior:still?'auto':'smooth'})};$('log').addEventListener('scroll',veFim,{passive:true});
/* ---------- mencionar com @ ---------- */
const simp=t=>String(t||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),gentM=()=>open===ALL?[...sala].filter(i=>i!==me&&people.has(i)):isG(open)?[...(grs.get(open)?.m||[])].filter(i=>i!==me&&people.has(i)):[];
const escMen=new Map();let arrI=0;
function arroba(){const T=$('txt'),l=gentM(),a=l.length&&/(?:^|\s)@([^@\n]{0,24})$/.exec(T.value.slice(0,T.selectionStart)),q=a?simp(a[1]):'',r=a?l.filter(i=>!blk.has(i)&&simp(menN(i).slice(1)).split(' ').some((w,k,z)=>z.slice(k).join(' ').startsWith(q))).sort(byNick).slice(0,6):[];
  const cheio=r.length===1&&a&&simp(menN(r[0]).slice(1))+' '===q;$('arr').hidden=!r.length||cheio;if(!r.length)return;arrI=Math.min(arrI,r.length-1);$('arr').innerHTML=r.map((i,k)=>`<button type="button" role="option" data-mi="${esc(i)}" aria-selected="${k===arrI}"><i>${pic(who(i))}</i><span>${N(who(i))}</span></button>`).join('')}
function poeMen(i){const T=$('txt'),f=T.selectionStart,b=T.value.slice(0,f).replace(/@[^@\n]{0,24}$/,''),n=menN(i)+' ';escMen.set(n.trim(),i);T.value=b+n+T.value.slice(f);T.selectionStart=T.selectionEnd=(b+n).length;$('arr').hidden=true;arrI=0;drafts[open]=T.value;cresce();T.focus()}
$('arr').onpointerdown=e=>e.preventDefault();$('arr').onclick=e=>{const b=e.target.closest('[data-mi]');if(b)poeMen(b.dataset.mi)};
const reE=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function codMen(t){const l=gentM();if(!t.includes('@')||!l.length)return t;const N0=new Map();for(const i of l){const n=menN(i);if(n.length>1&&!N0.has(n.toLowerCase()))N0.set(n.toLowerCase(),i)}for(const [n,i] of escMen)if(l.includes(i)&&menN(i)===n)N0.set(n.toLowerCase(),i);
  const r=t.replace(new RegExp('(^|[^\\w@])('+[...N0.keys()].sort((a,b)=>b.length-a.length).map(reE).join('|')+')(?![\\wÀ-ÿ])','gi'),(m,a,n)=>a+'@['+N0.get(n.toLowerCase())+']');return r.length>1000?t:r}
/* ---------- buscar dentro da conversa ---------- */
let buT=0,buS=0,buR=[];const fechaBu=()=>{$('buD').hidden=true;buS++;clearTimeout(buT)};
const buOk=m=>m.k==='t'&&!m.d&&vis(open,m)&&!gid(m.x)&&!fid(m.x)&&!foto(m.x)&&!jogoDe(m.x)&&!enqDe(m.x);
const trecho=(x,q)=>{const c=[...menT(x)],p=c.map(simp);let j='',at=[];p.forEach((z,k)=>{for(let n=0;n<z.length;n++)at.push(k);j+=z});const i=j.indexOf(q);if(i<0)return esc(cutN(menT(x),110));const a=at[i],b=at[i+q.length-1]+1,s0=Math.max(0,a-34);return(s0?'…':'')+esc(c.slice(s0,a).join(''))+'<mark>'+esc(c.slice(a,b).join(''))+'</mark>'+esc(c.slice(b,b+80).join(''))+(c.length>b+80?'…':'')};
function drawBu(q,fim){$('buC').textContent=buR.length?`${buR.length>=100?'Mais de 100':buR.length} ${buR.length===1?'mensagem':'mensagens'}`:fim?'Nada encontrado nesta conversa.':'Buscando…';$('buL').innerHTML=buR.map(m=>`<button type="button" data-bu="${esc(m.i)}"><b>${mine(m)?'Você':N(who(m.a))}<em>${dia(m.t)}</em></b><span>${coberta(m)?'Mensagem coberta':trecho(m.x,q)}</span></button>`).join('')}
async function buscaC(){const q=simp($('buQ').value).trim(),c=open,k=++buS;if(q.length<2){buR=[];$('buL').innerHTML='';$('buC').textContent=q?'Escreva pelo menos duas letras.':'';return}
  const jun=l=>{const M=new Map(l.map(m=>[m.i,m]));buR=[...M.values()].sort((a,b)=>b.t-a.t).slice(0,100)};const loc=[...get(c).values()].filter(m=>buOk(m)&&simp(menT(m.x)).includes(q));jun(loc);drawBu(q,c===BOT);if(c===BOT||!db)return;
  const {data,error}=await sb.rpc('buscar',{p_termo:$('buQ').value.trim(),p_para:c===ALL||isG(c)?null:c,p_grupo:isG(c)?c.slice(2):null}).then(r=>r,()=>({error:{}}));if(k!==buS||open!==c)return;if(data)jun([...data.map(toM).filter(buOk),...loc]);drawBu(q,true);if(error&&!buR.length)$('buC').textContent='Não consegui buscar agora. Tente de novo.'}
$('oBus').onclick=()=>{pop();$('buD').hidden=false;$('buQ').value='';buscaC();$('buQ').focus()};$('buX').onclick=fechaBu;$('buQ').oninput=()=>{clearTimeout(buT);buT=setTimeout(buscaC,280)};$('buQ').onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();fechaBu()}};
const marca=i=>{const a=[...$('log').querySelectorAll('[data-m]')].find(z=>z.dataset.m===i);if(!a)return false;atEnd=false;a.scrollIntoView({block:'center'});a.classList.remove('acha');void a.offsetWidth;a.classList.add('acha');veFim();return true};
/* se a mensagem for antiga, carrega a conversa daquele ponto ate hoje */
async function vaiMsg(m){const c=open;if(!get(c).has(m.i)){$('buC').textContent='Abrindo…';let de=new Date(m.t-864e5).toISOString();const novas=[];for(let p=0;p<6;p++){let q=sb.from('mensagens').select('*').gte('criado_em',de);q=c===ALL?q.is('para',null).is('grupo',null):isG(c)?q.eq('grupo',c.slice(2)):q.is('grupo',null).or(`and(de.eq.${me},para.eq.${c}),and(de.eq.${c},para.eq.${me})`);const {data,error}=await q.order('criado_em',{ascending:true}).limit(1000);if(error||open!==c)return error&&($('buC').textContent='Não consegui abrir agora. Tente de novo.');novas.push(...data);if(data.length<1000)break;de=data[data.length-1].criado_em}
    novas.forEach(d=>get(c).set(d.id,toM(d)))}
  const at=[...get(c).values()].filter(x=>vis(c,x)&&x.t>=m.t).length+20;if(at>(verM.get(c)||400))verM.set(c,at);linha=null;fechaBu();document.activeElement?.blur?.();drawLog();if(!marca(m.i))say('Não achei essa mensagem na conversa.')}
$('buL').onclick=e=>{const b=e.target.closest('[data-bu]'),m=b&&buR.find(x=>x.i===b.dataset.bu);if(m)vaiMsg(m)};
const pops=[['bEmo','emos'],['bFx','fxs'],['opt','opts'],['bGif','gifs'],['bFig','figsP']],pop=(id)=>pops.forEach(([b,p])=>{const on=p===id&&$(p).hidden;$(p).hidden=!on;$(b).setAttribute('aria-expanded',on)});
pops.slice(0,2).forEach(([b,p])=>$(b).onclick=()=>pop(p));
/* o + guarda foto, GIF, figurinha, cena e chamar a atencao */
const maisA=()=>!$('mais').hidden||['fxs','gifs','figsP'].some(p=>!$(p).hidden),maisX=()=>$('bMais').setAttribute('aria-expanded',maisA()),mais=on=>{$('mais').hidden=!on;maisX()};
$('bMais').onclick=()=>{if(maisA()){mais(false);pop()}else{pop();mais(true)}maisX()};$('mais').addEventListener('click',e=>{if(e.target.closest('[data-z]'))setTimeout(()=>mais(false))});$('bEmo').addEventListener('click',()=>mais(false));
$('log').addEventListener('pointerdown',()=>{if(maisA()||!$('emos').hidden||!$('opts').hidden){pop();mais(false)}});
let creN=0;const cresce=()=>{const t=$('txt'),n=t.value.length,mais=n>=creN;creN=n;if(mais&&t.scrollHeight<=t.clientHeight+2)return;if(!mais&&t.clientHeight<=48&&t.scrollHeight<=48)return;t.style.height='46px';if(t.scrollHeight>48)t.style.height=Math.min(118,t.scrollHeight)+'px'};
let ricos=store.get('recentes',[]),eAba=Array.isArray(ricos)&&ricos.length?'Recentes':'/bunny';if(!Array.isArray(ricos))ricos=[];
function drawEmo(){const T=['Recentes','/bunny',...Object.keys(EMJ)],l=eAba==='Recentes'?ricos:eAba==='/bunny'?EK:EMJ[eAba];
  $('emT').innerHTML=T.map(k=>`<button type="button" data-ab="${k}" aria-pressed="${k===eAba}">${k==='/bunny'?EM['(coelha)']:k==='Recentes'?'🕘':EMJ[k][k==='Amor'?1:0]}<span class="vh">${k}</span></button>`).join('');
  $('emL').className=eAba==='/bunny'?'cod':'';$('emL').innerHTML=l.map(k=>`<button type="button" data-e="${esc(k)}" aria-label="${esc(k)}" title="${esc(k)}">${EM[k]||esc(k)}${eAba==='/bunny'?`<small>${esc(k)}</small>`:''}</button>`).join('')||'<p class="tip">Os que você usar aparecem aqui.</p>';$('emL').scrollTop=0}
drawEmo();
$('emos').onclick=e=>{const a=e.target.closest('[data-ab]');if(a){eAba=a.dataset.ab;return drawEmo()}const b=e.target.closest('[data-e]');if(!b)return;const t=$('txt'),x=b.dataset.e;t.setRangeText(x+(EM[x]?' ':''),t.selectionStart,t.selectionEnd,'end');drafts[open]=t.value;ricos=[x,...ricos.filter(y=>y!==x)].slice(0,32);store.set('recentes',ricos);typing(true);if(innerWidth>719)t.focus()};
$('fxs').innerHTML='<div class="fxl">'+Object.entries(FX).map(([k,n])=>`<button type="button" data-f="${k}">${n}</button>`).join('')+'</div>';
$('fxs').onclick=e=>{const k=e.target.dataset.f;if(k){pop();if(open===BOT||db)scene(k);emit('w',k)}};
/* ---------- figurinhas ---------- */
const figs=new Map(),want=new Set(),okFig=x=>typeof x==='string'&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(x);let minhas=null,edt=false,wT;
const figC=()=>caches.open('figurinhas-v1');
function fimg(i){const f=figs.get(i);if(f===undefined){needFig(i);return '<span class="fig wait" role="img" aria-label="Carregando figurinha"></span>'}
  return f?`<button type="button" class="figB" data-fig="${i}" aria-label="Figurinha"><img class="fig" alt="" src="${f}"></button>`:'<i>Figurinha indisponível</i>'}
function needFig(i){if(figs.has(i))return;want.add(i);clearTimeout(wT);wT=setTimeout(loadFigs,30)}
async function loadFigs(){if(!db){wT=setTimeout(loadFigs,1500);return}let ids=[...want].slice(0,30);if(!ids.length)return;ids.forEach(i=>want.delete(i));
  try{const c=await figC();for(const i of ids){const h=await c.match('fig/'+i);if(h){const x=await h.text();if(okFig(x))figs.set(i,x)}}}catch{}
  const falta=ids.filter(i=>!figs.has(i));
  if(falta.length){const {data,error}=await sb.rpc('pegar_figurinhas',{p_ids:falta});
    if(error)falta.forEach(i=>want.add(i));else{falta.forEach(i=>figs.set(i,null));(data||[]).forEach(d=>{if(okFig(d.img)){figs.set(d.id,d.img);figC().then(c=>c.put('fig/'+d.id,new Response(d.img))).catch(()=>{})}})}}
  drawLog();drawFigs();if(want.size)wT=setTimeout(loadFigs,falta.some(i=>want.has(i))?5000:0)}
function drawFigs(){if($('figsP').hidden)return;const l=minhas||[];$('fEd').hidden=!l.length;$('fEd').textContent=edt?'Pronto':'Apagar';
  $('figM').textContent=minhas===null?'Carregando…':l.length?(edt?'Toque na figurinha que quer apagar.':''):'Você ainda não tem figurinhas. Crie a primeira!';
  $('figL').innerHTML=l.map(i=>{const f=figs.get(i);if(f===undefined)needFig(i);return `<button type="button" class="${edt?'del':''}" data-s="${i}" aria-label="${edt?'Apagar':'Enviar'} figurinha">${f?`<img alt="" src="${f}">`:''}</button>`}).join('')}
async function loadMine(){const {data,error}=await sb.rpc('minhas_figurinhas');if(error){$('figM').textContent='Não consegui carregar agora. Tente de novo.';return}minhas=data.map(x=>typeof x==='string'?x:x.minhas_figurinhas);drawFigs()}
$('bFig').onclick=()=>{edt=false;pop('figsP');if($('figsP').hidden)return;if(!db){$('figM').textContent='Ainda sem conexão com a turma.';return}drawFigs();if(!minhas)loadMine()};
$('fEd').onclick=()=>{edt=!edt;drawFigs()};
$('figL').onclick=async e=>{const b=e.target.closest('[data-s]');if(!b)return;const i=b.dataset.s;if(!edt){if(open){pop();emit('t','fig:'+i)}return}
  confirmar('Apagar essa figurinha da sua coleção? Ela continua nas conversas em que já foi enviada.','Apagar',async()=>{const {error}=await sb.rpc('guardar_figurinha',{p_id:i,p_guardar:false});if(error)return say('Não consegui apagar agora. Tente de novo.');minhas=minhas.filter(x=>x!==i);if(!minhas.length)edt=false;drawFigs()})};
async function keepFig(i){if(!db)return;if(!minhas)await loadMine();if(!minhas||minhas.includes(i))return;
  confirmar('Guardar essa figurinha na sua coleção?','Guardar',async()=>{const {error}=await sb.rpc('guardar_figurinha',{p_id:i,p_guardar:true});if(error)return say(error.message==='limite'?'Sua coleção está cheia (100). Apague alguma para guardar outra.':'Não consegui guardar agora. Tente de novo.');minhas.unshift(i)})}

/* editor de recorte */
const CW=480,K=$('cut'),kx=K.getContext('2d');let ci=null,cz=1,cx=0,cy=0,cm='livre',pts=[],done=false,drag=null;
function shape(){const P2=new Path2D(),c=CW/2;
  if(cm==='circulo')P2.arc(c,c,c-14,0,7);
  else if(cm==='coracao'){const s=CW/24*.95,o=(CW-24*s)/2;P2.addPath(new Path2D('M12 21.500C3 14.500 1.200 10 1.800 7 3 1.500 9.500 1.500 12 6.200 14.500 1.500 21 1.500 22.200 7 22.800 10 21 14.500 12 21.500Z'),new DOMMatrix([s,0,0,s,o,o]))}
  else if(cm==='estrela'){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?c*.5:c-10;P2.lineTo(c+Math.cos(a)*q,c+16+Math.sin(a)*q)}P2.closePath()}
  else if(cm==='inteira')P2.rect(0,0,CW,CW);
  else{pts.forEach(([x,y])=>P2.lineTo(x,y));if(done)P2.closePath()}
  return P2}
const place2=()=>{const f=Math.min(CW/ci.width,CW/ci.height),g=cm==='livre'||cm==='inteira'?f:Math.max(CW/ci.width,CW/ci.height),w=ci.width*g*cz,h=ci.height*g*cz;return [CW/2-w/2+cx,CW/2-h/2+cy,w,h]};
function drawCut(){if(!ci)return;kx.clearRect(0,0,CW,CW);const a=place2(),cutd=cm!=='livre'||done;
  kx.globalAlpha=cutd&&cm!=='inteira'?.22:1;kx.drawImage(ci,...a);kx.globalAlpha=1;const sh=shape();
  if(cutd){kx.save();kx.clip(sh);kx.drawImage(ci,...a);kx.restore()}
  if(cm!=='inteira'&&(cutd||pts.length>1)){kx.lineJoin='round';kx.lineWidth=7;kx.strokeStyle='#2b0b1b';kx.stroke(sh);kx.lineWidth=4;kx.strokeStyle=$('cBor').checked&&cutd?'#fff':'#ff86b0';kx.stroke(sh)}
  $('cSave').disabled=!cutd;$('cRe').hidden=!(cm==='livre'&&done);
  $('cM').textContent=cm==='livre'?(done?'Gostou? É só salvar. Se não, refaça o contorno.':'Passe o dedo em volta do que você quer recortar.'):cm==='inteira'?'Usa a imagem toda. Se ela já tiver fundo transparente, ele é mantido.':'Arraste a foto e use o zoom para encaixar.'}
const kp=e=>{const b=K.getBoundingClientRect();return [Math.max(0,Math.min(CW,(e.clientX-b.left)*CW/b.width)),Math.max(0,Math.min(CW,(e.clientY-b.top)*CW/b.height))]};
K.onpointerdown=e=>{if(!ci)return;e.preventDefault();try{K.setPointerCapture(e.pointerId)}catch{}const q=kp(e);if(cm==='livre'){pts=[q];done=false}drag=[q[0]-cx,q[1]-cy];drawCut()};
K.onpointermove=e=>{if(!drag)return;const q=kp(e);if(cm==='livre'){const l=pts.at(-1);if(Math.hypot(q[0]-l[0],q[1]-l[1])>4)pts.push(q)}else{cx=q[0]-drag[0];cy=q[1]-drag[1]}drawCut()};
K.onpointerup=K.onpointercancel=()=>{if(!drag)return;drag=null;if(cm==='livre'){let a=0;pts.forEach(([x,y],i)=>{const [u,v]=pts[(i+1)%pts.length];a+=x*v-u*y});done=pts.length>7&&Math.abs(a)/2>1500;if(!done)pts=[]}drawCut()};
$('cZ').oninput=e=>{const n=+e.target.value;cx*=n/cz;cy*=n/cz;cz=n;pts=[];done=false;drawCut()};
$('cBor').onchange=drawCut;$('cRe').onclick=()=>{pts=[];done=false;drawCut()};
$('cMd').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;cm=b.dataset.m;cx=cy=0;cz=1;$('cZ').value=1;pts=[];done=false;$('cMd').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawCut()};
$('cX').onclick=()=>$('corte').close();
$('fNew').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const q=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,im.naturalWidth*q|0);c.height=Math.max(1,im.naturalHeight*q|0);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ci=c;pop();$('cE').textContent='';$('cMd').querySelector('[data-m=livre]').click();$('corte').showModal()};
  im.onerror=()=>{URL.revokeObjectURL(u);$('figM').textContent='Não consegui abrir essa imagem. Tente uma foto em JPG ou PNG.'};im.src=u};
function makeFig(){const mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const A=mk(CW),a=A.getContext('2d',{willReadFrequently:true});a.clip(shape());a.drawImage(ci,...place2());
  const d=a.getImageData(0,0,CW,CW).data;let x0=CW,y0=CW,x1=-1,y1=-1;for(let y=0;y<CW;y++)for(let x=0;x<CW;x++)if(d[(y*CW+x)*4+3]>12){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1,b=$('cBor').checked?9:0,B=mk(w+b*2+2,h+b*2+2),c=B.getContext('2d');
  if(b){const T=mk(CW),t=T.getContext('2d');t.drawImage(A,0,0);t.globalCompositeOperation='source-in';t.fillStyle='#fff';t.fillRect(0,0,CW,CW);for(let i=0;i<32;i++){const g=i*Math.PI/16;c.drawImage(T,x0,y0,w,h,b+1+Math.cos(g)*b,b+1+Math.sin(g)*b,w,h)}}
  c.drawImage(A,x0,y0,w,h,b+1,b+1,w,h);
  for(const m of [320,270,220,170,120]){const k=Math.min(1,m/Math.max(B.width,B.height)),o=mk(Math.max(1,B.width*k|0),Math.max(1,B.height*k|0)),z=o.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(B,0,0,o.width,o.height);const u=o.toDataURL('image/webp',.86);if(u.length<=200000)return u}
  return null}
$('cSave').onclick=async()=>{const b=$('cSave');b.disabled=true;$('cE').textContent='Salvando…';const u=makeFig();if(!u){$('cE').textContent='Esse recorte ficou vazio. Tente de novo.';b.disabled=false;return}
  const {data,error}=await sb.rpc('criar_figurinha',{p_img:u});b.disabled=false;
  if(error){$('cE').textContent=error.message==='limite'?'Sua coleção está cheia (100). Apague alguma para criar outra.':'Não consegui salvar agora. Tente de novo.';return}
  figs.set(data,u);minhas?minhas.unshift(data):await loadMine();$('corte').close();if($('figsP').hidden)pop('figsP');drawFigs()};

/* GIFs do GIPHY: a busca sai direto do navegador, como o GIPHY pede */
let gKey,gN=0,gT;
async function gifs(q){const n=++gN,G=$('gifL'),m=t=>{$('gifM').textContent=t;$('gifM').hidden=!t};m('Carregando…');
  try{
    if(!gKey){const {data,error}=await sb.functions.invoke('gifs');if(error)throw error;gKey=data.chave}
    if(!gKey){G.innerHTML='';return m('Os GIFs ainda não estão ligados por aqui. Em breve!')}
    const u=new URL('https://api.giphy.com/v1/gifs/'+(q?'search':'trending'));Object.entries({api_key:gKey,limit:24,rating:'pg-13',bundle:'messaging_non_clips',...(q?{q:q.slice(0,50),lang:'pt'}:{})}).forEach(([k,v])=>u.searchParams.set(k,v));
    const R=await fetch(u);if(n!==gN)return;
    if(R.status===429)return m('Muitas buscas nesta hora. Espere um pouco e tente de novo.');if(R.status===401||R.status===403){gKey='';return m('A chave do GIPHY não foi aceita. Confira se ela está certa.')}if(!R.ok)throw 0;
    const L=(await R.json()).data.filter(g=>/^[A-Za-z0-9]{6,40}$/.test(g.id)&&/^https:\/\/media\d*\.giphy\.com\//.test(g.images?.fixed_width_small?.url||g.images?.fixed_width?.url||''));if(n!==gN)return;
    G.innerHTML=L.map(g=>`<button type="button" data-g="${g.id}" aria-label="${esc(g.title||'GIF')}"><img alt="" loading="lazy" src="${esc((g.images.fixed_width_small?.url)||g.images.fixed_width.url)}"></button>`).join('');$('gifS').scrollTop=0;m(L.length?'':'Nenhum GIF com essas palavras.')
  }catch{if(n===gN)m('Não consegui buscar os GIFs agora. Tente de novo.')}}
$('bGif').onclick=()=>{pop('gifs');if(!$('gifs').hidden){if(!db){$('gifM').textContent='Ainda sem conexão com a turma.';return}if(!$('gifL').children.length)gifs($('gifQ').value.trim());if(innerWidth>719)$('gifQ').focus()}};
$('gifF').onsubmit=e=>{e.preventDefault();clearTimeout(gT);gifs($('gifQ').value.trim())};
$('gifQ').oninput=()=>{clearTimeout(gT);gT=setTimeout(()=>gifs($('gifQ').value.trim()),900)};
$('gifL').onclick=e=>{const b=e.target.closest('[data-g]');if(!b||!open)return;pop();emit('t','https://giphy.com/gifs/'+b.dataset.g)};
let nT=0;$('bNud').onclick=()=>{if(Date.now()-nT<5000)return;if(open!==BOT&&!db)return emit('n');nT=Date.now();$('bNud').disabled=true;setTimeout(()=>$('bNud').disabled=false,5000);shake();emit('n')};
let ed;const drawEd=()=>{$('pics').innerHTML=(ed.img?`<button type="button" class="pic sel" aria-label="Sua foto">${pic(ed)}</button>`:'')+AV.map((a,i)=>`<button type="button" class="pic ${!ed.img&&ed.av===i?'sel':''}" data-n="${i}" aria-label="Imagem ${i+1}">${S(64,a)}</button>`).join('');$('cols').innerHTML=COL.map((c,i)=>`<button type="button" class="${ed.col===i?'sel':''}" style="background:${c}" data-n="${i}" aria-label="Cor ${i+1}"></button>`).join('')};
let edM=[];const drawMo=()=>{$('moL').innerHTML=Object.keys(MOOD).map(k=>pilula(k,'button',` type="button" data-mo="${k}" aria-pressed="${edM.includes(k)}"${edM.length>2&&!edM.includes(k)?' disabled':''}`)).join('')};
const drawCapa=()=>{const u=ed.capaF?.u||(ed.capa?fts.get(ed.capa):'');if(!ed.capaF&&ed.capa&&u===undefined)pegaFoto(ed.capa);$('caV').style.backgroundImage=u?`url("${u}")`:'';$('caB').textContent=ed.capa||ed.capaF?'Trocar foto':'Escolher foto';$('caT').hidden=!ed.capa&&!ed.capaF};
$('caB').onclick=()=>$('caI').click();$('caT').onclick=()=>{ed.capa='';ed.capaF=null;drawCapa()};$('caO').onclick=()=>abrePe(me||'eu');
$('caI').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f);$('caE').textContent='';try{const q=await reduz(u);ed.capaF={...q,u:URL.createObjectURL(q.b)};drawCapa()}catch{$('caE').textContent='Não consegui abrir essa foto. Tente outra.'}URL.revokeObjectURL(u)};
$('moL').onclick=e=>{const k=e.target.closest('[data-mo]')?.dataset.mo;if(!k)return;edM=edM.includes(k)?edM.filter(x=>x!==k):[...edM,k].slice(0,3);drawMo();$('moL').querySelector(`[data-mo=${k}]`)?.focus({preventScroll:true})};
const contaB=()=>$('bioN').textContent=`${$('pBio').value.length}/160`;$('pBio').oninput=contaB;
$('mePic').onclick=()=>{ed={...P,capaF:null};edM=moodsDe(P);if(ed.capa&&fts.get(ed.capa)===null)fts.delete(ed.capa);$('pBio').value=P.bio||'';contaB();drawMo();$('caE').textContent='';drawCapa();$('pfS').disabled=false;$('pfS').textContent='Salvar';$('pNick').value=P.nr||P.nick;$('pMsg').value=P.sr||P.msg;$('pE').textContent='';prevN();$('pSong').value=P.song;$('file').value='';drawEd();$('prof').showModal();$('prof').scrollTop=0;$('pf').scrollTop=0};
$('pics').onclick=e=>{const b=e.target.closest('[data-n]');if(b){ed.av=+b.dataset.n;ed.img='';drawEd()}};
$('cols').onclick=e=>{const b=e.target.closest('[data-n]');if(b){ed.col=+b.dataset.n;drawEd()}};
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(im.width,im.height);c.width=c.height=112;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,112,112);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,112,112);ed.img=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(im.src);drawEd()};im.src=URL.createObjectURL(f)};
/* enfeites do nick e do subnick */
let alvo=$('pNick');const prevN=()=>{$('pV').innerHTML=buddy(me||BOT)+`<span class="cut"><b>${fmt($('pNick').value)||'Seu nick'}</b>${bare($('pMsg').value)?` <small>- ${fmt($('pMsg').value)}</small>`:''}</span>`};
['pNick','pMsg'].forEach(i=>{$(i).onfocus=()=>{alvo=$(i);$('fmtA').textContent=i==='pNick'?'Enfeitando: apelido':'Enfeitando: subnick'};$(i).oninput=prevN});
function wrapF(k,v){const f=alvo,t=f.value,all=f.selectionStart===f.selectionEnd,re=new RegExp(`\\[${k}(=[a-z]+)?\\]|\\[\\/${k}\\]`,'gi');if(!t)return f.focus();
  let a=all?0:f.selectionStart,b=all?t.length:f.selectionEnd,x=t.slice(a,b),had=re.test(x);x=x.replace(re,'');if(v!==''&&!(had&&!v))x=`[${k}${v?'='+v:''}]${x}[/${k}]`;
  f.value=t.slice(0,a)+x+t.slice(b);f.focus();f.setSelectionRange(all?f.value.length:a,all?f.value.length:a+x.length);prevN()}
const range=(a,b)=>[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((_,i)=>String.fromCodePoint(a+i)).join('')+[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((_,i)=>String.fromCodePoint(b+i)).join('');
const LET={Manuscrita:range(0x1D4D0,0x1D4EA),'Gótica':range(0x1D56C,0x1D586),Bolinhas:range(0x24B6,0x24D0),Larga:range(0xFF21,0xFF41),'Máquina':range(0x1D670,0x1D68A),Quadrada:range(0x1F130,0x1F130)},AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const MAP=Object.fromEntries(Object.entries(LET).map(([k,v])=>[k,[...v]])),QUAD=Object.fromEntries(MAP.Quadrada.slice(0,26).map((c,i)=>[c,AZ[i]]));
const plainL=t=>[...t].map(c=>QUAD[c]||(/[\u{1D400}-\u{1D7FF}\u24B6-\u24E9\uFF21-\uFF5A]/u.test(c)?c.normalize('NFKC'):c)).join('').normalize('NFC');
function letra(k){const f=alvo,t=f.value,all=f.selectionStart===f.selectionEnd,a=all?0:f.selectionStart,b=all?t.length:f.selectionEnd;
  const conv=x=>{x=plainL(x);return k?[...x.normalize('NFD')].map(c=>{const i=AZ.indexOf(c);return i<0?c:MAP[k][i]}).join('').normalize('NFC'):x};
  let o='',l=0;const x=t.slice(a,b);for(const m of x.matchAll(TAG)){o+=conv(x.slice(l,m.index))+m[0];l=m.index+m[0].length}o+=conv(x.slice(l));f.value=t.slice(0,a)+o+t.slice(b);f.focus();f.setSelectionRange(all?f.value.length:a,all?f.value.length:a+o.length);prevN()}
const SIM='♥ ♡ ★ ☆ ✿ ❀ ♪ ♫ ☾ ☼ ☁ ☂ ☠ ✞ ∞ ღ ♕ ♛ ☮ ☯ ✖ ✔ ➳ ► ◄ ● ○ ◆ ■ ~ • ° ¤ » « ஐ ۞ ๑۩۞۩๑ •°¯`•• ••´¯°• ,.-~*´¨¯¨`*·~-.¸ xX Xx ×º°”˜`”°º× ..::'.split(' ');
const PN={cor:()=>Object.keys(KOR).map(k=>`<button type="button" class="kq" data-f="c" data-v="${k}" style="background:${KOR[k]}" aria-label="Letra ${k}" title="${k}"></button>`).join('')+'<button type="button" data-f="c" data-v="">Tirar cor</button>',
  fundo:()=>Object.keys(KOR).map(k=>`<button type="button" class="kq" data-f="a" data-v="${k}" style="background:${KOR[k]}" aria-label="Fundo ${k}" title="${k}"></button>`).join('')+'<button type="button" data-f="a" data-v="">Tirar fundo</button>',
  emoji:()=>Object.values(EMJ).flat().map(x=>`<button type="button" class="eq" data-t="${x}">${x}</button>`).join('')+EK.map(k=>`<button type="button" class="eq" data-t="${esc(k)}" aria-label="${esc(k)}">${EM[k]}</button>`).join(''),
  simbolo:()=>SIM.map(x=>`<button type="button" class="eq" data-t="${esc(x)}">${esc(x)}</button>`).join(''),
  letra:()=>Object.keys(LET).map(k=>`<button type="button" data-l="${k}">${MAP[k][0]}${MAP[k][27]||MAP[k][1]}${MAP[k][28]||MAP[k][2]} ${k}</button>`).join('')+'<button type="button" data-l="">Abc Normal</button>'};
const painel=k=>{$('fmtT').querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));$('fmtP').innerHTML=PN[k]()};
['fmtT','fmtP'].forEach(i=>{$(i).onpointerdown=e=>{if(e.target.closest('button'))e.preventDefault()};$(i).onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.p)painel(d.p);else if(d.l!==undefined)letra(d.l);else if(d.t){const f=alvo;f.setRangeText(d.t,f.selectionStart,f.selectionEnd,'end');f.focus();prevN()}else if(d.f)wrapF(d.f,d.v)}});
painel('cor');
function encolhe(v){$('me').classList.toggle('rec',v);$('jMin').setAttribute('aria-expanded',!v);$('jMin').setAttribute('aria-label',v?'Mostrar meu cartão':'Recolher meu cartão')}encolhe(store.get('cartao',false));
$('jMin').onclick=()=>{const v=!$('me').classList.contains('rec');store.set('cartao',v);encolhe(v)};$('jMax').onclick=()=>$('mePic').click();
$('jX').onclick=()=>{const m=$('me');m.classList.remove('nao');void m.offsetWidth;m.classList.add('nao');setTimeout(()=>m.classList.remove('nao'),450)};
$('meNick').onclick=$('meMsg').onclick=()=>{$('mePic').click();$('pMsg').scrollIntoView({block:'center'})};
$('lst').onchange=e=>{mini1=e.target.checked;store.set('compacta',mini1);drawList()};
/* menu dos tres pontinhos e configuracoes */
const TWA=(()=>{try{if(document.referrer.startsWith('android-app://io.github.bunnychat.app'))sessionStorage.setItem('twa','1');return sessionStorage.getItem('twa')==='1'}catch{return false}})();
/* capsulas de vidro: alem de tocar, da para deslizar o dedo e soltar em cima da opcao */
let semClique=0;document.addEventListener('pointerdown',()=>{semClique=0},true);document.addEventListener('click',e=>{if(e.isTrusted&&Date.now()<semClique){e.stopImmediatePropagation();e.preventDefault()}},true);
function desliza(cx,eixoY,gat,abre,fecha){let g=null;const L=cx.querySelector('.lente'),Z=()=>[...cx.querySelectorAll('[data-z]')].filter(b=>!b.disabled&&b.offsetWidth);
  const marca=b=>{if(g.b===b)return;g.b?.classList.remove('on');g.b=b;if(!b){cx.classList.remove('desl');return}b.classList.add('on');L.style.width=b.offsetWidth+'px';L.style.height=b.offsetHeight+'px';L.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;if(!cx.classList.contains('desl')){L.style.transition='none';void L.offsetWidth;L.style.transition='';cx.classList.add('desl')}navigator.vibrate?.(8)};
  const ini=e=>{if(e.button||!e.isPrimary||!e.target.closest('[data-z]')&&e.currentTarget===cx)return;g={x:e.clientX,y:e.clientY,on:false,b:null}};
  const fim=ok=>{if(!g)return;const {on,b}=g;b?.classList.remove('on');cx.classList.remove('desl');g=null;if(!on)return;semClique=Date.now()+400;if(ok&&b)b.click();else fecha?.()};
  cx.addEventListener('pointerdown',ini);gat?.addEventListener('pointerdown',ini);
  addEventListener('pointermove',e=>{if(!g||!e.isPrimary)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.on){if(Math.abs(eixoY?dy:dx)<10)return;if(cx.closest('[hidden]'))abre?.();g.on=true}
    let m=null,d=1e9;for(const b of Z()){const q=b.getBoundingClientRect(),k=eixoY?Math.abs(e.clientY-q.top-q.height/2):Math.abs(e.clientX-q.left-q.width/2);if(k<d){d=k;m=b}}
    const q=cx.getBoundingClientRect(),fora=eixoY?e.clientX<q.left-70||e.clientY>q.bottom+50:e.clientY<q.top-60||e.clientY>q.bottom+60;marca(fora?null:m)});
  addEventListener('pointerup',()=>fim(true));addEventListener('pointercancel',()=>fim(false))}
const mnu=on=>{const era=!$('mnP').hidden;$('mnP').hidden=!on;$('mnB').setAttribute('aria-expanded',on);if(!on&&era&&$('mnP').contains(document.activeElement))$('mnB').focus({preventScroll:true})};$('mnB').onclick=()=>mnu($('mnP').hidden);$('mnF').onclick=()=>mnu(false);desliza($('mnP').querySelector('.mnV'),true,$('mnB'),()=>mnu(true),()=>mnu(false));desliza($('mais'),true,$('bMais'),()=>{pop();mais(true)},()=>mais(false));
document.addEventListener('click',e=>{if(!$('mnP').hidden&&!e.target.closest('#mnB'))mnu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')mnu(false)});
$('mnP').addEventListener('click',e=>{if(!e.isTrusted&&e.target.closest('[data-z]'))mnu(false)});
$('cfgB').onclick=()=>{$('lst').checked=mini1;$('snd').checked=!!P.snd;$('cpl').checked=store.get('capaLista',true);$('ntfM').textContent='';$('mzW').hidden=!MOB;$('jnl').checked=store.get('janelinha',true);$('mz').checked=store.get('minz',true);$('ntf').checked=!!(store.get('push',null)&&canPush&&Notification.permission==='granted');soMeu();soConta();
  const A=/Android/.test(navigator.userAgent);if(A){$('apkI').textContent=TWA?'A janelinha rosa que sobe por cima dos outros apps.':'Tem a janelinha rosa que sobe por cima dos outros apps, como no MSN.';$('apkB').textContent=TWA?'Ajustar a janelinha':'Baixar o app Android';$('apkB').href=TWA?'intent://janelinha#Intent;scheme=bunnychat;package=io.github.bunnychat.app;end':'bunny.apk'}
  $('cfg').showModal()};
$('cfgX').onclick=()=>$('cfg').close();$('snd').onchange=e=>{P.snd=e.target.checked;store.set('som',{snd:P.snd});if(P.snd)snd.msg()};
$('per').onclick=()=>{drawW();$('jan').showModal()};
/* codigo de recuperacao da senha */

/* testes e ajuste da janelinha: so para quem cuida do app; no navegador, todos veem o link para baixar */
function soMeu(){$('ntfT').hidden=!cuida||!$('ntf').checked;$('apkW').hidden=!/Android/.test(navigator.userAgent)||TWA&&!cuida}
async function conta(){const {data,error}=await sb.rpc('minha_conta');if(error||!data)return;{const v=cuida;cuida=!!data.cuida;store.set('cuida',cuida);if(!cuida)shut(BOT);if(v!==cuida)paint()}nDen=data.denuncias|0;soMeu();soConta();if(data.suspensa)return suspende(data.suspensa);if(data.existe===false){await sb.auth.signOut({scope:'local'});return location.reload()}if(data.regras===false)depois(pedeRegras);else if(data.recado)depois(()=>recado(data.recado));$('rcB').textContent=data.recuperacao?'Gerar um código novo':'Criar código';$('rcI').textContent=data.recuperacao?'Você já tem um código. Se perdeu, gere outro: o antigo deixa de valer.':'Sem ele, não dá para trocar a senha se você esquecer.';
  $('recW').hidden=data.recuperacao||store.get('recAdiado',0)>Date.now()-2592e5}
function mostraCod(t,c){$('codT').textContent=t;$('codV').textContent=c;$('codM').textContent='';$('cod').showModal()}
async function criaCod(){const {data,error}=await sb.rpc('gerar_recuperacao');if(error)return say('Não consegui criar o código agora. Tente de novo.');$('recW').hidden=true;mostraCod('Guarde este código em um lugar seguro, fora do /bunny. Com ele e o seu e-mail, você cria uma senha nova se esquecer a atual. Ele só aparece agora e vale uma vez.',data);conta()}
$('recY').onclick=criaCod;$('recN').onclick=()=>{store.set('recAdiado',Date.now());$('recW').hidden=true};$('rcB').onclick=()=>{$('cfg').close();criaCod()};
$('codC').onclick=async()=>{try{await navigator.clipboard.writeText($('codV').textContent);$('codM').textContent='Copiado! Cole nas suas notas.'}catch{$('codM').textContent='Não consegui copiar. Anote o código ou tire um print.'}};$('codX').onclick=()=>$('cod').close();
$('oSen').onclick=()=>{pop();const c=cur();confirmar(`Gerar um código para ${who(c).nick} criar uma senha nova? Confirme antes, por ligação ou pessoalmente, que o pedido é mesmo dessa pessoa.`,'Gerar',async()=>{const {data,error}=await sb.rpc('ajudar_com_senha',{p_id:c});if(error)return say('Não consegui gerar agora. Tente de novo.');mostraCod(`Mande este código para ${who(c).nick} por fora do /bunny. Vale por 24 horas e uma vez só. A pessoa usa em "Esqueci minha senha".`,data)})};
$('pX').onclick=()=>$('prof').close();
$('pf').onsubmit=async e=>{e.preventDefault();if($('pfS').disabled)return;const nr=$('pNick').value.trim(),sr=$('pMsg').value.trim(),nk=bare(nr),ms=bare(sr),big=[...nk].length>60?'O apelido passou de 60 letras.':[...ms].length>140?'O subnick passou de 140 letras.':[...nr].length>500||[...sr].length>800?'Tem enfeite demais. Tire algumas cores.':!nk?'Escreva um apelido.':'';
  if(big){$('pE').textContent=big;$('pNick').scrollIntoView({block:'center'});return}
  const {capaF,...en}=ed,velha=P.capa,f=(m)=>{$('caE').textContent=m;$('caE').scrollIntoView({block:'center'});$('pfS').disabled=false;$('pfS').textContent='Salvar'};
  if(capaF){if(!db)return f('Sem conexão. Tente em instantes.');$('pfS').disabled=true;$('pfS').textContent='Salvando…';const p=`${me}/${uid()}.jpg`;let er;try{er=(await sb.storage.from('fotos').upload(p,capaF.b,{contentType:'image/jpeg',cacheControl:'31536000'})).error}catch(x){er=x}
    if(er)return f('Não consegui enviar a foto de fundo. Confira a internet e tente de novo.');guardaFoto(p,capaF.b);fts.set(p,capaF.u);en.capa=p}
  const mo=edM.join(',');P={...en,nick:nk,msg:ms,nr:nr===nk?'':nr,sr:sr===ms?'':sr,song:$('pSong').value.trim(),bio:$('pBio').value.trim(),moods:mo,mem:mo?(mo===moodsDe(P).join(',')?P.mem:Date.now()):0};$('prof').close();drawMe();drawLog();
  if(await saveP()&&velha&&velha!==P.capa){sb.storage.from('fotos').remove([velha]).then(()=>{},()=>{});ftC().then(c=>c.delete('foto/'+velha)).catch(()=>{})}};
/* teclado do celular: a conversa encolhe junto, sem perder o topo nem a ultima mensagem */
let atEnd=true;$('log').addEventListener('scroll',()=>{const L=$('log');atEnd=L.scrollHeight-L.scrollTop-L.clientHeight<90},{passive:true});
new ResizeObserver(()=>{if(atEnd)$('log').scrollTop=$('log').scrollHeight}).observe($('log'));
/* teclado do celular: no iPhone ele cobre a pagina sem encolher nada; o app se ajusta ao pedaco que sobra */
if(window.visualViewport){const V=visualViewport,B=document.body,D=document.documentElement;let tec=false;
 const fit=()=>{if(V.scale>1.05)return;
  const a=document.activeElement,dig=!!a&&(a.isContentEditable||/^(TEXTAREA|INPUT)$/.test(a.tagName)&&!/^(checkbox|radio|color|file|button|range)$/.test(a.type)),alt=D.clientHeight,on=dig&&alt-V.height>100;
  const st=B.style;
  if(on){const h=Math.round(V.height)+'px',t=Math.max(0,Math.round(V.offsetTop))+'px';if(st.height!==h)st.height=h;if(st.top!==t)st.top=t;D.style.setProperty('--vh',h);D.style.setProperty('--vt',t)}
  else if(tec){st.height=st.top='';D.style.removeProperty('--vh');D.style.removeProperty('--vt');if(scrollY||V.offsetTop)scrollTo(0,0)}
  if(on!==tec){tec=on;B.classList.toggle('tec',on);if(atEnd)$('log').scrollTop=$('log').scrollHeight}};
 const ja=()=>{for(const t of[0,60,160,320,520,900])setTimeout(fit,t)};
 V.addEventListener('resize',fit);V.addEventListener('scroll',fit);addEventListener('focusin',ja);addEventListener('focusout',ja);addEventListener('orientationchange',ja)}
let idle;const wake=()=>{clearTimeout(idle);if(auto){auto=false;st='on';setSt();drawMe()}idle=setTimeout(()=>{if(started&&st==='on'&&!(MOB&&document.hidden)){auto=true;st='aw';setSt();drawMe()}},300000)};
['pointerdown','keydown'].forEach(n=>addEventListener(n,wake,true));wake();
document.addEventListener('visibilitychange',paint);
document.addEventListener('visibilitychange',async()=>{if(document.hidden){minimiza();if(open){linha={c:open,t:Math.max(read[open]||0,...[...get(open).values()].map(m=>m.t))}}}else if(db){wake();voltou();const l=linha,f=noFim();if(await sync()){if(l&&l===linha){poeLinha(l.c,l.t);drawLog();if(f&&linha&&open===l.c)vaiLinha()}else drawLog();veFim();paint()}conta()}});
/* ---------- regras, denuncia, moderacao e a propria conta ---------- */
let nDen=0;const depois=f=>{if(document.getElementById('abre'))setTimeout(()=>depois(f),300);else f()},abreD=i=>{if(!$(i).open)$(i).showModal();document.activeElement?.blur?.();$(i).querySelector('.in').scrollTop=0};
['regX','denX','modX','bloX','proX','lnkX'].forEach(i=>$(i).onclick=()=>$(i.slice(0,3)).close());$('denZ').onclick=()=>$('den').close();
function soConta(){$('cMo').hidden=!cuida;$('cMoS').textContent=nDen?`${nDen} ${nDen===1?'denúncia aberta':'denúncias abertas'}`:'Nenhuma denúncia aberta';$('cMo').classList.toggle('tem',!!nDen);const n=blk.size;$('cBlS').textContent=n?`${n} ${n===1?'pessoa':'pessoas'}`:'Ninguém'}
/* regras: so para ler, ou para aceitar antes de continuar */
let regOb=false;function regras(ob){regOb=ob;$('regX').hidden=ob;$('regP').hidden=$('regA').hidden=$('regN').hidden=!ob;$('regE').textContent='';$('regY').textContent=ob?'Aceitar e continuar':'Entendi';abreD('reg')}
const pedeRegras=()=>{if(!$('reg').open||!regOb){if($('reg').open)$('reg').close();regras(true)}};
$('reg').addEventListener('cancel',e=>{if(regOb)e.preventDefault()});$('reg').addEventListener('close',()=>{if(regOb)setTimeout(()=>regOb&&abreD('reg'))});
$('regY').onclick=async()=>{if(!regOb)return $('reg').close();if(!$('rg18').checked||!$('rgRe').checked){$('regE').textContent='Marque as duas opções para continuar.';return}
  $('regY').disabled=true;const {error}=await sb.rpc('aceitar_regras').then(r=>r,()=>({error:1}));$('regY').disabled=false;if(error){$('regE').textContent='Não consegui salvar agora. Tente de novo.';return}regOb=false;$('reg').close();conta()};
$('regN').onclick=()=>confirmar('Sair da sua conta neste aparelho? As regras aparecem de novo quando você voltar.','Sair',sairConta);
$('acL').onclick=e=>{e.preventDefault();regras(false)};$('cRg').onclick=()=>regras(false);
/* recados de quem cuida, e conta suspensa */
let rcdF=null;function recado(r){if($('rcd').open)return;$('rcdT').textContent='Recado do /bunny';$('rcdP').textContent=r.texto;$('rcdY').textContent='Entendi';rcdF=async()=>{$('rcd').close();const {error}=await sb.rpc('recado_visto',{p_id:r.id});if(!error)conta()};abreD('rcd')}
let presa=false;function suspende(ate){if(presa)return;presa=true;clearTimeout(trying);document.querySelectorAll('dialog[open]').forEach(d=>{if(d.id==='reg')regOb=false;d.close()});db=null;if(room){sb.removeChannel(room);room=null}
  $('rcdT').textContent='Conta suspensa';const d=ate==='sempre'?null:new Date(ate);$('rcdP').textContent=d?`A sua conta foi suspensa por ir contra as regras. Você pode voltar em ${d.toLocaleDateString('pt-BR',{day:'numeric',month:'long'})}, às ${d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}.`:'A sua conta foi removida por ir contra as regras do /bunny.';$('rcdY').textContent='Sair da conta';rcdF=sairConta;fimAbre(0);depois(()=>abreD('rcd'))}
$('rcdY').onclick=()=>rcdF?.();$('rcd').addEventListener('cancel',e=>e.preventDefault());$('rcd').addEventListener('close',()=>{if(presa)setTimeout(()=>abreD('rcd'))});
/* denunciar */
let dn=null;const copiaH=(x,k='t')=>k==='n'?'Chamou a atenção':k==='w'?'Mandou uma cena: '+esc(FX[x]||''):gid(x)?gimg(gid(x)):fid(x)?fimg(fid(x)):foto(x)?fotoH(foto(x)):rich(x);
function abreDen(tipo,ref,pessoa,m){if(!db)return say('Ainda sem conexão com a turma. Tente em instantes.');const g=tipo==='grupo';dn={tipo,ref,pessoa};$('denF').reset();$('denF').hidden=false;$('denK').hidden=true;$('denE').textContent='';$('denT').textContent=tipo==='mensagem'?'Denunciar mensagem':g?'Denunciar grupo':'Denunciar perfil';
  $('denQ').innerHTML=g?`<small>Grupo</small>${esc(who('g:'+ref).nick)}`:`<small>${esc(bare(who(pessoa).nick))}</small>${m?copiaH(m.x):'O perfil dessa pessoa: nome, subnick, bio e fotos'}`;$('denW').hidden=g||blk.has(pessoa);$('denN').firstChild.data=`Bloquear ${g?'':bare(who(pessoa).nick)} também`;abreD('den')}
$('denF').onsubmit=async e=>{e.preventDefault();const {tipo,ref,pessoa}=dn,mo=$('denF').elements.mot.value,bl=!$('denW').hidden&&$('denB').checked;if(!mo){$('denE').textContent='Escolha um motivo.';return}$('denS').disabled=true;$('denE').textContent='';
  const {data,error}=await sb.rpc('denunciar',{p_tipo:tipo,p_ref:ref,p_motivo:mo,p_detalhe:$('denO').value.trim()}).then(r=>r,()=>({error:1}));$('denS').disabled=false;
  if(error||data!=='ok'&&data!=='ja'){$('denE').textContent=error?'Não consegui enviar agora. Tente de novo.':data==='limite'?'Você já fez muitas denúncias hoje. Tente amanhã.':'Isso já foi apagado.';return}
  if(bl)await tune('bloquear',pessoa,true);$('denV').hidden=!bl;if(bl)$('denV').innerHTML=`<small>Enquanto isso</small>${esc(bare(who(pessoa).nick))} está na sua lista de bloqueados. Para desfazer, vá em Configurações, Pessoas bloqueadas.`;
  $('denF').hidden=true;$('denK').hidden=false;$('denT').textContent='Denúncia enviada';$('den').querySelector('.in').scrollTop=0;if(cuida)conta()};
$('oDen').onclick=()=>{pop();const c=cur();isG(c)?abreDen('grupo',c.slice(2),''):abreDen('perfil',c,c)};
/* pessoas bloqueadas */
function drawBlo(){const l=[...blk].filter(i=>i===BOT||people.has(i)).sort(byNick);$('bloL').innerHTML=l.map(i=>mini(i,[['desb','Desbloquear']])).join('')||'<p class="zmu">Você não bloqueou ninguém. Para bloquear, segure o nome da pessoa na lista.</p>';soConta()}
$('cBl').onclick=()=>{drawBlo();abreD('blo')};$('bloL').onclick=async e=>{if(await act(e))drawBlo()};
/* moderacao: so para quem cuida */
const MOTI={assedio:'Assédio ou ofensa',golpe:'Golpe ou link suspeito',ameaca:'Ameaça',intimo:'Conteúdo íntimo sem permissão',menor:'Menor de idade em risco',outro:'Outro motivo'},DECI={ignorar:'Ignorada',avisar:'Aviso enviado',apagar:'Conteúdo apagado',suspender:'Suspensão de 7 dias',remover:'Removida do /bunny'},TIPO={mensagem:'Mensagem',perfil:'Perfil',grupo:'Grupo'};
let mdW=null,mdT=false,mdL=[],mdA=true,mdI=null,mdE='';const ha=t=>{const m=Math.max(0,Date.now()-Date.parse(t))/6e4|0;return m<1?'agora':m<60?`há ${m} min`:m<1440?`há ${m/60|0} h`:m<2880?'ontem':new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})};
const resu=d=>d.tipo!=='mensagem'?`${TIPO[d.tipo]}: ${esc(d.copia.split('\n')[0])}`:d.copia_tipo!=='t'?copiaH(d.copia,d.copia_tipo):gid(d.copia)?'GIF':fid(d.copia)?'Figurinha':d.foto?'Foto':rich(d.copia.slice(0,120));
async function pegaMod(){const {data,error}=await sb.rpc('denuncias',{p_abertas:mdA}).then(r=>r,()=>({error:1}));mdE=error?'Não consegui abrir agora. Tente de novo.':'';mdL=data||[];if(cuida&&mdW===null){const r=await sb.rpc('palavras').then(r=>r,()=>({error:1}));if(!r.error&&Array.isArray(r.data))mdW=r.data}if(mdA&&!error){nDen=mdL.length;soConta()}drawMod()}
function drawMod(){const d=mdI&&mdL.find(x=>x.id===mdI);$('modV').hidden=!d;$('modT').textContent=d?'Denúncia':'Moderação';let h;
  if(!d)h=`<div class="zab"><button type="button" data-md="1" aria-pressed="${mdA&&!mdT}">Abertas${nDen?' '+nDen:''}</button><button type="button" data-md="0" aria-pressed="${!mdA&&!mdT}">Resolvidas</button>${mdW?`<button type="button" data-md="2" aria-pressed="${mdT}">Palavras</button>`:''}</div>`+(mdT?`<form id="mwF"><label for="mwP">Palavras que não entram no /bunny</label><div class="zad"><input id="mwP" maxlength="40" autocomplete="off" autocapitalize="none" placeholder="Digite uma palavra"><button class="go">Adicionar</button></div></form><p class="zer" role="alert">${mdE}</p><div class="zpl">${fichas(mdW)}</div><p class="zmu">Vale para mensagens, apelido, subnick, bio e nome de grupo, daqui para a frente. A mensagem não é enviada, e só quem escreveu fica sabendo. O app também pega disfarces como “ex3mplo” e “e x e m p l o”, mas não todos.</p>`:(mdE?`<p class="zer">${mdE}</p>`:mdL.map(x=>`<button type="button" class="zcd" data-dn="${esc(x.id)}"><span class="zl1"><b class="cut">${esc(bare(x.nome))}</b><small>${ha(x.decidido_em||x.criado_em)}</small></span><span class="cut zl2">${resu(x)}</span><span class="ztg">${x.aberta===false||x.decisao?DECI[x.decisao]:MOTI[x.motivo]}</span></button>`).join('')||`<p class="zmu">${mdA?'Nenhuma denúncia aberta. Tudo em paz por aqui.':'Nada resolvido ainda.'}</p>`)+'<p class="zmu">Só quem cuida do /bunny vê esta tela. Aqui aparece apenas o que foi denunciado, nunca a conversa inteira.</p>');
  else{const f=/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.jpg$/.test(d.foto||'')?d.foto:'',im=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.imagem||'')?d.imagem:'',fo=foto(d.copia),b=(k,t,c='')=>`<button type="button" data-de="${k}" class="${c}">${t}</button>`;
    h=`<div class="zli"><span><small>Quem foi denunciado</small>${esc(bare(d.nome))}</span><small>${d.vezes>1?d.vezes+' denúncias':'1ª denúncia'}</small></div><div class="zli"><span><small>Motivo</small>${MOTI[d.motivo]}</span><small>${ha(d.criado_em)}</small></div>
<div class="zci"><small>${d.tipo==='mensagem'?'Mensagem denunciada':d.tipo==='perfil'?'Perfil denunciado':'Nome do grupo'}</small>${d.tipo==='mensagem'?copiaH(d.copia,d.copia_tipo):esc(d.copia).replace(/\n/g,'<br>')+(im?`<br><img class="zim" alt="Foto do perfil" src="${im}">`:'')+(f&&!fo?'<br>'+fotoH({p:f,w:150,h:200}):'')}</div>${d.detalhe?`<div class="zci"><small>Quem denunciou contou</small>${esc(d.detalhe)}</div>`:''}`
    +(d.decisao?`<div class="zci"><small>Decisão, ${ha(d.decidido_em)}</small>${DECI[d.decisao]}${d.suspensa_ate?`. Volta em ${new Date(d.suspensa_ate).toLocaleDateString('pt-BR',{day:'numeric',month:'long'})}`:''}</div>${d.suspensa_ate?'<button type="button" class="zlg" data-ts="1">Tirar a suspensão</button>':''}`
    :`<label>O que fazer?</label><div class="zdc">${b('ignorar','Ignorar')}${d.pessoa_existe&&!d.sou_eu?b('avisar','Mandar aviso'):''}${b('apagar',d.tipo==='mensagem'?'Apagar mensagem':d.tipo==='perfil'?'Limpar perfil':'Trocar o nome')}${d.pessoa_existe&&!d.sou_eu?b('suspender','Suspender 7 dias')+b('remover','Remover do /bunny','zpe w'):''}</div><p class="zmu">A sua decisão fica registrada. Quem denunciou recebe um recado de que foi resolvido.</p>`)+`<p class="zer" role="alert">${mdE}</p>`}
  if($('modI')._h!==h){$('modI').innerHTML=h;$('modI')._h=h}}
$('cMo').onclick=()=>{mdT=false;mdA=true;mdI=null;mdL=[];mdE='';drawMod();abreD('mod');pegaMod()};$('modV').onclick=()=>{mdI=null;mdE='';drawMod()};
const CERT={apagar:['Apagar para todo mundo? Não dá para desfazer.','Apagar'],suspender:['Suspender essa pessoa por 7 dias? Ela não consegue entrar nem mandar mensagens até lá.','Suspender'],remover:['Remover essa pessoa do /bunny? A conta, as fotos e as mensagens dela são apagadas, e o e-mail dela não entra mais. Não dá para desfazer.','Remover']};
async function decide(id,k){mdE='';$('modI').querySelectorAll('button').forEach(b=>b.disabled=true);const {error}=await sb.functions.invoke('conta',{body:{acao:'decidir',id,decisao:k}}).then(r=>r,()=>({error:{}}));$('modI')._h='';
  if(error){let q='';try{q=(await error.context.json()).erro}catch{}mdE={cuida:'Essa pessoa também cuida do /bunny.',ja:'Essa denúncia já foi resolvida.',saiu:'Essa pessoa já saiu do /bunny.'}[q]||'Não consegui agora. Tente de novo.';return drawMod()}
  mdI=null;await pegaMod();$('mod').querySelector('.in').scrollTop=0}
$('modI').onsubmit=async e=>{e.preventDefault();const p=$('mwP').value.trim();if(!p)return;const {data,error}=await sb.rpc('por_palavra',{p_palavra:p}).then(r=>r,()=>({error:1}));mdE=error?'Não consegui agora. Tente de novo.':{curta:'Use de 2 a 40 letras.',ja:'Essa palavra já está na lista.',limite:'A lista chegou ao limite de 200 palavras.'}[data]||'';if(!mdE)mdW=[...mdW,p.toLowerCase()].sort((a,b)=>a.localeCompare(b,'pt'));$('modI')._h='';drawMod();if(mdE)$('mwP').value=p;$('mwP').focus()};
$('modI').onclick=async e=>{const tp=e.target.closest('[data-tp]');if(tp){const p=tp.dataset.tp;tp.disabled=true;const {error}=await sb.rpc('tirar_palavra',{p_palavra:p}).then(r=>r,()=>({error:1}));mdE=error?'Não consegui agora. Tente de novo.':'';if(!error)mdW=mdW.filter(x=>x!==p);$('modI')._h='';return drawMod()}
  const t=e.target.closest('[data-md],[data-dn],[data-de],[data-ts]');if(!t)return;const x=t.dataset;if(x.md==='2'){mdT=true;mdI=null;mdE='';return drawMod()}if(x.md){mdT=false;mdA=x.md==='1';mdL=[];mdI=null;drawMod();return pegaMod()}if(x.dn){mdI=x.dn;mdE='';drawMod();$('modI').scrollTop=0;setTimeout(drawMod,1200);return}
  const d=mdL.find(q=>q.id===mdI);if(!d)return;if(x.ts){t.disabled=true;const {error}=await sb.rpc('tirar_suspensao',{p_pessoa:d.alvo});mdE=error?'Não consegui agora. Tente de novo.':'';$('modI')._h='';return pegaMod()}
  const c=CERT[x.de];c?confirmar(x.de==='apagar'&&d.tipo==='grupo'?'Trocar o nome do grupo para "Grupo"?':x.de==='apagar'&&d.tipo==='perfil'?'Apagar o subnick, a bio e as fotos desse perfil? Não dá para desfazer.':c[0],x.de==='apagar'&&d.tipo==='grupo'?'Trocar':c[1],()=>decide(d.id,x.de)):decide(d.id,x.de)};
/* protecao de cada pessoa, e a pergunta antes de abrir um link */
const fichas=l=>l.map(p=>`<span>${esc(p)}<button type="button" data-tp="${esc(p)}" aria-label="Tirar ${esc(p)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></span>`).join('');
/* copia no aparelho, para a notificacao tambem cobrir */
async function guardaPal(){try{const c=await caches.open('protecao-v1');await c.put('lista',new Response(JSON.stringify(org.cob!==false?org.pal||[]:[])))}catch{}}
function drawPro(){$('prG').checked=org.gol!==false;$('prC').checked=org.cob!==false;$('prL').innerHTML=fichas(org.pal||[])}
const mudaPro=()=>{saveOrg();guardaPal();drawPro();drawLog()};
$('cPr').onclick=()=>{$('prP').value='';$('prE').textContent='';drawPro();abreD('pro')};$('prG').onchange=e=>{org.gol=e.target.checked;mudaPro()};$('prC').onchange=e=>{org.cob=e.target.checked;mudaPro()};
$('prF').onsubmit=e=>{e.preventDefault();const p=$('prP').value.trim().toLowerCase(),l=org.pal||[],n=nrm(p).trim();if(!p)return;const er=n.length<2?'Use pelo menos 2 letras.':l.some(x=>nrm(x).trim()===n)?'Essa palavra já está na sua lista.':l.length>=100?'A sua lista chegou ao limite de 100 palavras.':'';$('prE').textContent=er;if(er)return;org.pal=[...l,p];$('prP').value='';vistas.clear();mudaPro()};
$('prL').onclick=e=>{const b=e.target.closest('[data-tp]');if(b){org.pal=org.pal.filter(x=>x!==b.dataset.tp);mudaPro()}};
let lkU='';function pedeLk(h){let u;try{u=new URL(h)}catch{return}if(!/^https?:$/.test(u.protocol))return;lkU=u.href;$('lnkH').textContent=u.hostname;const r=u.pathname+u.search;$('lnkU').textContent=r.length>1?cutN(r,90):'';abreD('lnk')}
$('lnkN').onclick=()=>$('lnk').close();$('lnkY').onclick=()=>{$('lnk').close();open_(lkU)};const open_=u=>window.open(u,'_blank','noopener,noreferrer');
$('txt').addEventListener('input',()=>{$('nao').hidden=true});
/* ---------- joguinhos na conversa ---------- */
/* o servidor confere cada jogada; aqui so aparece o que ele devolve */
const ondeJ=id=>{for(const [c,m] of conv)if(m.has(id))return c;return null},apJ=i=>i===me?'Você':bare(who(i).nick),papel=j=>j.a===me?'a':j.b===me?'b':j.b?'':'b';
const pedeJ=new Set();async function pegaJ(id){const {data}=await sb.from('jogos').select('*').eq('id',id).limit(1);if(data?.[0])poeJ(data[0]);return data?.[0]}
function poeJ(d){const o=jg.get(d.id);if(o&&Date.parse(o.mudou_em)>Date.parse(d.mudou_em))return;jg.set(d.id,d);drawLog();if(jgA===d.id)drawJ()}
function chegaJ(d){const o=jg.get(d.id);poeJ(d);if(!o||$('jog').open&&jgA===d.id&&!document.hidden)return;const c=ondeJ(d.id);if(!c||quiet(c)||o.mudou_em===d.mudou_em)return;let t='';
  if(d.tipo==='velha'){const q=d.a===me?'a':d.b===me?'b':'',n=q==='a'?d.b:d.a;if(!q||!n||d.tab===o.tab)return;if(d.fim&&!o.fim&&d.fim!==q)t=d.fim==='x'?`Deu velha com <b>${N(who(n))}</b>!`:`<b>${N(who(n))}</b> ganhou no jogo da velha. Quer revanche?`;else if(!d.fim&&d.vez===q)t=`<b>${N(who(n))}</b> jogou. É a sua vez!`}
  else if(d.a===me&&d.fim&&!o.fim&&d.quem)t=d.fim==='g'?`<b>${N(who(d.quem))}</b> acertou a sua palavra!`:'Os balões acabaram. Ninguém acertou a sua palavra!';
  if(t){snd.msg();toast(c,t)}}
/* ---------- enquete ---------- */
const poeV=d=>{const V=vts.get(d.enquete)||vts.set(d.enquete,new Map()).get(d.enquete),o=V.get(d.pessoa);if(o&&Date.parse(o.t)>Date.parse(d.mudou_em))return false;V.set(d.pessoa,{o:d.opcoes||[],t:d.mudou_em});return true},pedeE=new Set();
async function pegaE(id){const [e,w]=await Promise.all([sb.from('enquetes').select('*').eq('id',id).limit(1),sb.from('votos').select('*').eq('enquete',id).limit(500)]);if(e.data?.[0])eqs.set(id,e.data[0]);w.data?.forEach(poeV);drawLog()}
const contaV=id=>{const e=eqs.get(id),V=[...(vts.get(id)||[])].filter(([,x])=>x.o.length),q=e.opcoes.map((_,k)=>V.filter(([,x])=>x.o.includes(k)).map(([p])=>p));return{q,n:V.length,eu:vts.get(id)?.get(me)?.o||[]}};
function cardE(m,n,u){const e=eqs.get(m.i),eu=mine(m);if(!e){if(db&&!pedeE.has(m.i)){pedeE.add(m.i);pegaE(m.i)}return `<div class="enq" data-m="${esc(m.i)}"${u}><small>Abrindo a enquete…</small></div>`}
  const {q,n:tot,eu:meu}=contaV(m.i),mx=Math.max(1,...q.map(x=>x.length));
  return `<div class="enq${e.encerrada?' fim':''}" data-m="${esc(m.i)}"${u}><small>${e.encerrada?'Enquete encerrada':e.varias?'Enquete · pode marcar mais de uma':'Enquete · escolha uma'}</small><b class="eqP">${esc(e.pergunta)}</b>${e.opcoes.map((o,k)=>`<button type="button" class="eqO" data-vt="${k}" data-ve="${esc(m.i)}" aria-pressed="${meu.includes(k)}"${e.encerrada?' disabled':''}><i style="width:${tot?Math.round(q[k].length/tot*100):0}%"${e.encerrada&&q[k].length===mx?' class="ga"':''}></i><u class="${e.varias?'qd':''}"></u><span>${esc(o)}</span><em>${q[k].length||''}</em></button>`).join('')}<div class="eqR"><span>${tot?`${tot} ${tot===1?'pessoa votou':'pessoas votaram'}`:'Ninguém votou ainda'}</span>${tot?`<button type="button" data-vq="${esc(m.i)}">Ver votos</button>`:''}${eu&&!e.encerrada?`<button type="button" data-vx="${esc(m.i)}">Encerrar</button>`:''}</div>${rePil(m)}</div>`}
async function vota(id,k){const e=eqs.get(id);if(!e||e.encerrada||!db)return;const a=vts.get(id)?.get(me),v=a?.o||[],o=v.includes(k)?v.filter(x=>x!==k):e.varias?[...v,k].sort():[k];poeV({enquete:id,pessoa:me,opcoes:o,mudou_em:a?.t||'2000-01-01'});drawLog();if(vtA===id)drawVt();
  const {data,error}=await sb.rpc('votar',{p_id:id,p_opcoes:o}).then(r=>r,()=>({error:{}}));if(error||data!=='ok'){vts.get(id).set(me,a||{o:[],t:'2000-01-01'});drawLog();if(data==='acabou'){say('Essa enquete já foi encerrada.');pegaE(id)}else say('Seu voto não foi registrado. Tente de novo.')}}
let vtA='';function drawVt(){const e=eqs.get(vtA);if(!e)return;const {q}=contaV(vtA);$('vtP').textContent=e.pergunta;$('vtL').innerHTML=e.opcoes.map((o,k)=>`<div class="vtO"><b>${esc(o)}<em>${q[k].length}</em></b>${q[k].length?q[k].map(i=>`<span><i>${pic(i===me?P:who(i))}</i>${i===me?'Você':N(who(i))}</span>`).join(''):'<small>Nenhum voto</small>'}</div>`).join('')}
$('vtX').onclick=()=>$('vt').close();$('vt').addEventListener('close',()=>{vtA=''});
/* criar */
const eqI=()=>[...$('eqL').querySelectorAll('input')],eqMais=()=>{const l=eqI();if(l.length<6&&l.every(x=>x.value.trim())){const i=document.createElement('input');i.maxLength=60;i.autocomplete='off';i.placeholder='Mais uma opção';i.setAttribute('aria-label','Opção '+(l.length+1));$('eqL').append(i)}};
$('bEnq').onclick=()=>{if(!db)return say('Ainda sem conexão com a turma. Tente em instantes.');mais(false);$('eqF').reset();$('eqE').textContent='';$('eqL').innerHTML='';for(const k of[1,2])$('eqL').insertAdjacentHTML('beforeend',`<input maxlength="60" autocomplete="off" placeholder="Opção ${k}" aria-label="Opção ${k}">`);abreX('enq');$('eqQ').focus()};
$('eqL').oninput=eqMais;$('eqF').addEventListener('input',()=>{$('eqE').textContent=''});$('eqX').onclick=()=>$('enq').close();let eqW=false;
$('eqF').onsubmit=async e=>{e.preventDefault();if(eqW)return;const q=$('eqQ').value.trim(),o=eqI().map(x=>x.value.trim()).filter(Boolean),E=t=>{$('eqE').textContent=t};if(!q)return E('Escreva a pergunta.');if(o.length<2)return E('Coloque pelo menos duas opções.');if(new Set(o.map(x=>x.toLowerCase())).size<o.length)return E('Tem duas opções iguais.');
  eqW=true;E('Mandando…');const c=open,id=uid(),{error}=await sb.rpc('criar_enquete',{p_id:id,p_pergunta:q,p_opcoes:o,p_varias:$('eqV').checked,p_para:c===ALL||isG(c)?null:c,p_grupo:isG(c)?c.slice(2):null}).then(r=>r,()=>({error:{}}));eqW=false;
  if(error)return E(error.message==='palavra'?REC.palavra:error.message==='rapido'?REC.rapido:error.code==='42501'?'Não dá para mandar enquete nesta conversa agora.':'Não consegui mandar. Tente de novo.');
  if(!get(c).has(id))get(c).set(id,{i:id,t:Date.now(),k:'t',x:'enquete:nova',a:me,r:'',d:false});await pegaE(id);$('enq').close();if(open===c){linha=null;drawLog(true)}paint()};
function cardJ(m,n,u){const t=jogoDe(m.x),j=jg.get(m.i),eu=mine(m),q=j&&papel(j);let s='Abrindo o jogo…',b='';if(!j&&db&&!pedeJ.has(m.i)){pedeJ.add(m.i);pegaJ(m.i)}
  if(j&&t==='velha'){const o=j.b?esc(apJ(q==='a'?j.b:j.a)):'';s=j.fim==='x'?'Deu velha!':j.fim?(q&&j.b&&(j.a===me||j.b===me)?(j.fim===q?'Você ganhou!':`${o} ganhou!`):`${esc(apJ(j.fim==='a'?j.a:j.b))} ganhou!`):!j.b&&eu?'Esperando alguém entrar':j.a!==me&&j.b!==me&&j.b?`${esc(apJ(j.a))} contra ${esc(apJ(j.b))}`:j.vez===q?'É a sua vez!':`Vez de ${o||'quem entrar'}`;b=!j.fim&&j.vez===q&&q?'Jogar':'Ver o jogo'}
  if(j&&t==='baloes'){s=j.fim==='g'?`${esc(apJ(j.quem))} acertou: ${esc(j.palavra)}`:j.fim?`Ninguém acertou: ${esc(j.palavra)}`:j.erros?`Sobraram ${6-j.erros} ${j.erros===5?'balão':'balões'}`:'Salve os balões da coelhinha';b=j.fim||eu?'Ver o jogo':'Adivinhar'}
  return `<div class="jc" data-m="${esc(m.i)}"${u}><i><img src="jogo-${t==='velha'?'cara':'cor'}.webp" alt=""></i><span><b>${t==='velha'?`${eu?'Você':n} chamou para o jogo da velha`:`${eu?'Você':n} escolheu uma palavra`}</b><em>${s}</em></span>${b?`<button type="button" data-jg="${esc(m.i)}" class="${b==='Ver o jogo'?'':'go'}">${b}</button>`:''}${rePil(m)}</div>`}
let jgA='',jgO=false;const telaJ=(t,k)=>{$('jogT').textContent=t+'.exe';['jgM','jgP','jgV','jgB'].forEach(i=>$(i).hidden=i!==k)},abreX=i=>{if(!$(i).open)$(i).showModal();document.activeElement?.blur?.();$(i).scrollTop=0};
const REC={palavra:'Tem uma palavra aí que não entra no /bunny.',dados:'Use só letras, sem números. Cada palavra pode ter até 14.',rapido:'Calma! Espere um minuto e tente de novo.'};
$('jogX').onclick=()=>$('jog').close();$('jog').addEventListener('close',()=>{jgA=''});
$('bJog').onclick=()=>{if(!db)return say('Ainda sem conexão com a turma. Tente em instantes.');jgA='';$('jgE').textContent='';telaJ('jogos','jgM');abreX('jog')};
async function criaJ(tipo,w,d,er){if(jgO)return;jgO=true;const c=open,id=uid();er.textContent='Mandando…';const {error}=await sb.rpc('criar_jogo',{p_id:id,p_tipo:tipo,p_para:c===ALL||isG(c)?null:c,p_grupo:isG(c)?c.slice(2):null,p_palavra:w,p_dica:d}).then(r=>r,()=>({error:{}}));jgO=false;
  if(error){er.textContent=REC[error.message]||(error.code==='42501'?'Não dá para jogar nesta conversa agora.':'Não consegui mandar. Tente de novo.');return}
  if(!get(c).has(id))get(c).set(id,{i:id,t:Date.now(),k:'t',x:'jogo:'+tipo,a:me,r:'',d:false});await pegaJ(id);$('jog').close();$('jgP').reset();if(open===c)drawLog(true);paint()}
$('jgM').onclick=e=>{const k=e.target.closest('[data-jn]')?.dataset.jn;if(k==='velha')criaJ('velha',null,null,$('jgE'));if(k==='baloes'){$('jgF').textContent='';telaJ('balões','jgP');$('jgW').focus()}};
$('jgP').onsubmit=e=>{e.preventDefault();criaJ('baloes',$('jgW').value,$('jgD').value,$('jgF'))};
function abreJ(id){const j=jg.get(id);if(!j)return;jgA=id;jbV='';drawJ();abreX('jog')}
const JR={cheio:'Outra pessoa já entrou neste jogo.',espere:'Ainda não é a sua vez.',acabou:'Esse jogo já acabou.',ocupada:'Essa casa já está ocupada.',ja:'Essa letra já foi.',sua:'A palavra é sua. Deixe a turma adivinhar!'};let jgR='';
async function lance(x){const id=jgA;if(jgO||!id)return;jgO=true;jgR='';drawJ();const {data,error}=await sb.rpc('jogar',{p_id:id,p_lance:x}).then(r=>r,()=>({error:1}));jgO=false;jgR=error?'Não consegui jogar. Confira a internet.':JR[data]||'';await pegaJ(id);drawJ()}
function drawJ(){const j=jg.get(jgA);if(!j)return;const q=papel(j),meu=j.a===me||j.b===me;
  if(j.tipo==='velha'){telaJ('velha','jgV');$('jv0').lastChild.textContent=apJ(j.a);$('jv1').lastChild.textContent=j.b?apJ(j.b):q==='b'?'Você':'Quem entrar';$('jvP').textContent=`${j.pa} x ${j.pb}`;$('jv0').className=!j.fim&&j.vez==='a'?'vez':'';$('jv1').className=!j.fim&&j.vez==='b'?'vez':'';$('jvT').className=j.fim?'fim':'';
    [...$('jvT').children].forEach((b,i)=>{const p=j.tab[i];if(b.dataset.p!==p){b.dataset.p=p;b.innerHTML=p==='.'?'':`<img alt="" src="jogo-${p==='a'?'cara':'cor'}.webp">`;b.setAttribute('aria-label',`Casa ${i+1}, ${p==='.'?'vazia':p==='a'?'coelhinha':'coração'}`)}b.disabled=jgO||!!j.fim||p!=='.'||j.vez!==q;b.classList.toggle('bom',!!j.fim&&j.linha.includes(i+1))});
    const o=q==='a'?j.b:j.a;$('jvS').textContent=jgR||(j.fim==='x'?'Deu velha! + 2 cenouras':j.fim?(meu&&j.fim===q?'Você ganhou! + 3 cenouras':`${apJ(j.fim==='a'?j.a:j.b)} ganhou! + 3 cenouras`):!q?`Vez de ${apJ(j.vez==='a'?j.a:j.b)}`:j.vez===q?'Sua vez!':j.b||j.a!==me?`Esperando ${apJ(o)} jogar`:'Esperando alguém entrar');if(!jgR&&j.fim&&ondeJ(j.id)===ALL)$('jvS').textContent=$('jvS').textContent.split(' + ')[0];
    $('jvA').hidden=!j.fim||!j.b||!meu;$('jvN').disabled=jgO}
  else drawB(j)}
$('jvT').onclick=e=>{const b=e.target.closest('[data-c]');if(b)lance(b.dataset.c)};$('jvN').onclick=()=>lance('denovo');
const BAL=[[92,64,0],[150,34,-22],[212,24,26],[272,40,-10],[322,78,14],[196,84,-30]],ORD=[0,4,2,1,3,5];let jbV='';
$('jbS').innerHTML='<g id="jbG"><g>'+BAL.map(([x,y],i)=>`<line id="jl${i}" x1="${x}" y1="${y+30}" x2="180" y2="212" stroke="#fff" stroke-width="1.800" opacity=".9"/>`).join('')+BAL.map(([x,y,g],i)=>`<image id="jb${i}" class="bal" href="jogo-cor.webp" x="${x-33}" y="${y-33}" width="66" height="66" style="filter:hue-rotate(${g}deg)"/>`).join('')+'<image href="jogo-voa.webp" x="113" y="96" width="198" height="198"/></g></g>';
function drawB(j){telaJ('balões','jgB');const eu=j.a===me,n=6-j.erros,v=j.id+(j.fim||'');ORD.forEach((k,i)=>{const f=i<j.erros;$('jb'+k).classList.toggle('foi',f);$('jl'+k).classList.toggle('foi',f)});$('jbG').style.transform=`translateY(${j.erros*7}px)`;$('jbS').setAttribute('aria-label',`Coelhinha voando com ${n} balões`);
  const d=j.palavra||j.mascara;$('jbD').textContent=j.dica?`Dica de ${eu?'você':apJ(j.a)}: ${j.dica}`:`${eu?'Você':apJ(j.a)} escolheu a palavra`;$('jbP').innerHTML=(()=>{let i=0;return d.split(' ').map(w=>{const s=[...w].map(c=>{const f=j.mascara[i++]==='_';return `<i class="${f&&j.fim?'falta':''}">${c==='_'?'':esc(c.toUpperCase())}</i>`}).join('');i++;return `<span>${s}</span>`}).join('')})();
  $('jbM').textContent=jgR||(j.fim==='g'?`${apJ(j.quem)} acertou!${ondeJ(j.id)===ALL?'':` + ${8-j.erros} cenouras`}`:j.fim?'Os balões acabaram. Ela foi tirar um cochilo':eu?'A turma está adivinhando':n===1?'É o último balão!':j.erros?`Sobraram ${n} balões`:'Escolha uma letra');
  $('jbK').hidden=!!j.fim||eu;$('jbK').querySelectorAll('button').forEach(b=>{const l=b.dataset.l,u=j.letras.includes(l),ok=u&&semAc(j.mascara).toUpperCase().includes(l);b.disabled=jgO||u;b.className=u?(ok?'sim':'nao'):''});
  if(!j.fim){$('jbI').hidden=true;$('jbS').style.display='';$('jbC').className='';jbV=v;return}
  const mostra=()=>{if(jgA!==j.id)return;$('jbS').style.display='none';$('jbC').className=j.fim==='g'?'':'noite';const f=$('jbI');f.className=j.fim==='g'?'oi':'';f.src=j.fim==='g'?'pet-danca.webp':'pet-dorme.webp';f.alt=j.fim==='g'?'Coelhinha dançando':'Coelhinha dormindo';f.hidden=false};if(jbV===j.id)setTimeout(mostra,750);else if(jbV!==v)mostra();jbV=v}
$('jbK').onclick=e=>{const l=e.target.dataset.l;if(l)lance(l)};
document.addEventListener('keydown',e=>{if(!$('jog').open||$('jgB').hidden||e.ctrlKey||e.metaKey||e.altKey)return;const l=semAc(e.key).toUpperCase(),j=jg.get(jgA);if(/^[A-Z]$/.test(l)&&j&&!j.fim&&j.a!==me&&!j.letras.includes(l))lance(l)});
/* ---------- coelhinha.exe: cada conversa cuida da sua ---------- */
const petC=d=>d.grupo?'g:'+d.grupo:d.a===me?d.b:d.a,PB={fome:'Barriguinha',energia:'Energia',carinho:'Carinho'};let ptA='',ptT,ptU='',ptAn='',ptOc=false,ptTi;
const petJa=d=>{const h=Math.max(0,(Date.now()-Date.parse(d.mudou_em))/36e5);let e=d.energia,z=d.dormindo;if(z){e=Math.min(5,e+Math.min(h,8));if(h>8){z=false;e-=(h-8)/8}}else e-=h/8;return{...d,dormindo:z,energia:Math.max(0,e),fome:Math.max(0,d.fome-h/6),carinho:Math.max(0,d.carinho-h/10)}};
const PV={};async function petV(k){if(ptAn===k)return;ptAn=k;PV[k]??=fetch(k==='oi'?'coelhinha-hd.webp':`pet-${k}.webp`).then(r=>r.ok?r.blob():null).catch(()=>{delete PV[k];return null});const b=await PV[k];if(ptAn!==k||!b)return;const v=ptU;ptU=URL.createObjectURL(b);$('ptB').src=ptU;if(v)setTimeout(()=>URL.revokeObjectURL(v),800)}
const petF=t=>{$('ptL').textContent=t;$('ptL').hidden=!t},petG=t=>{const g=$('ptG');g.textContent=t;g.classList.remove('vai');void g.offsetWidth;g.classList.add('vai')};
const humor=p=>p.fome<1.5?'Tô com fominha…':p.energia<1.5?'Que soninho…':p.carinho<1.5?'Me dá atenção?':['Que dia lindo!','Cadê a turma?','Tô me sentindo diva','Bora jogar?'][new Date().getMinutes()%4];
const ATO={come:'deu cenoura',brinca:'brincou com ela',dorme:'pôs ela para dormir',acorda:'acordou ela',nome:'escolheu o nome'};
function drawPet(){const d=pets.get(ptA);if(!d)return;const p=petJa(d);$('ptT').textContent=d.nome+'.exe';$('ptS').classList.toggle('zz',p.dormindo&&!ptOc);
  $('ptR').innerHTML=Object.keys(PB).map(k=>{const v=Math.round(p[k]);return `<div role="img" aria-label="${PB[k]}: ${v} de 5"><span>${PB[k]}</span><p class="${v<2?'pouco':''}">${[1,2,3,4,5].map(i=>`<u class="${i>v?'v':''}"></u>`).join('')}</p></div>`}).join('');
  $('ptQ').textContent=d.cenouras;$('ptD').textContent=p.dormindo?'Acordar':'Dormir';$('ptA').querySelectorAll('button').forEach(b=>{b.disabled=ptOc||p.dormindo&&b.dataset.at!=='dorme'});
  $('ptO').textContent=d.ato&&d.quem?`${apJ(d.quem)} ${ATO[d.ato]||'cuidou dela'} ${ha(d.ato_em)}`:'Cuidem dela juntos. Jogar rende cenouras!';if(!ptOc){petV(p.dormindo?'dorme':'oi');petF(p.dormindo?'':ptFa||humor(p))}}
let ptFa='';
function petAto(d){const k=d.ato,M={come:['come','','+ comida','Nham! Obrigada!',2700],brinca:['danca','Uhuuu!','+ carinho','De novo, de novo!',5900],dorme:['dorme','','+ energia','',900],acorda:['oi','Bom dia, turma!','','Bom dia, turma!',900],nome:['oi','Amei meu nome!','','Amei meu nome!',900]}[k];if(!M)return drawPet();clearTimeout(ptT);ptOc=true;ptAn='';ptFa=M[3];drawPet();petV(M[0]);petF(M[1]);if(k==='dorme')$('ptS').classList.add('zz');if(M[2])setTimeout(()=>petG(M[2]),k==='dorme'?100:1300);
  ptT=setTimeout(()=>{ptOc=false;drawPet();setTimeout(()=>{ptFa='';if($('pet').open&&!ptOc)drawPet()},6000)},M[4])}
function chegaPet(d){const c=petC(d),o=pets.get(c);if(o&&Date.parse(o.mudou_em)>Date.parse(d.mudou_em))return;pets.set(c,d);if(ptA!==c||!$('pet').open)return;if(d.ato&&o?.ato_em!==d.ato_em)petAto(d);else drawPet()}
$('bPet').onclick=async()=>{if(!db)return say('Ainda sem conexão com a turma. Tente em instantes.');const c=open;ptA=c;ptAn='';ptOc=false;ptFa='';$('ptF').hidden=true;$('ptO').textContent='';petF('');if(pets.has(c))drawPet();else petV('oi');abreX('pet');
  const {data,error}=await sb.rpc('coelhinha',{p_conversa:isG(c)?c:c}).then(r=>r,()=>({error:1}));if(ptA!==c)return;if(error||!data){$('ptO').textContent='Não consegui chamar a coelhinha. Tente de novo.';return}pets.set(c,data);drawPet();clearInterval(ptTi);ptTi=setInterval(()=>{if($('pet').open&&!ptOc)drawPet()},60000)};
$('ptX').onclick=()=>$('pet').close();$('pet').addEventListener('close',()=>{ptA='';clearInterval(ptTi);clearTimeout(ptT)});
const PE={cenoura:'Acabaram as cenouras! Joguem para ganhar mais, ou esperem as 3 de amanhã',cheia:'Não cabe mais nada!',cansada:'Cansei! Deixa eu dormir?',dormindo:'Shhh… ela está dormindo',palavra:'Esse nome não entra no /bunny',dados:'Use até 16 letras',nada:'Ela já acordou!'};
async function cuida1(ato,nome){if(ptOc)return;const c=ptA;ptOc=true;drawPet();const {data,error}=await sb.rpc('cuidar',{p_conversa:c,p_ato:ato,p_nome:nome??null}).then(r=>r,()=>({error:1}));if(!error&&data?.ato_em&&pets.get(c)?.ato_em===data.ato_em)return;ptOc=false;if(ptA!==c)return;if(error||data?.erro){ptFa=error?'Sem internet agora':PE[data.erro]||'Tente de novo';if(data?.erro==='nada'){const r=await sb.rpc('coelhinha',{p_conversa:c});if(r.data)pets.set(c,r.data)}drawPet();setTimeout(()=>{ptFa=''},5000);return}
  const o=pets.get(c);if(o?.ato_em===data.ato_em)return;pets.set(c,data);petAto(data)}
$('ptA').onclick=e=>{const k=e.target.closest('[data-at]')?.dataset.at;if(k)cuida1(k==='dorme'&&petJa(pets.get(ptA)).dormindo?'acorda':k)};
$('ptN').onclick=()=>{const f=$('ptF');f.hidden=!f.hidden;if(!f.hidden){$('ptI').value=pets.get(ptA)?.nome||'';$('ptI').focus();$('ptI').select()}};$('ptF').onsubmit=e=>{e.preventDefault();const n=$('ptI').value.trim();if(!n)return;$('ptF').hidden=true;cuida1('nome',n)};
/* baixar os dados: um arquivo so, com as fotos dentro */
const emUrl=b=>new Promise((f,r)=>{const x=new FileReader();x.onload=()=>f(x.result);x.onerror=r;x.readAsDataURL(b)});let dados=false;
$('cDa').onclick=async()=>{if(dados||!db)return;dados=true;const d=t=>$('cDaS').textContent=t;d('Juntando tudo…');try{const {data:x,error}=await sb.rpc('meus_dados');if(error||!x)throw 0;
  const im=new Map(),nomes=[...new Set([x.perfil.capa,...x.mensagens.map(m=>foto(m.texto)?.p)].filter(Boolean))];let n=0;for(const p of nomes){d(`Juntando as fotos: ${++n} de ${nomes.length}`);const r=await sb.storage.from('fotos').download(p).then(r=>r,()=>({}));if(r.data)im.set(p,await emUrl(new Blob([r.data],{type:'image/jpeg'})))}
  const fg=new Map(x.figurinhas.map(f=>[f.id,f.img])),I=(u,t)=>u?`<img src="${esc(u)}" alt="${t}">`:`[${t}]`,p=x.perfil,li=l=>l.length?l.map(esc).join(', '):'Nenhum',tx=m=>jogoDe(m.texto)?`[${JN[jogoDe(m.texto)]}]`:m.tipo==='n'?'[chamou a atenção]':m.tipo==='w'?'[cena]':foto(m.texto)?I(im.get(foto(m.texto).p),'foto'):fid(m.texto)?I(fg.get(fid(m.texto)),'figurinha'):esc(m.texto);
  const H=`<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Meus dados no /bunny</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:720px;margin:auto;padding:24px 18px;color:#2b1820}h1,h2{color:#c93a72}img{max-width:220px;border-radius:12px;display:block;margin:6px 0}li{margin:0 0 10px;overflow-wrap:anywhere}small{color:#806070;display:block}ul{list-style:none;padding:0}</style><h1>Meus dados no /bunny</h1><p>Gerado em ${new Date().toLocaleString('pt-BR')}</p><h2>Perfil</h2><p>Apelido: ${esc(p.apelido)}<br>E-mail: ${esc(x.email)}<br>Subnick: ${esc(p.frase)}<br>Bio: ${esc(p.bio)}<br>Desde: ${new Date(p.criado_em).toLocaleDateString('pt-BR')}</p>${p.foto?I(p.foto,'foto do perfil'):''}${p.capa?I(im.get(p.capa),'capa'):''}<h2>Amigos</h2><p>${li(x.amigos)}</p><h2>Grupos</h2><p>${li(x.grupos)}</p><h2>Figurinhas que criei (${x.figurinhas.length})</h2>${x.figurinhas.map(f=>I(f.img,'figurinha')).join('')}<h2>Mensagens que mandei (${x.mensagens.length})</h2><ul>${x.mensagens.map(m=>`<li><small>${new Date(m.quando).toLocaleString('pt-BR')} para ${esc(m.onde||'quem já saiu')}</small>${tx(m)}</li>`).join('')}</ul></html>`;
  const u=URL.createObjectURL(new Blob([H],{type:'text/html'})),a=document.createElement('a');a.href=u;a.download='meus-dados-bunny.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);d('Pronto! O arquivo está nos seus downloads')}catch{d('Não consegui agora. Toque para tentar de novo')}dados=false};
/* excluir a conta */
$('cEx').onclick=()=>{$('excP').value='';$('excE').textContent=cuida?'Você cuida do /bunny. Antes de excluir a conta, passe esse cuidado para outra pessoa.':'';$('excY').disabled=cuida;abreD('exc')};$('excN').onclick=()=>$('exc').close();
$('excF').onsubmit=async e=>{e.preventDefault();$('excE').textContent='';$('excY').disabled=true;$('excY').textContent='Excluindo…';const {error}=await sb.functions.invoke('conta',{body:{acao:'excluir',senha:$('excP').value}}).then(r=>r,()=>({error:{}}));$('excP').value='';$('excY').disabled=false;$('excY').textContent='Excluir';
  if(error){let q='';try{q=(await error.context.json()).erro}catch{}$('excE').textContent={senha:'A senha não confere.',espere:'Muitas tentativas. Espere um pouco.',cuida:'Você cuida do /bunny. Passe esse cuidado para outra pessoa antes.'}[q]||'Não consegui agora. Tente de novo.';return}
  const f=()=>{try{localStorage.clear()}catch{}};addEventListener('pagehide',f);await sairConta()};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
/* ---------- versao nova: compara com a que esta no site e oferece atualizar ---------- */
const VER=62;let novaT=0,novaX=0,novaN=0;
function atualiza(){store.set('atualizou',{v:novaN,t:Date.now()});try{sessionStorage.setItem('volta',JSON.stringify({d:drafts,o:open||''}))}catch{}location.reload()}
function mostraNova(){if(document.getElementById('nova')||novaX>Date.now())return;const b=document.createElement('div');b.className='pp';b.id='nova';b.setAttribute('role','status');
  b.innerHTML=`<div class="ph"><img src="toy-192.png" alt=""><span>/bunny</span><button type="button" class="px" aria-label="Agora não">${S(12,'<path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')}</button></div><div class="nv"><b>Chegou uma versão nova!</b><p>Toque em Atualizar, ou feche o app e abra de novo.</p><button type="button" class="go">Atualizar</button></div>`;
  b.querySelector('.px').onclick=()=>{novaX=Date.now()+36e5;b.remove()};b.querySelector('.go').onclick=e=>{e.target.disabled=true;e.target.textContent='Atualizando…';atualiza()};$('toasts').prepend(b)}
async function procuraNova(){if(Date.now()-novaT<45000)return;novaT=Date.now();try{
  const r=await fetch('sw.js?v='+novaT,{cache:'no-store'});if(!r.ok)return;const v=+(/app-v(\d+)/.exec(await r.text())||[])[1]||0;if(v<=VER)return;
  const a=store.get('atualizou',{});if(a.v===v&&Date.now()-a.t<6e5)return;const outra=v!==novaN;novaN=v;navigator.serviceWorker?.getRegistration().then(g=>g?.update()).catch(()=>{});
  mostraNova();
  if(outra&&document.hidden&&store.get('avisouV',0)<v&&await curSub()&&Notification.permission==='granted'){store.set('avisouV',v);(await navigator.serviceWorker.getRegistration())?.showNotification('Chegou uma versão nova do /bunny',{body:'Toque para atualizar, ou feche o app e abra de novo.',icon:'toy-192.png',badge:'selo.png',tag:'versao',silent:true,data:{conversa:''}})}
}catch{}}
setTimeout(procuraNova,20000);setInterval(procuraNova,6e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)procuraNova()});addEventListener('online',procuraNova);
if(cvL){mode(true);$('inv').value=cvL.toUpperCase()}
enter().catch(()=>fimAbre(0));
}
