/* Mes fiches — application autonome (aucune dépendance à un service externe hormis l'IA optionnelle) */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* couleurs pastel */
const PALETTE=['#ffc9c2','#ffdcb8','#fff0a8','#d5ecc2','#c8f0d4','#bfeee8','#c7e3ff','#d3d6ff','#e3d4ff','#ffd1e6','#eadfcf','#e2e2e8'];
const ACCENTS=['#cdbfff','#b9d8ff','#bfeedd','#ffd0b5','#ffc9dc','#fff0a8','#d7e8c6','#e4dfd6'];
const okc=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c.toLowerCase():'#e2e2e8';
const rgb=h=>{const n=parseInt(okc(h).slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const rl=h=>rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
const cr=(a,b)=>{const x=rl(a),y=rl(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* texte automatique : encre foncée ou claire, celle qui contraste le plus avec le fond */
const DARK='#2b2935',LIGHT='#ffffff';
const onC=h=>cr(h,DARK)>=cr(h,LIGHT)?DARK:LIGHT;
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))};
const toHsl=h=>{let[r,g,b]=rgb(h).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let s=0,hh=0;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh/=6}return[hh,s,l]};
const fromHsl=(h,s,l)=>{const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return hex([f(0),f(8),f(4)].map(v=>v*255))};
/* version soutenue d'une couleur pastel (puces, liens, petits repères lisibles sur papier) */
const deep=c=>{const[h,s,l]=toHsl(okc(c));return fromHsl(h,s<.08?s:Math.min(.55,Math.max(.38,s*.6)),.42)};
/* version douce d'une couleur quelconque (convertit les anciennes couleurs vives) */
const pastel=c=>{const[h,s,l]=toHsl(okc(c));if(l>.8)return okc(c);return fromHsl(h,s<.08?s:Math.min(.85,Math.max(.55,s)),.86)};
const scv=c=>{c=okc(c);return `--sc:${c};--on:${onC(c)};--t1:${mix(c,'#ffffff',.6)};--t2:${mix(c,'#ffffff',.15)};--sd:${deep(c)}`};
const fmtDate=t=>{if(!t)return'';const d=new Date(t),n=new Date();const y=new Date(n);y.setDate(n.getDate()-1);
 if(d.toDateString()===n.toDateString())return d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
 if(d.toDateString()===y.toDateString())return'Hier';
 return d.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:d.getFullYear()===n.getFullYear()?undefined:'numeric'})};

const IC={home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9v11h5v-6h4v6h5V9"/>',plus:'<path d="M12 5v14M5 12h14"/>',back:'<path d="M15 19l-7-7 7-7"/>',share:'<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M6 11H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1h-1"/>',
toc:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".6"/><circle cx="4.5" cy="12" r=".6"/><circle cx="4.5" cy="18" r=".6"/>',ul:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".9"/><circle cx="4.5" cy="12" r=".9"/><circle cx="4.5" cy="18" r=".9"/>',
ol:'<path d="M10 6h10M10 12h10M10 18h10M4 4.5l1.5-.5v4M3.8 14.5c.3-.8 2.4-.9 2.2.4-.1.7-2.2 1.8-2.2 2.6h2.4"/>',check:'<circle cx="6" cy="7" r="3"/><path d="M4.7 7l1 1 1.7-2M12 7h9M12 17h9"/><circle cx="6" cy="17" r="3"/>',
table:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M3 15h18M9 4v16M15 4v16"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="M21 16l-5-5-9 9"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.5"/>',pen:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
spark:'<path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',box:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h10M7 14h6"/>',
undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>',dots:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
trash:'<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M4 16V5a1 1 0 011-1h11"/>',move:'<path d="M3 7a1 1 0 011-1h5l2 2h9a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1z"/><path d="M11 13.5h6M15 11.5l2 2-2 2"/>',
hr:'<path d="M4 12h16"/>',marker:'<path d="M9 15l-5 5h6l2-2"/><path d="M9 15l8-11 4 3-8 11z"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',eraser:'<path d="M7 20h13M4 16l9-9 7 7-6 6H8z"/>',
line:'<path d="M5 19L19 5"/>',arrow:'<path d="M5 19L19 5M10 5h9v9"/>',rect:'<rect x="4" y="6" width="16" height="12" rx="2"/>',circle:'<ellipse cx="12" cy="12" rx="8.5" ry="7"/>',text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
clear:'<path d="M5 5h11M10 5l-3 14M15 12l5 5M20 12l-5 5"/>',edit:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
paste:'<rect x="5" y="4.5" width="14" height="16.5" rx="2.5"/><path d="M9 3.5h6v3H9z"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
book:'<path d="M5 4.5A1.5 1.5 0 016.5 3H19v15H6.5A1.5 1.5 0 005 19.5z"/><path d="M5 19.5A1.5 1.5 0 006.5 21H19v-3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',download:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 20h14"/>',scribble:'<path d="M3 16c2.5-3 3.5-8 6-8 2.2 0 .4 7 3 7 2.3 0 2.8-5 5-5 1.6 0 1.4 3 4 3"/><path d="M4 20h16"/>',
eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',done:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',hand:'<path d="M7 12V6.5a1.5 1.5 0 013 0V11M10 10V4.5a1.5 1.5 0 013 0V11M13 10V5.5a1.5 1.5 0 013 0V12M16 11V8.5a1.5 1.5 0 013 0V14a7 7 0 01-7 7h-1a6 6 0 01-5-2.7L4.6 15a1.6 1.6 0 012.6-1.9L8 14"/>',font:'<path d="M4 20l6-16 6 16M6.5 14h7"/><path d="M17 20v-6.5a2.5 2.5 0 015 0V20M17 16.5h5"/>'};
const ic=(n,s=20,w=1.8)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;

/* ================= stockage local (IndexedDB) ================= */
const IDB=(()=>{let p;const open=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('mes-fiches',1);r.onupgradeneeded=()=>{const d=r.result;for(const n of['meta','fiches','fonts'])if(!d.objectStoreNames.contains(n))d.createObjectStore(n)};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(store,mode,fn)=>{const d=await open();return new Promise((res,rej)=>{const t=d.transaction(store,mode);const q=fn(t.objectStore(store));t.oncomplete=()=>res(q?q.result:undefined);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})};
 return{get:(s,k)=>tx(s,'readonly',o=>o.get(k)),all:s=>tx(s,'readonly',o=>o.getAll()),put:(s,k,v)=>tx(s,'readwrite',o=>o.put(v,k)),del:(s,k)=>tx(s,'readwrite',o=>o.delete(k)),clear:s=>tx(s,'readwrite',o=>o.clear())}})();
const HAND='Edu AU VIC WA NT Hand';
const DEF={v:2,preset:'lavande',d:'',p:'',a:'',paper:'#fffdf6',pat:'plain',ff:HAND,fh:HAND,fs:19,name:'Mon carnet',gfonts:[],model:'claude-sonnet-5-5',lastBackup:0};
const APPEAR=['preset','d','p','a','paper','pat','ff','fh','fs'];
/* passage à la version 2 : réglages par défaut et matières converties en pastel */
function migrate(st,raw){if(raw&&raw.v>=2)return false;const s=st.settings;for(const k of APPEAR)s[k]=DEF[k];delete s.hf;delete s.bf;delete s.r;delete s.i;s.v=2;
 st.subs.forEach(m=>m.color=pastel(m.color));return true}
let S={settings:{...DEF},subs:[],fiches:[]};
let V={sub:null,f:null,q:'',edit:false};
let demo=false,storageOK=true;
const sub=id=>S.subs.find(s=>s.id===id);
const fiche=id=>S.fiches.find(f=>f.id===id);
const subsSorted=()=>[...S.subs].sort((a,b)=>(a.order??0)-(b.order??0));
const count=id=>S.fiches.filter(f=>f.sub===id).length;
const ST={ok:'Enregistré sur cet appareil',saving:'Enregistrement…',err:"Échec de l'enregistrement",demo:'Carnet d’exemple, pas encore enregistré'};
let stState='ok';
function setStatus(k){stState=k;const e=$('#sfoot');if(e){e.dataset.s=k;$('span',e).textContent=ST[k]||''}}
let chain=Promise.resolve(),persistAsked=false;
function enqueue(fn){if(!storageOK)return;setStatus('saving');
 if(!persistAsked){persistAsked=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
 chain=chain.then(fn).then(()=>setStatus('ok'),e=>{setStatus('err');console.error(e);toast(e&&e.name==='QuotaExceededError'?'Stockage plein : supprime des images ou exporte une sauvegarde.':'Enregistrement impossible sur cet appareil.')})}
const metaObj=()=>({settings:S.settings,subs:S.subs,started:true});
const plain=o=>JSON.parse(JSON.stringify(o));
function saveAll(){const m=plain(metaObj()),fs=plain(S.fiches);enqueue(async()=>{await IDB.put('meta','main',m);for(const f of fs)await IDB.put('fiches',f.id,f)})}
function materialize(){if(!demo)return false;demo=false;$$('.demo').forEach(n=>n.remove());saveAll();return true}
function persist(kind,obj){if(materialize())return;
 if(kind==='fiches'){const f=plain(obj);enqueue(()=>IDB.put('fiches',f.id,f))}else{const m=plain(metaObj());enqueue(()=>IDB.put('meta','main',m))}}
function unpersist(kind,id){if(demo)return;if(kind==='fiches')enqueue(()=>IDB.del('fiches',id));else{const m=plain(metaObj());enqueue(()=>IDB.put('meta','main',m))}}

/* ================= nettoyage HTML ================= */
const ALLOWC=/^(box|def|key|ex|warn|tip|box-t|check|done|toc-block|tt|ink|w-[sml]|c-\d|h-\d|l[23])$/;
function clean(html){
 if(!window.DOMPurify){const d=new DOMParser().parseFromString(html||'','text/html');return esc(d.body.textContent||'').replace(/\n/g,'<br>')}
 const frag=DOMPurify.sanitize(html||'',{RETURN_DOM_FRAGMENT:true,USE_PROFILES:{html:true,svg:true},ADD_ATTR:['contenteditable','target'],
  FORBID_TAGS:['style','form','input','button','textarea','select','option','iframe','object','embed','link','meta','video','audio','source','foreignObject','script','noscript','image','use'],FORBID_ATTR:['style','color','bgcolor','face','size','align','background']});
 frag.querySelectorAll('img').forEach(n=>{const s=n.getAttribute('src')||'';if(!/^data:image\/(png|jpe?g|gif|webp);/i.test(s))n.remove()});
 frag.querySelectorAll('a').forEach(n=>{const h=n.getAttribute('href')||'';if(/^https:\/\//i.test(h)){n.target='_blank';n.rel='noopener'}else if(!/^#h-[\w-]+$/.test(h))n.removeAttribute('href')});
 frag.querySelectorAll('[contenteditable]').forEach(n=>{if(n.classList.contains('toc-block'))n.setAttribute('contenteditable','false');else n.removeAttribute('contenteditable')});
 frag.querySelectorAll('figure.ink').forEach(n=>{n.setAttribute('contenteditable','false');n.querySelectorAll(':scope>:not(svg)').forEach(x=>x.remove())});
 frag.querySelectorAll('[class]').forEach(n=>{if(n.namespaceURI!=='http://www.w3.org/1999/xhtml')return;const k=[...n.classList].filter(c=>ALLOWC.test(c));k.length?n.className=k.join(' '):n.removeAttribute('class')});
 frag.querySelectorAll('[id]').forEach(n=>{if(!/^h-[\w-]+$/.test(n.id))n.removeAttribute('id')});
 const d=document.createElement('div');d.appendChild(frag);return d.innerHTML}
function cleanPaste(html){
 const d=document.createElement('div');d.innerHTML=clean(html);
 d.querySelectorAll('nav:not(.toc-block),aside,footer,header').forEach(n=>n.remove());
 d.querySelectorAll('figure').forEach(n=>{if(!n.querySelector('img,svg'))n.remove()});
 d.querySelectorAll('h1').forEach(h=>{const n=document.createElement('h2');n.innerHTML=h.innerHTML;h.replaceWith(n)});
 d.querySelectorAll('h5,h6').forEach(h=>{const n=document.createElement('h4');n.innerHTML=h.innerHTML;h.replaceWith(n)});
 d.querySelectorAll('span:not([class]),font,section,article,main,div:not([class])').forEach(n=>n.replaceWith(...n.childNodes));
 d.querySelectorAll('p,li,h2,h3,h4').forEach(n=>{if(!n.textContent.trim()&&!n.querySelector('img,svg'))n.remove()});
 return d.innerHTML.trim()}
function textToHtml(t){const blocks=String(t||'').replace(/\r/g,'').split(/\n{2,}/);let out='';
 for(const b of blocks){const lines=b.split('\n').filter(l=>l.trim());if(!lines.length)continue;
  if(lines.every(l=>/^\s*([-•*▪●]|\d+[.)])\s+/.test(l))){const ol=/^\s*\d/.test(lines[0]);out+=`<${ol?'ol':'ul'}>`+lines.map(l=>`<li>${esc(l.replace(/^\s*([-•*▪●]|\d+[.)])\s+/,''))}</li>`).join('')+`</${ol?'ol':'ul'}>`}
  else out+='<p>'+lines.map(esc).join('<br>')+'</p>'}
 return out}
const strip=t=>String(t||'').replace(/^\s*```(?:html)?\s*/i,'').replace(/```\s*$/,'').trim();
const metaC=new Map();
function info(f){let c=metaC.get(f.id);if(c&&c.h===f.html)return c;const d=new DOMParser().parseFromString(f.html||'','text/html');
 c={h:f.html,text:(d.body.textContent||'').toLowerCase(),heads:[...d.querySelectorAll('h2')].filter(x=>!x.closest('.toc-block')).map(x=>x.textContent.trim()).filter(Boolean),
  first:([...d.querySelectorAll('p')].find(p=>!p.closest('.toc-block')&&!p.classList.contains('box-t')&&p.textContent.trim().length>20)||{textContent:''}).textContent.trim()};metaC.set(f.id,c);return c}

/* ================= polices ================= */
const SYS={'Système (SF Pro)':'-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",system-ui,sans-serif','SF Pro Rounded':'ui-rounded,"SF Pro Rounded",-apple-system,system-ui,sans-serif','New York (serif)':'ui-serif,"New York","Iowan Old Style",Georgia,serif','SF Mono':'ui-monospace,"SF Mono",Menlo,Consolas,monospace','Avenir Next':'"Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif','Helvetica Neue':'"Helvetica Neue",Helvetica,Arial,sans-serif','Charter':'Charter,"Bitstream Charter","Iowan Old Style",Georgia,serif','Georgia':'Georgia,"Times New Roman",serif'};
const GSUG=['Caveat','Patrick Hand','Kalam','Shantell Sans','Gochi Hand','Delius','Nunito','Lora','Atkinson Hyperlegible','Inter'];
let customFams=[];const gLoaded=new Map();
const LOCAL=[HAND];
const fontCss=n=>SYS[n]||`"${String(n).replace(/["\\]/g,'')}",ui-rounded,-apple-system,system-ui,sans-serif`;
function loadGoogle(name){if(gLoaded.has(name))return gLoaded.get(name);
 const tryHref=h=>new Promise(res=>{const l=document.createElement('link');l.rel='stylesheet';l.href=h;l.onload=()=>res(true);l.onerror=()=>{l.remove();res(false)};document.head.appendChild(l)});
 const fam=encodeURIComponent(name).replace(/%20/g,'+');
 const p=tryHref(`https://fonts.googleapis.com/css2?family=${fam}:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap`).then(ok=>ok||tryHref(`https://fonts.googleapis.com/css2?family=${fam}:wght@400;700&display=swap`)).then(ok=>ok||tryHref(`https://fonts.googleapis.com/css2?family=${fam}&display=swap`));
 gLoaded.set(name,p);return p}
const WEIGHTS={thin:100,hairline:100,extralight:200,ultralight:200,light:300,regular:400,normal:400,book:400,roman:400,medium:500,semibold:600,demibold:600,bold:700,extrabold:800,ultrabold:800,black:900,heavy:900};
function parseFontName(file){let base=file.replace(/\.(ttf|otf|woff2?)$/i,'');let weight=400,style='normal';
 const parts=base.split(/[-_ ]+/);const keep=[];
 for(const p of parts){const k=p.toLowerCase().replace(/italic$/,m=>{style='italic';return''});if(p.toLowerCase()==='italic'||p.toLowerCase()==='oblique'){style='italic';continue}if(WEIGHTS[k]!==undefined&&keep.length){weight=WEIGHTS[k];continue}if(k===''&&style==='italic'&&keep.length)continue;keep.push(p)}
 const family=(keep.join(' ').replace(/([a-z])([A-Z])/g,'$1 $2').trim()||base).slice(0,40);return{family,weight,style}}
async function registerFont(rec){try{const ff=new FontFace(rec.family,rec.buf,{weight:String(rec.weight),style:rec.style});await ff.load();document.fonts.add(ff);if(!customFams.includes(rec.family))customFams.push(rec.family);return true}catch(e){return false}}
async function loadCustomFonts(){try{const all=await IDB.all('fonts');for(const r of all||[])await registerFont(r)}catch(e){}}
async function importFontFiles(files){let n=0;for(const f of files){if(!/\.(ttf|otf|woff2?)$/i.test(f.name)){toast(`« ${f.name} » n'est pas un fichier de police.`);continue}
  const meta=parseFontName(f.name);const rec={...meta,buf:await f.arrayBuffer()};
  if(await registerFont(rec)){await IDB.put('fonts',`${rec.family}|${rec.weight}|${rec.style}`,rec);n++}else toast(`Impossible de lire « ${f.name} ».`)}
 if(n)toast(n>1?`${n} fichiers de police ajoutés`:'Police ajoutée');return n}
async function removeFamily(fam){try{const d=await IDB.all('fonts');for(const r of d)if(r.family===fam)await IDB.del('fonts',`${r.family}|${r.weight}|${r.style}`)}catch(e){}
 customFams=customFams.filter(x=>x!==fam);S.settings.gfonts=(S.settings.gfonts||[]).filter(x=>x!==fam);
 if(S.settings.fh===fam)S.settings.fh=DEF.fh;if(S.settings.ff===fam)S.settings.ff=DEF.ff;applySettings();persist('settings')}

/* ================= apparence ================= */
/* thèmes : fond du bureau, surface des panneaux, accent */
const PRESETS={lavande:{n:'Lavande',d:'#f3f0fa',p:'#fffefc',a:'#cdbfff'},menthe:{n:'Menthe',d:'#eef7f1',p:'#fffffd',a:'#b5e8cb'},peche:{n:'Pêche',d:'#fcf1ea',p:'#fffdfb',a:'#ffcfb3'},
 ciel:{n:'Ciel',d:'#eef4fb',p:'#fefeff',a:'#bcd8fb'},rose:{n:'Guimauve',d:'#fcf0f4',p:'#fffdfd',a:'#ffc9dc'},sable:{n:'Sable',d:'#f4f0e8',p:'#fffdf9',a:'#e8d8bb'},nuit:{n:'Nuit',d:'#1e1c27',p:'#292634',a:'#bfb0ff'}};
const PAPERS=[['#ffffff','Blanc'],['#fffdf6','Crème'],['#fbf6e9','Ivoire'],['#fff8f6','Rosé'],['#f7fbff','Bleuté'],['#f8fbf4','Tilleul']];
const PATS=[['plain','Uni'],['lines','Lignes'],['grid','Carreaux'],['seyes','Seyès']];
const theme=()=>{const s=S.settings,P=PRESETS[s.preset]||PRESETS.lavande;return{d:okc(s.d||P.d),p:okc(s.p||P.p),a:okc(s.a||P.a)}};
function applySettings(){const s=S.settings,R=document.documentElement.style,t=theme();
 const paper=okc(s.paper||DEF.paper);
 /* chaque texte prend l'encre la plus lisible sur son fond */
 const set={'--bg':t.d,'--bink':onC(t.d),'--page':t.p,'--ink':onC(t.p),'--acc':t.a,'--oa':onC(t.a),
  '--accd':rl(t.p)<.3?mix(t.a,'#ffffff',.25):deep(t.a),'--paper':paper,'--pink':onC(paper)};
 for(const[k,v]of Object.entries(set))R.setProperty(k,v);
 document.documentElement.dataset.scheme=rl(t.p)<.3?'dark':'light';
 for(const f of[s.fh,s.ff])if(!SYS[f]&&!customFams.includes(f)&&!LOCAL.includes(f))loadGoogle(f);
 R.setProperty('--fh',fontCss(s.fh));R.setProperty('--ff',fontCss(s.ff));R.setProperty('--fs',(+s.fs||19)+'px');
 $$('meta[name=theme-color]').forEach(m=>m.setAttribute('content',t.d));
 document.title=s.name||'Mes fiches'}

/* ================= interface générique ================= */
let toastT;
function toast(msg,ms=3800,act){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
 t.innerHTML='';const s=document.createElement('span');s.textContent=msg;t.appendChild(s);
 if(act){const b=document.createElement('button');b.textContent=act[0];b.onclick=()=>{t.remove();act[1]()};t.appendChild(b)}
 clearTimeout(toastT);if(ms)toastT=setTimeout(()=>t.remove(),ms)}
function modal(html,cls='',o={}){const w=document.createElement('div');w.className='ov';
 w.innerHTML=`<div class="mod ${cls}" role="dialog" aria-modal="true"><button class="ib mx" aria-label="Fermer">${ic('x',16,2.4)}</button>${html}</div>`;
 document.body.appendChild(w);const m=w.firstElementChild;let closed=false;
 const close=()=>{if(closed)return;closed=true;w.remove();document.removeEventListener('keydown',k);o.onClose&&o.onClose()};
 const k=e=>{if(e.key==='Escape'&&!o.sticky&&!curPop)close()};document.addEventListener('keydown',k);
 w.addEventListener('click',e=>{if((e.target===w&&!o.sticky)||e.target.closest('.mx'))close()});
 m.close=close;setTimeout(()=>{const f=$('[autofocus]',m);f&&f.focus()},40);return m}
function ask(title,msg,ok='Supprimer',danger=true){return new Promise(res=>{let r=false;
 const m=modal(`<h2>${esc(title)}</h2><p style="margin:0">${esc(msg)}</p><div class="actions"><button class="btn" data-x="n">Annuler</button><button class="btn pri ${danger?'danger':''}" data-x="y">${esc(ok)}</button></div>`,'small',{onClose:()=>res(r)});
 m.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;r=b.dataset.x==='y';m.close()})})}
let curPop=null;
function closePop(){if(curPop){curPop.remove();curPop=null;document.removeEventListener('pointerdown',popOut,true)}}
function popOut(e){if(curPop&&!curPop.contains(e.target))closePop()}
function pop(anchor,html,handler){closePop();const p=document.createElement('div');p.className='pop';p.setAttribute('role','menu');p.innerHTML=html;document.body.appendChild(p);
 const r=anchor.getBoundingClientRect();let x=r.left,y=r.bottom+6;const pw=p.offsetWidth,ph=p.offsetHeight;x=Math.min(x,innerWidth-pw-8);if(y+ph>innerHeight-8)y=Math.max(8,r.top-ph-6);
 p.style.left=Math.max(8,x)+'px';p.style.top=Math.max(8,y)+'px';
 p.addEventListener('mousedown',e=>e.preventDefault());
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;closePop();handler(b)});
 curPop=p;setTimeout(()=>document.addEventListener('pointerdown',popOut,true))}
function pickFile(accept,cb,multiple=false){const i=document.createElement('input');i.type='file';i.accept=accept;i.multiple=multiple;i.style.display='none';document.body.appendChild(i);i.onchange=()=>{i.files.length&&cb(multiple?[...i.files]:i.files[0]);i.remove()};i.click()}
function loadScript(src){return new Promise((res,rej)=>{if($(`script[src="${src}"]`))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function shrink(blob,max=1600,q=.84){const url=URL.createObjectURL(blob);try{const im=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
 const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',q))}finally{URL.revokeObjectURL(url)}}
const toDataURL=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
const storeImage=async blob=>toDataURL(await shrink(blob,1500,.82));
function offerFile(blob,name,title){const u=URL.createObjectURL(blob);const file=new File([blob],name,{type:blob.type});
 const canShare=!!(navigator.canShare&&navigator.canShare({files:[file]}));
 const m=modal(`<h2>${esc(title)}</h2><p class="mut" style="margin:0">${esc(name)}</p><div class="actions">${canShare?`<button class="btn" data-x="share">${ic('share',18)}Partager…</button>`:''}<a class="btn pri" href="${u}" download="${esc(name)}">${ic('download',18)}Télécharger</a></div>`,'small',{onClose:()=>setTimeout(()=>URL.revokeObjectURL(u),60000)});
 m.addEventListener('click',async e=>{const b=e.target.closest('[data-x=share]');if(b){try{await navigator.share({files:[file],title:name})}catch(err){}}if(e.target.closest('a[download]'))setTimeout(()=>m.close(),300)})}

/* ================= rendu ================= */
let ed=null;
function renderTabs(){const t=$('#tabs');const home=!V.sub&&!V.f&&!V.q;
 t.innerHTML=`<button class="tab home ${home?'on':''}" data-act="home" ${home?'aria-current="page"':''}>${ic('home',17,2)}<span>Accueil</span><b>${S.fiches.length}</b></button>`+
 subsSorted().map(s=>`<button class="tab ${V.sub===s.id?'on':''}" data-sub="${esc(s.id)}" style="${scv(s.color)}" ${V.sub===s.id?'aria-current="page"':''}><span>${esc(s.name)}</span><b>${count(s.id)}</b></button>`).join('')+
 `<button class="tab add" data-act="newsub">${ic('plus',17,2.2)}<span>Matière</span></button>`;
 $('#appname').textContent=S.settings.name||'Mon carnet';setStatus(stState)}
let tq;function onSearch(e){clearTimeout(tq);const v=e.target.value;tq=setTimeout(()=>{if(ed)commit();V.q=v.trim();if(V.q)V.f=null;renderTabs();renderMain()},180)}
function render(){closePop();hideHlb();const f=V.f&&fiche(V.f);if(f)V.sub=f.sub;if(!f)V.edit=false;renderTabs();renderMain();window.scrollTo(0,0)}
function renderMain(){const m=$('#main');ed=null;
 if(V.f&&fiche(V.f)){renderEditor();return}V.f=null;
 if(V.q)renderSearch(m);else if(V.sub&&sub(V.sub))renderSub(m);else{V.sub=null;renderHome(m)}
 window.scrollTo(0,0)}
const navbar=(back,right='')=>`<div class="nav">${back}<span class="sp"></span>${right}</div>`;
const backBtn=(label,act)=>`<button class="back" data-act="${act}">${ic('back',22,2.2)}<span>${esc(label)}</span></button>`;
const demoBar=()=>demo?`<div class="demo"><p><b>Carnet d’exemple.</b> Modifie-le librement : il sera enregistré dès ta première modification.</p><button class="btn" data-act="wipe">Partir d’un carnet vide</button></div>`:'';
function card(f){const s=sub(f.sub)||{color:'#8e8e93',name:'Sans matière'};const hs=info(f).heads.slice(0,4);
 return `<article class="card" style="${scv(s.color)}"><div class="ctop"><span class="tag">${esc(s.name)}</span><button class="ib" data-menu="${esc(f.id)}" aria-label="Options de ${esc(f.title||'la fiche')}">${ic('dots',20,2)}</button></div>
 <h3><button data-open="${esc(f.id)}">${esc(f.title||'Sans titre')}</button></h3>${hs.length?`<ol>${hs.map(h=>`<li>${esc(h)}</li>`).join('')}</ol>`:''}<time>Modifiée ${esc(fmtDate(f.updated).toLowerCase())}</time></article>`}
function renderHome(m){
 if(!S.subs.length){m.innerHTML=`<div class="pad empty"><div><h1>Ton carnet de fiches, sans limite de pages.</h1><p>Crée un intercalaire par matière, puis tes fiches dedans. Colle un texte d’internet ou photographie un cours : il est remis au propre.</p><div class="row2"><button class="btn pri" data-act="newsub">${ic('plus',18,2)}Créer ma première matière</button><button class="btn" data-act="demo">Voir un carnet d’exemple</button></div></div>${illus()}</div>`;return}
 const rec=[...S.fiches].sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0,8);
 m.innerHTML=`<div class="pad">${demoBar()}<div class="hello"><div><h1>${esc(S.settings.name||'Mon carnet')}</h1><p>${S.subs.length} matière${S.subs.length>1?'s':''} · ${S.fiches.length} fiche${S.fiches.length>1?'s':''}</p></div><button class="btn" data-act="import">${ic('spark',18)}Importer un cours</button><button class="btn pri" data-act="newsub">${ic('plus',18,2)}Nouvelle matière</button></div>
 <div class="subs">${subsSorted().map(s=>{const fs=S.fiches.filter(f=>f.sub===s.id).sort((a,b)=>(b.updated||0)-(a.updated||0));
  return `<button class="subt" data-sub="${esc(s.id)}" style="${scv(s.color)}"><h2>${esc(s.name)}</h2><small>${fs.length} fiche${fs.length>1?'s':''}</small>${fs.length?`<ul>${fs.slice(0,2).map(f=>`<li>${esc(f.title||'Sans titre')}</li>`).join('')}</ul>`:''}</button>`}).join('')}</div>
 ${rec.length?`<h2 class="h2">Modifiées récemment</h2><div class="grid">${rec.map(card).join('')}</div>`:''}</div>`}
let sortMode='recent';
function renderSub(m){const s=sub(V.sub);let fs=S.fiches.filter(f=>f.sub===s.id);
 fs.sort(sortMode==='az'?(a,b)=>(a.title||'').localeCompare(b.title||'','fr'):(a,b)=>(b.updated||0)-(a.updated||0));
 m.innerHTML=`<div style="${scv(s.color)}"><div class="shead"><div class="ttl"><h1>${esc(s.name)}</h1><p>${fs.length} fiche${fs.length>1?'s':''}</p></div>
 <div class="acts"><button class="btn" data-act="editsub">${ic('edit',17)}Modifier</button><button class="btn" data-act="import">${ic('spark',18)}Importer</button><button class="btn pri" data-act="newfiche">${ic('plus',18,2)}Nouvelle fiche</button></div></div>
 <div class="pad">${demoBar()}<div class="bar"><div class="segc" role="group" aria-label="Tri"><button data-sort="recent" class="${sortMode==='recent'?'on':''}">Récentes</button><button data-sort="az" class="${sortMode==='az'?'on':''}">A → Z</button></div></div>
 <div class="grid"><button class="newc" data-act="newfiche">${ic('plus',28,1.8)}Nouvelle fiche</button>${fs.map(card).join('')}</div></div></div>`}
function renderSearch(m){const q=V.q.toLowerCase();const fs=S.fiches.filter(f=>(f.title||'').toLowerCase().includes(q)||info(f).text.includes(q));
 m.innerHTML=`<div class="pad"><div class="hello"><div><h1>« ${esc(V.q)} »</h1><p>${fs.length} fiche${fs.length>1?'s':''} trouvée${fs.length>1?'s':''}</p></div></div><div class="grid" style="margin-top:18px">${fs.map(card).join('')}</div></div>`}
function illus(){return `<svg viewBox="0 0 420 340" role="img" aria-label="Un carnet avec des intercalaires de couleur" style="width:100%;max-width:440px;justify-self:center">
 ${['#ffc9c2','#fff0a8','#c8f0d4','#c7e3ff','#e3d4ff'].map((c,i)=>`<rect x="300" y="${56+i*50}" width="${i===1?72:58}" height="40" rx="12" fill="${c}"/>`).join('')}
 <rect x="70" y="34" width="250" height="284" rx="6" fill="#fffdf6" stroke="#e6e1ee"/><rect x="150" y="24" width="90" height="22" rx="2" fill="#e3d4ff" opacity=".9" transform="rotate(-2 195 35)"/>
 <rect x="92" y="70" width="140" height="14" rx="7" fill="#2b2935" opacity=".72"/>
 <rect x="92" y="100" width="206" height="54" rx="14" fill="#fff9e6" stroke="#fbe3a6" stroke-width="1.5"/><rect x="106" y="114" width="60" height="7" rx="3.5" fill="#8a6212" opacity=".7"/><rect x="106" y="130" width="150" height="7" rx="3.5" fill="#2b2935" opacity=".25"/>
 <rect x="92" y="172" width="196" height="8" rx="4" fill="#2b2935" opacity=".16"/><rect x="92" y="188" width="150" height="8" rx="4" fill="#fff0a6"/><rect x="92" y="188" width="150" height="8" rx="4" fill="#2b2935" opacity=".12"/>
 <path d="M96 236c14-14 20-30 32-30 12 0 2 30 18 30 14 0 16-22 30-22 10 0 8 14 24 14" fill="none" stroke="#6a55c9" stroke-width="3" stroke-linecap="round"/>
 <path d="M220 270l58-58 14 14-58 58-20 6z" fill="#cdbfff" stroke="#2b2935" stroke-width="2" stroke-linejoin="round"/></svg>`}

/* ================= fiche : lecture et modification ================= */
let savedRange=null,curCell=null,selImg=null,tSave=null,tTitle=null;
const T=(cmd,label,inner,cls='')=>`<button class="tbb ${cls}" data-cmd="${cmd}" aria-label="${label}" title="${label}">${inner}</button>`;
function renderEditor(){
 const f=fiche(V.f),s=sub(f.sub)||{color:'#e2e2e8',name:''};V.sub=f.sub;const E=!!V.edit;
 const m=$('#main');hideHlb();inkActive=null;
 m.innerHTML=`<div class="fview ${E?'editing':''}" style="${scv(s.color)}">
 ${navbar(backBtn(s.name||'Retour','back'),`<button class="ib ttoc" data-act="toctoggle" aria-label="Sommaire" title="Sommaire">${ic('toc',22)}</button>${E?'':`<button class="ib" data-act="quiz" aria-pressed="false" aria-label="Se tester : cacher les passages surlignés" title="Se tester">${ic('eye',22)}</button>`}<button class="ib" data-act="pdf" aria-label="Exporter en PDF" title="Exporter en PDF">${ic('share',22)}</button><button class="ib" data-act="fmenu" aria-label="Plus d’options" title="Plus d’options">${ic('dots',22,2)}</button>
  ${E?`<button class="btn pri" data-act="editoff">${ic('done',18,2.4)}Terminé</button>`:`<button class="btn pri" data-act="editon">${ic('edit',18)}Modifier</button>`}`)}
 ${E?`<div class="tb" id="tb" role="toolbar" aria-label="Mise en forme">
  <select id="blk" class="blk" aria-label="Style du paragraphe"><option value="p">Texte</option><option value="h2">Titre</option><option value="h3">Sous-titre</option><option value="h4">Intertitre</option></select><span class="sep"></span>
  ${T('b','Gras','<b>B</b>')}${T('i','Italique','<i style="font-family:Georgia,serif">I</i>')}${T('u','Souligné','<u>U</u>')}${T('color','Couleur du texte','<span class="ca">A</span>')}${T('hl','Surligner',ic('marker'))}<span class="sep"></span>
  ${T('ul','Liste à puces',ic('ul'))}${T('ol','Liste numérotée',ic('ol'))}${T('check','Liste de tâches',ic('check'))}<span class="sep"></span>
  ${T('ink','Zone d’écriture au stylet (Apple Pencil)',ic('scribble'))}${T('img','Image',ic('img'))}${T('box','Encadré',ic('box'))}${T('table','Tableau',ic('table'))}${T('draw','Dessin / schéma',ic('pen'))}${T('hr','Séparateur',ic('hr'))}${T('toc','Insérer le sommaire',ic('toc'))}<span class="sep"></span>
  ${T('imp','Coller un texte d’internet et le mettre en page',ic('paste'))}${T('photo','Numériser une photo de cours',ic('camera'))}${T('ai','Retravailler la sélection avec l’IA',ic('spark'))}<span class="sep"></span>
  ${T('clear','Effacer la mise en forme',ic('clear'))}${T('undo','Annuler',ic('undo'))}${T('redo','Rétablir',ic('redo'))}
 </div><div class="ctx" id="ctx" hidden></div>`:''}
 <div class="ebody"><article class="sheet" data-paper="${esc(S.settings.pat||'plain')}"><span class="tag">${esc(s.name)}</span>
  ${E?`<label class="sr" for="ftitle">Titre de la fiche</label><textarea id="ftitle" class="ftitle" rows="1" placeholder="Titre" autocomplete="off"></textarea>`:`<h1 class="ftitle">${esc(f.title||'Sans titre')}</h1>`}
  <div class="fmeta" id="fmeta">Modifiée ${esc(fmtDate(f.updated).toLowerCase())}</div>
  <div id="doc" class="doc" contenteditable="${E}" spellcheck="${E}" aria-label="Contenu de la fiche"></div></article>
 <aside class="toc" id="toc" aria-label="Sommaire"><h4>Sommaire</h4><nav id="tocl"></nav></aside></div></div>`;
 ed=$('#doc');ed.innerHTML=clean(f.html);savedRange=null;selImg=null;curCell=null;refreshToc();
 ed.addEventListener('click',onDocClick);$('#tocl').addEventListener('click',tocJump);
 if(!E)return;
 $('#ftitle').value=f.title||'';
 ed.addEventListener('input',changed);ed.addEventListener('paste',onPaste);
 ed.addEventListener('dragover',e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files'))e.preventDefault()});
 ed.addEventListener('drop',onDrop);
 ed.addEventListener('keydown',e=>{if(e.key==='Tab'&&curCell){e.preventDefault();const cells=$$('td,th',curCell.closest('table'));const n=cells[cells.indexOf(curCell)+(e.shiftKey?-1:1)];if(n){const r=document.createRange();r.selectNodeContents(n);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}}});
 inkBind();
 const fit=()=>{const t=$('#ftitle');if(!t)return;t.style.height='auto';t.style.height=t.scrollHeight+'px'};requestAnimationFrame(fit);addEventListener('resize',fit);
 $('#ftitle').addEventListener('input',e=>{fit();f.title=e.target.value.replace(/\n/g,' ');f.updated=Date.now();clearTimeout(tTitle);tTitle=setTimeout(()=>persist('fiches',f),500)});
 $('#ftitle').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ed.focus()}});
 const tb=$('#tb');tb.addEventListener('mousedown',e=>{if(!e.target.closest('select'))e.preventDefault()});
 tb.addEventListener('click',e=>{const b=e.target.closest('[data-cmd]');if(b)CMD[b.dataset.cmd](b)});
 $('#blk').addEventListener('change',e=>{ex('formatBlock','<'+e.target.value+'>');ctxUpdate()});
 if(!f.title)setTimeout(()=>$('#ftitle')&&$('#ftitle').focus(),60)}
function setEdit(on){if(ed)commit();const y=scrollY;V.edit=on;closePop();renderTabs();renderMain();requestAnimationFrame(()=>scrollTo(0,y))}
function commit(){clearTimeout(tSave);const f=fiche(V.f);if(!f||!ed)return;normalizeMarks();refreshToc();const h=clean(ed.innerHTML);if(h===f.html)return;f.html=h;f.updated=Date.now();const mt=$('#fmeta');if(mt)mt.textContent='Modifiée '+fmtDate(f.updated).toLowerCase();persist('fiches',f)}
function changed(){clearTimeout(tSave);tSave=setTimeout(commit,700)}
document.addEventListener('selectionchange',()=>{if(!ed)return;if(!V.edit){hlbUpdate();return}const s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode)){savedRange=s.getRangeAt(0).cloneRange();ctxUpdate()}});
function restoreSel(){if(!ed)return;ed.focus({preventScroll:true});const s=getSelection();
 if(savedRange&&ed.contains(savedRange.startContainer)){s.removeAllRanges();s.addRange(savedRange)}
 else if(!(s.rangeCount&&ed.contains(s.anchorNode))){const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);s.removeAllRanges();s.addRange(r)}}
function ex(c,v=null){restoreSel();document.execCommand('styleWithCSS',false,false);document.execCommand(c,false,v);changed()}
function insInline(html){restoreSel();document.execCommand('insertHTML',false,html);changed()}
function topBlock(n){while(n&&n.parentNode!==ed)n=n.parentNode;return n}
function insBlock(html,{replaceSel=false}={}){
 restoreSel();const s=getSelection();const r=s.rangeCount?s.getRangeAt(0):null;
 if(replaceSel&&r&&!r.collapsed)r.deleteContents();
 const t=document.createElement('template');t.innerHTML=html;const nodes=[...t.content.childNodes];if(!nodes.length)return;
 const tb=r&&ed.contains(r.startContainer)?topBlock(r.startContainer):null;
 if(tb&&tb.nodeType===1&&!tb.textContent.trim()&&!tb.querySelector('img,svg,table'))tb.replaceWith(...nodes);else if(tb)tb.after(...nodes);else ed.append(...nodes);
 const last=nodes[nodes.length-1];if(!last.nextSibling||last.nextSibling.nodeName!=='P'){const p=document.createElement('p');p.innerHTML='<br>';last.after(p)}
 const target=nodes.find(n=>n.nodeType===1&&!n.matches('.toc-block,hr,figure'));
 const focusEl=target?($('.box-t+p',target)||$('td,th,p,li,h2,h3',target)||target):last.nextSibling;
 if(focusEl){const rr=document.createRange();rr.selectNodeContents(focusEl);rr.collapse(false);s.removeAllRanges();s.addRange(rr);savedRange=rr.cloneRange()}
 const first=nodes.find(n=>n.nodeType===1);first&&first.scrollIntoView({block:'nearest',behavior:'smooth'});
 refreshToc();changed();return nodes}
const BOX={def:'Définition',key:'À retenir',ex:'Exemple',warn:'Attention',tip:'Astuce'};const BOXC={def:'#cfe1fb',key:'#fbe3a6',ex:'#c6ead2',warn:'#fbcfcb',tip:'#e2d4f7'};
const TC=['#c2413a','#b8661c','#2f7a4a','#3767a8','#7148a8','#b83a6e','#77737f'],HC=['#fff0a6','#cdf3d9','#d6e7ff','#ffd8e6','#ffe2c6'];
const CN=['Rouge','Orange','Vert','Bleu','Violet','Rose','Gris'],HN=['Jaune','Vert','Bleu','Rose','Orange'];
function selHTML(){restoreSel();const s=getSelection();if(!s.rangeCount||s.isCollapsed)return'';const d=document.createElement('div');d.appendChild(s.getRangeAt(0).cloneContents());return d.innerHTML}
const tableHTML=(r,c)=>`<table><thead><tr>${Array.from({length:c},(_,i)=>`<th>Colonne ${i+1}</th>`).join('')}</tr></thead><tbody>${Array.from({length:r},()=>`<tr>${'<td><br></td>'.repeat(c)}</tr>`).join('')}</tbody></table>`;
const figHTML=url=>`<figure class="w-l"><img src="${esc(url)}" alt=""><figcaption>Légende</figcaption></figure>`;
async function addImage(file){toast('Ajout de l’image…',0);try{const url=await storeImage(file);insBlock(figHTML(url));toast('Image ajoutée',1500)}catch(e){toast('Impossible d’ajouter cette image.')}}
const CMD={
 b:()=>ex('bold'),i:()=>ex('italic'),u:()=>ex('underline'),s:()=>ex('strikeThrough'),
 ul:()=>ex('insertUnorderedList'),ol:()=>ex('insertOrderedList'),
 check:()=>{ex('insertUnorderedList');const n=getSelection().anchorNode;const ul=n&&(n.nodeType===1?n:n.parentElement).closest('ul');ul&&ed.contains(ul)&&ul.classList.add('check');changed()},
 undo:()=>ex('undo'),redo:()=>ex('redo'),hr:()=>insBlock('<hr>'),
 table:b=>pop(b,`<div class="lbl">Taille du tableau</div>${[[2,2],[3,2],[3,3],[4,3],[5,4]].map(([c,r])=>`<button data-c="${c}" data-r="${r}">${ic('table',18)}${c} colonnes × ${r} lignes</button>`).join('')}`,x=>insBlock(tableHTML(+x.dataset.r,+x.dataset.c))),
 toc:()=>{if($('.toc-block',ed)){toast('Le sommaire est déjà dans la fiche.');return}insBlock('<nav class="toc-block" contenteditable="false"></nav>');refreshToc()},
 color:b=>pop(b,`<div class="lbl">Couleur du texte</div><div class="cgrid">${TC.map((c,i)=>`<button data-i="${i}" style="--c:${c}" aria-label="${CN[i]}"></button>`).join('')}</div><button data-i="-1">${ic('x',18)}Couleur par défaut</button>`,x=>markSel('c',+x.dataset.i)),
 hl:b=>pop(b,`<div class="lbl">Surligneur</div><div class="cgrid">${HC.map((c,i)=>`<button data-i="${i}" style="--c:${c}" aria-label="${HN[i]}"></button>`).join('')}</div><button data-i="-1">${ic('x',18)}Retirer le surlignage</button>`,x=>markSel('h',+x.dataset.i)),
 box:b=>pop(b,`<div class="lbl">Encadré${getSelection().isCollapsed?'':' avec la sélection'}</div>${Object.entries(BOX).map(([k,l])=>`<button data-k="${k}"><span class="sd" style="--c:${BOXC[k]}"></span>${l}</button>`).join('')}`,x=>{const k=x.dataset.k;const inner=selHTML();const body=inner?clean(inner):'<br>';insBlock(`<div class="box ${k}"><p class="box-t">${BOX[k]}</p>${/^<(p|ul|ol|table|h\d)/.test(body)?body:'<p>'+body+'</p>'}</div>`,{replaceSel:!!inner})}),
 img:()=>pickFile('image/*',files=>{(async()=>{for(const f of files)await addImage(f)})()},true),
 ink:()=>{const n=insBlock(inkHTML());const fig=n&&n.find(x=>x.nodeType===1);if(fig){setInkActive(fig);toast('Écris dans la zone avec l’Apple Pencil (ou la souris).',3200)}},
 draw:()=>openDraw(null),imp:()=>openImport('paste'),photo:()=>openImport('photo'),
 ai:b=>{const has=savedRange&&!savedRange.collapsed;pop(b,`<div class="lbl">${has?'Retravailler la sélection':'Sélectionne d’abord un passage'}</div>${Object.entries(AIK).map(([k,v])=>`<button data-k="${k}" ${has?'':'disabled'}>${ic(v[1],18)}${v[0]}</button>`).join('')}`,x=>aiSel(x.dataset.k))},
 clear:()=>{ex('removeFormat');const r=savedRange;if(!r)return;$$('span[class^=c-],mark',ed).forEach(n=>{if(r.intersectsNode(n))n.replaceWith(...n.childNodes)});changed()}};
document.addEventListener('mousedown',e=>{if(e.target.closest('.pop')&&ed)e.preventDefault()},true);

/* ---- surligner / colorer : fonctionne en lecture comme en modification ---- */
const SENT='#010203';
function wrapRange(r,tag,cls){const items=[];const tw=document.createTreeWalker(ed,NodeFilter.SHOW_TEXT);let n;
 while((n=tw.nextNode())){if(!r.intersectsNode(n))continue;const p=n.parentElement;if(!p||p.closest('.toc-block,figure.ink,svg,.box-t'))continue;
  if(!n.data.trim()&&/^(TABLE|THEAD|TBODY|TR|UL|OL|DIV|NAV|FIGURE|ARTICLE)$/.test(p.tagName))continue;
  const s=n===r.startContainer?r.startOffset:0,e=n===r.endContainer?r.endOffset:n.data.length;if(e>s)items.push([n,s,e])}
 for(let[t,s,e]of items){if(e<t.data.length)t.splitText(e);if(s>0)t=t.splitText(s);
  const same=t.parentElement.closest(tag==='mark'?'mark':'span[class^=c-]');
  if(same&&ed.contains(same)&&same.textContent===t.data){same.className=cls;continue}
  const w=document.createElement(tag);w.className=cls;t.replaceWith(w);w.appendChild(t)}
 return items.length}
function markSel(kind,i){let r=null;
 if(V.edit){restoreSel();const s=getSelection();r=s.rangeCount?s.getRangeAt(0):null}else r=hlRange;
 if(!r||r.collapsed){toast('Sélectionne d’abord le texte.');return}
 if(i<0)$$(kind==='c'?'span[class^=c-]':'mark',ed).forEach(n=>{if(r.intersectsNode(n))n.replaceWith(...n.childNodes)});
 else wrapRange(r,kind==='c'?'span':'mark',(kind==='c'?'c-':'h-')+i);
 ed.normalize();if(!V.edit){getSelection().removeAllRanges();hideHlb()}changed()}
function normalizeMarks(cls){if(!ed)return;
 const isS=el=>{const a=(el.getAttribute('color')||'').toLowerCase();if(a===SENT)return true;const c=el.style&&el.style.color;return c&&/rgb\(\s*1,\s*2,\s*3\s*\)/.test(c)};
 $$('font,span[style]',ed).forEach(el=>{if(!isS(el))return;if(!cls){el.replaceWith(...el.childNodes);return}
  const n=document.createElement(cls[0]==='h'?'mark':'span');n.className=cls;n.append(...el.childNodes);el.replaceWith(n)});
 if(cls)changed()}
/* bulle de surlignage qui apparaît quand on sélectionne du texte en lecture */
let hlRange=null,hlbT=null;
function hideHlb(){const b=$('#hlb');if(b)b.hidden=true;hlRange=null}
function hlbUpdate(){const s=getSelection();let b=$('#hlb');
 const ok=ed&&!V.edit&&s.rangeCount&&!s.isCollapsed&&ed.contains(s.anchorNode)&&ed.contains(s.focusNode)&&s.toString().trim();
 clearTimeout(hlbT);
 if(!ok){hlbT=setTimeout(()=>{if(b&&!b.dataset.busy)b.hidden=true},300);return}
 hlRange=s.getRangeAt(0).cloneRange();
 if(!b){b=document.createElement('div');b.id='hlb';b.className='hlb';b.setAttribute('role','toolbar');b.setAttribute('aria-label','Surligner');
  b.innerHTML=HC.map((c,i)=>`<button data-h="${i}" style="--c:${c}" aria-label="Surligner en ${HN[i].toLowerCase()}"></button>`).join('')+`<button class="x" data-h="-1" aria-label="Retirer le surlignage">${ic('x',16,2.2)}</button>`;
  document.body.appendChild(b);
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.dataset.busy=1});
  b.addEventListener('click',e=>{delete b.dataset.busy;const x=e.target.closest('[data-h]');if(x)markSel('h',+x.dataset.h)})}
 b.hidden=false;placeHlb()}
function placeHlb(){const b=$('#hlb');if(!b||b.hidden||!hlRange)return;const rc=hlRange.getBoundingClientRect();const w=b.offsetWidth,h=b.offsetHeight;
 let top=rc.bottom+14;if(top+h>innerHeight-10)top=Math.max(10,rc.top-h-14);
 b.style.top=top+'px';b.style.left=Math.max(8,Math.min(innerWidth-w-8,rc.left+rc.width/2-w/2))+'px'}
addEventListener('scroll',placeHlb,{passive:true});

function refreshToc(){if(!ed)return;const used=new Set();let n=0;
 const hs=$$('h2,h3',ed).filter(h=>!h.closest('.toc-block,.box'));
 hs.forEach(h=>{if(!/^h-[\w-]+$/.test(h.id)||used.has(h.id))h.id=nid('h-');used.add(h.id);if(h.tagName==='H2'){const v=String(++n);if(h.dataset.n!==v)h.dataset.n=v}else if(h.dataset.n)delete h.dataset.n});
 const items=hs.map(h=>({id:h.id,t:h.textContent.trim()||'(titre vide)',l:h.tagName==='H2'?2:3,n:h.dataset.n}));
 const links=items.map(x=>`<a href="#${x.id}" data-to="${x.id}" class="l${x.l}">${x.l===2?`<b>${x.n}</b>`:''}<span>${esc(x.t)}</span></a>`).join('');
 const side=items.length?links:'<p class="tip">Ajoute des titres : le sommaire se construit tout seul.</p>';
 const tl=$('#tocl');if(tl&&tl.innerHTML!==side)tl.innerHTML=side;
 $$('.toc-block',ed).forEach(b=>{const h='<p class="tt">Sommaire</p>'+(items.length?links:'<p>Ajoute des titres.</p>');if(b.innerHTML!==h)b.innerHTML=h;b.setAttribute('contenteditable','false')})}
function tocJump(e){const a=e.target.closest('[data-to]');if(!a)return;e.preventDefault();const t=document.getElementById(a.dataset.to);if(t){const y=t.getBoundingClientRect().top+scrollY-(V.edit?130:80);window.scrollTo({top:y,behavior:'smooth'});$('#toc').classList.remove('open')}}
function onDocClick(e){
 if(e.target.closest('[data-to]'))return tocJump(e);
 const li=e.target.closest('ul.check>li');if(li&&e.offsetX<26&&e.target===li){li.classList.toggle('done');changed();return}
 const mk=e.target.closest('mark');if(mk&&ed.classList.contains('quiz')){revealGroup(mk);return}
 if(!V.edit)return;
 if(!e.target.closest('figure.ink'))setInkActive(null);
 $$('img.sel',ed).forEach(i=>i.classList.remove('sel'));selImg=null;
 if(e.target.tagName==='IMG'){selImg=e.target;selImg.classList.add('sel')}
 ctxUpdate()}
/* en mode test, un passage surligné découpé en plusieurs morceaux (gras, italique…) se révèle d'un coup */
function revealGroup(mk){const blk=mk.closest('p,li,td,th,h2,h3,h4,div')||ed;const ms=$$('mark',blk);let i=ms.indexOf(mk),a=i,b=i;
 const gap=(x,y)=>{const r=document.createRange();r.setStartAfter(x);r.setEndBefore(y);return r.toString().trim()===''};
 while(a>0&&gap(ms[a-1],ms[a]))a--;while(b<ms.length-1&&gap(ms[b],ms[b+1]))b++;
 const on=!mk.classList.contains('rev');ms.slice(a,b+1).forEach(x=>x.classList.toggle('rev',on))}
function ctxUpdate(){if(!ed||!V.edit)return;const s=getSelection();const n=s.anchorNode;const el=n&&ed.contains(n)?(n.nodeType===1?n:n.parentElement):null;
 const blk=$('#blk');if(blk&&el){const h=el.closest('h2,h3,h4');blk.value=h&&ed.contains(h)?h.tagName.toLowerCase():'p'}
 for(const [c,k] of [['bold','b'],['italic','i'],['underline','u']]){const b=$(`[data-cmd="${k}"]`);if(b)try{b.classList.toggle('on',document.queryCommandState(c))}catch(e){}}
 curCell=el?el.closest('td,th'):null;if(curCell&&!ed.contains(curCell))curCell=null;
 const x=$('#ctx');if(!x)return;
 if(inkActive&&ed.contains(inkActive)){inkCtx(x);return}
 if(selImg&&ed.contains(selImg)){const fig=selImg.closest('figure');x.hidden=false;x.innerHTML=`<b>Image</b><button data-im="w-s">Petite</button><button data-im="w-m">Moyenne</button><button data-im="w-l">Grande</button>${selImg.dataset.draw?'<button data-im="redraw">Modifier le dessin</button>':''}<button data-im="del" class="dz">Supprimer</button>`;
  x.onmousedown=e=>e.preventDefault();x.onclick=e=>{const b=e.target.closest('[data-im]');if(!b)return;const k=b.dataset.im;
   if(k==='del'){(fig||selImg).remove();selImg=null;x.hidden=true}else if(k==='redraw')openDraw(selImg);
   else{let f2=fig;if(!f2){f2=document.createElement('figure');selImg.replaceWith(f2);f2.appendChild(selImg)}f2.classList.remove('w-s','w-m','w-l');f2.classList.add(k)}changed()}}
 else if(curCell){x.hidden=false;x.innerHTML=`<b>Tableau</b><button data-t="row+">+ Ligne</button><button data-t="col+">+ Colonne</button><button data-t="row-">− Ligne</button><button data-t="col-">− Colonne</button><button data-t="del" class="dz">Supprimer</button>`;
  x.onmousedown=e=>e.preventDefault();x.onclick=e=>{const b=e.target.closest('[data-t]');b&&tableOp(b.dataset.t)}}
 else{x.hidden=true;x.innerHTML=''}}
function tableOp(op){const cell=curCell;if(!cell)return;const tr=cell.parentElement,tb=cell.closest('table'),idx=[...tr.children].indexOf(cell);
 if(op==='row+'){const n=document.createElement('tr');for(let i=0;i<tr.children.length;i++){const td=document.createElement('td');td.innerHTML='<br>';n.appendChild(td)}
  if(tr.parentElement.tagName==='THEAD'){const body=tb.tBodies[0]||tb.createTBody();body.insertBefore(n,body.firstChild)}else tr.after(n)}
 else if(op==='col+'){for(const r of tb.rows){const c=document.createElement(r.parentElement.tagName==='THEAD'?'th':'td');c.innerHTML='<br>';const rf=r.children[idx];rf?rf.after(c):r.appendChild(c)}}
 else if(op==='row-'){if(tb.rows.length<=1)tb.remove();else tr.remove()}
 else if(op==='col-'){if(tr.children.length<=1)tb.remove();else for(const r of tb.rows)r.children[idx]&&r.children[idx].remove()}
 else if(op==='del')tb.remove();
 curCell=null;ctxUpdate();changed()}

/* ================= écriture au stylet (Apple Pencil) =================
   Une zone d'écriture est un petit dessin vectoriel (SVG) rangé dans la fiche.
   Le stylet écrit, le doigt fait défiler la page ; la pression règle l'épaisseur du trait. */
const INKW=1000,SVGNS='http://www.w3.org/2000/svg';
const INKC=['#2b2935','#3767a8','#c2413a','#2f7a4a','#7148a8'],INKN=['Graphite','Bleu','Rouge','Vert','Violet'];
const INKS=[[2.6,'Fin'],[4.2,'Moyen'],[7,'Épais']];
let inkActive=null;
const INK={tool:'pen',col:INKC[0],hl:0,size:1,fingers:false};
const inkHist=new WeakMap();
const inkHTML=()=>`<figure class="ink" contenteditable="false" data-bg="lines"><svg viewBox="0 0 ${INKW} 360" xmlns="${SVGNS}"></svg></figure>`;
const q1=v=>Math.round(v*10)/10;
function strokePath(pts,base){const n=pts.length;if(!n)return'';const w=p=>base*(.35+1.1*p);
 if(n<3&&Math.hypot(pts[n-1].x-pts[0].x,pts[n-1].y-pts[0].y)<1.5){const r=w(pts[0].p)/2,{x,y}=pts[0];return`M${q1(x-r)} ${q1(y)}a${q1(r)} ${q1(r)} 0 1 0 ${q1(2*r)} 0a${q1(r)} ${q1(r)} 0 1 0 ${q1(-2*r)} 0Z`}
 const L=[],R=[];
 for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;const r=w(pts[i].p)/2;
  L.push([pts[i].x-dy*r,pts[i].y+dx*r]);R.push([pts[i].x+dy*r,pts[i].y-dx*r])}
 const sm=a=>{let s='';for(let i=1;i<a.length-1;i++)s+=`Q${q1(a[i][0])} ${q1(a[i][1])} ${q1((a[i][0]+a[i+1][0])/2)} ${q1((a[i][1]+a[i+1][1])/2)}`;const l=a[a.length-1];return s+`L${q1(l[0])} ${q1(l[1])}`};
 const Rr=R.slice().reverse(),re=w(pts[n-1].p)/2,rs=w(pts[0].p)/2;
 return`M${q1(L[0][0])} ${q1(L[0][1])}${sm(L)}A${q1(re)} ${q1(re)} 0 0 0 ${q1(Rr[0][0])} ${q1(Rr[0][1])}${sm(Rr)}A${q1(rs)} ${q1(rs)} 0 0 0 ${q1(L[0][0])} ${q1(L[0][1])}Z`}
function inkH(svg){return +(svg.getAttribute('viewBox')||'').split(/\s+/)[3]||360}
function inkSetH(svg,h){svg.setAttribute('viewBox',`0 0 ${INKW} ${Math.round(h)}`)}
function setInkActive(fig){if(inkActive===fig)return;if(inkActive)inkActive.classList.remove('on');inkActive=fig;if(fig){fig.classList.add('on');fig.classList.toggle('fingers',INK.fingers);selImg=null}ctxUpdate()}
function inkSnap(fig){const svg=$('svg',fig);const h=inkHist.get(fig)||[];h.push(svg.innerHTML+'|'+inkH(svg));if(h.length>40)h.shift();inkHist.set(fig,h)}
function inkBind(){let cur=null;
 const pos=(e,svg)=>{const r=svg.getBoundingClientRect();const k=INKW/r.width;return{x:(e.clientX-r.left)*k,y:(e.clientY-r.top)*k,p:e.pointerType==='pen'?Math.max(.05,e.pressure||.5):.5}};
 const erase=(e,svg)=>{for(const el of document.elementsFromPoint(e.clientX,e.clientY))if(el.tagName==='path'&&svg.contains(el)){el.remove();cur.erased=true}};
 /* sur iPad : le stylet ne doit pas faire défiler la page (et Scribble ne doit pas convertir le trait en texte) */
 ed.addEventListener('touchstart',e=>{const fig=e.target.closest&&e.target.closest('figure.ink');if(!fig)return;if(INK.fingers||[...e.touches].some(t=>t.touchType==='stylus'))e.preventDefault()},{passive:false});
 ed.addEventListener('pointerdown',e=>{const fig=e.target.closest('figure.ink');if(!fig||!ed.contains(fig))return;
  setInkActive(fig);if(e.pointerType==='touch'&&!INK.fingers)return;
  e.preventDefault();const svg=$('svg',fig);if(!svg)return;try{fig.setPointerCapture(e.pointerId)}catch(err){}
  inkSnap(fig);cur={fig,svg,id:e.pointerId};
  if(INK.tool==='eraser'){cur.erase=true;erase(e,svg);return}
  const hl=INK.tool==='hl';const el=document.createElementNS(SVGNS,'path');el.setAttribute('fill',hl?HC[INK.hl]:INK.col);if(hl){el.setAttribute('fill-opacity','.7');svg.insertBefore(el,svg.firstChild)}else svg.appendChild(el);
  cur.el=el;cur.hl=hl;cur.pts=[pos(e,svg)];cur.base=hl?26:INKS[INK.size][0]*(e.pointerType==='pen'?1:.85);el.setAttribute('d',strokePath(cur.pts,cur.base))});
 ed.addEventListener('pointermove',e=>{if(!cur||e.pointerId!==cur.id)return;e.preventDefault();
  const evs=e.getCoalescedEvents?e.getCoalescedEvents():[];
  if(cur.erase){for(const ev of(evs.length?evs:[e]))erase(ev,cur.svg);return}
  for(const ev of(evs.length?evs:[e])){let p=pos(ev,cur.svg);const l=cur.pts[cur.pts.length-1];if(Math.hypot(p.x-l.x,p.y-l.y)<1.2)continue;
   if(cur.hl)p.p=.5;else p={x:l.x+(p.x-l.x)*.65,y:l.y+(p.y-l.y)*.65,p:l.p+(p.p-l.p)*.5};cur.pts.push(p);
   if(p.y>inkH(cur.svg)-50)inkSetH(cur.svg,inkH(cur.svg)+220)}
  cur.el.setAttribute('d',strokePath(cur.pts,cur.base))});
 const end=e=>{if(!cur||e.pointerId!==cur.id)return;const c=cur;cur=null;
  if(c.erase){if(!c.erased){const h=inkHist.get(c.fig);h&&h.pop()}else changed();return}
  c.el.setAttribute('d',strokePath(c.pts,c.base));changed()};
 ed.addEventListener('pointerup',end);ed.addEventListener('pointercancel',end)}
function inkCtx(x){const fig=inkActive,svg=$('svg',fig),bg=fig.dataset.bg||'none';
 const tools=[['pen','pen','Stylo'],['hl','marker','Surligneur'],['eraser','eraser','Gomme']];
 x.hidden=false;
 x.innerHTML=`<b>${ic('scribble',18)}</b>${tools.map(([k,i,l])=>`<button data-k="tool" data-v="${k}" class="${INK.tool===k?'on':''}" aria-label="${l}" title="${l}">${ic(i,18)}</button>`).join('')}
  ${INK.tool==='hl'?HC.map((c,i)=>`<button class="dot ${INK.hl===i?'on':''}" data-k="hl" data-v="${i}" style="--c:${c}" aria-label="Surligneur ${HN[i]}"></button>`).join(''):INKC.map((c,i)=>`<button class="dot ${INK.col===c&&INK.tool==='pen'?'on':''}" data-k="col" data-v="${c}" style="--c:${c}" aria-label="Encre ${INKN[i]}"></button>`).join('')}
  ${INK.tool==='pen'?INKS.map(([w,l],i)=>`<button data-k="size" data-v="${i}" class="${INK.size===i?'on':''}" aria-label="Trait ${l.toLowerCase()}" title="Trait ${l.toLowerCase()}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="${1.5+i*1.8}" fill="currentColor"/></svg></button>`).join(''):''}
  <button data-k="bg" title="Fond de la zone">${bg==='lines'?'Lignes':bg==='grid'?'Carreaux':'Uni'}</button>
  <button data-k="fingers" class="${INK.fingers?'on':''}" title="Écrire aussi avec le doigt (sinon le doigt fait défiler)">${ic('hand',18)} Doigt</button>
  <button data-k="grow" title="Agrandir la zone">${ic('down',18)}</button>
  <button data-k="undo" title="Annuler le dernier trait">${ic('undo',18)}</button>
  <button data-k="del" class="dz" title="Supprimer la zone">${ic('trash',18)}</button>`;
 x.onmousedown=e=>e.preventDefault();
 x.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,v=b.dataset.v;
  if(k==='tool')INK.tool=v;else if(k==='col'){INK.col=v;INK.tool='pen'}else if(k==='hl')INK.hl=+v;else if(k==='size')INK.size=+v;
  else if(k==='bg'){const o=['lines','grid','none'];fig.dataset.bg=o[(o.indexOf(bg)+1)%3];changed()}
  else if(k==='fingers'){INK.fingers=!INK.fingers;fig.classList.toggle('fingers',INK.fingers);toast(INK.fingers?'Le doigt écrit aussi dans les zones d’écriture.':'Le doigt fait défiler, seul le stylet écrit.',2200)}
  else if(k==='grow'){inkSnap(fig);inkSetH(svg,inkH(svg)+240);changed()}
  else if(k==='undo'){const h=inkHist.get(fig);if(h&&h.length){const[html,hh]=h.pop().split('|');svg.innerHTML=html;inkSetH(svg,+hh);changed()}}
  else if(k==='del'){fig.remove();inkActive=null;x.hidden=true;changed();return}
  inkCtx(x)}}

/* ---- collage et glisser-déposer ---- */
function grabClip(cd){if(!cd)return null;return{file:[...(cd.files||[])].find(f=>f.type.startsWith('image/')),html:cd.getData('text/html'),text:cd.getData('text/plain')||''}}
function onPaste(e){if(e.target.closest&&e.target.closest('figure.ink'))return;const d=grabClip(e.clipboardData);if(!d)return;e.preventDefault();
 const s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode))savedRange=s.getRangeAt(0).cloneRange();handleClip(d)}
function handleClip({file,html,text}){
 if(file){addImage(file);return}
 if(!html&&!text)return;
 if(text.length>320&&!/class="(box|toc-block|ink)/.test(html)){openImport('paste',html?cleanPaste(html):textToHtml(text));return}
 const h=html?cleanPaste(html):esc(text).replace(/\n/g,'<br>');
 if(/<(p|h\d|ul|ol|table|div|figure|svg)[\s>]/i.test(h))insBlock(h,{replaceSel:true});else insInline(h)}
function onDrop(e){const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])].filter(f=>f.type.startsWith('image/'));if(!fs.length)return;e.preventDefault();
 const r=document.caretRangeFromPoint?document.caretRangeFromPoint(e.clientX,e.clientY):null;if(r&&ed.contains(r.startContainer))savedRange=r;
 (async()=>{for(const f of fs)await addImage(f)})()}
/* en lecture : coller ou déposer une image ouvre la modification et l'ajoute à la fin */
document.addEventListener('paste',e=>{if(!V.f||V.edit||!ed||$('.ov'))return;if(e.target.closest&&e.target.closest('input,textarea,[contenteditable=true]'))return;
 const d=grabClip(e.clipboardData);if(!d||(!d.file&&!d.html&&!d.text))return;e.preventDefault();setEdit(true);savedRange=null;setTimeout(()=>handleClip(d),30)});
document.addEventListener('dragover',e=>{if(V.f&&!V.edit&&ed&&e.dataTransfer&&[...e.dataTransfer.types].includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{if(!V.f||V.edit||!ed)return;const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])].filter(f=>f.type.startsWith('image/'));if(!fs.length)return;e.preventDefault();
 setEdit(true);savedRange=null;setTimeout(async()=>{for(const f of fs)await addImage(f)},30)});

/* ================= IA (optionnelle, avec ta propre clé) ================= */
const KEY='mes-fiches-cle-api';
const getKey=()=>{try{return localStorage.getItem(KEY)||''}catch(e){return''}};
const setKey=v=>{try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY)}catch(e){}};
const MODELS=[['claude-sonnet-5-5','Claude Sonnet 5.5 (recommandé)'],['claude-haiku-5-5','Claude Haiku 5.5 (rapide, économique)'],['claude-opus-5-5','Claude Opus 5.5 (le plus poussé)']];
async function ai({prompt,images,onText,signal,maxTokens=12000}){
 const key=getKey();if(!key){const e=new Error('nokey');e.code='nokey';throw e}
 const content=[];for(const b of images||[]){const d=await toDataURL(b);content.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:d.split(',')[1]}})}
 content.push({type:'text',text:prompt});
 let r;try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
  body:JSON.stringify({model:S.settings.model||DEF.model,max_tokens:maxTokens,stream:!!onText,messages:[{role:'user',content}]})})}
 catch(e){if(e.name==='AbortError')throw e;const x=new Error('Connexion au service d’IA impossible. Vérifie ta connexion internet.');x.code='net';throw x}
 if(!r.ok){let msg='';try{msg=(await r.json()).error.message}catch(e){}const x=new Error(r.status===401?'Clé API refusée : vérifie-la dans Réglages.':r.status===429?'Trop de demandes pour le moment, réessaie dans une minute.':r.status===529||r.status>=500?'Le service d’IA est surchargé, réessaie bientôt.':(msg||'Erreur '+r.status));x.code='http';throw x}
 if(!onText){const j=await r.json();return{text:(j.content||[]).filter(c=>c.type==='text').map(c=>c.text).join(''),truncated:j.stop_reason==='max_tokens'}}
 const rd=r.body.getReader(),dec=new TextDecoder();let buf='',text='',truncated=false;
 for(;;){const {value,done}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;
  while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);if(!line.startsWith('data:'))continue;let ev;try{ev=JSON.parse(line.slice(5))}catch(e){continue}
   if(ev.type==='content_block_delta'&&ev.delta&&ev.delta.type==='text_delta'){text+=ev.delta.text;onText(text)}
   else if(ev.type==='message_delta'&&ev.delta&&ev.delta.stop_reason==='max_tokens')truncated=true;
   else if(ev.type==='error'){const x=new Error((ev.error&&ev.error.message)||'Erreur du service d’IA');x.code='http';throw x}}}
 return{text,truncated}}
const NOKEY='La mise en page automatique utilise l’IA de Claude avec ta propre clé API. Ajoute-la dans Réglages › Intelligence artificielle.';
const RULES=`Réponds UNIQUEMENT avec un fragment HTML : pas de \`\`\`, pas de <html>, <head>, <style>, d'attribut style ni de script.
Balises permises : h1 (une seule, le titre de la fiche, au tout début), h2, h3, p, ul, ol, li, strong, em, mark, sub, sup, br, hr, table, thead, tbody, tr, th, td, div, svg et ses éléments de dessin.
Encadrés : <div class="box TYPE"><p class="box-t">Titre court</p> …contenu… </div> avec TYPE = def (définition), key (à retenir / l'essentiel), ex (exemple), warn (attention, piège fréquent), tip (astuce, moyen mnémotechnique).`;
const SVGR=`schéma sobre et élégant en <svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg"> : rectangles arrondis (rx="10") remplis de couleurs très douces (#eef4ff, #fff6dc, #e9f8ee, #f4ecfb, #f2f2f7) avec un contour fin (stroke-width 1.5) d'une teinte plus soutenue, flèches fines avec <path> ou <line> et une petite pointe en <polygon>, textes <text> en français (font-size 15 à 16, font-family="-apple-system, Helvetica, sans-serif", fill="#1d1d1f"), bien alignés, lisibles, sans chevauchement`;
function fichePrompt(o){return `Tu es un excellent professeur qui transforme des contenus en fiches de révision claires, structurées et élégantes, en français, pour un adulte.
${RULES}
Construis la fiche ainsi :
- <h1> : un titre court et précis.
- Juste après : <div class="box key"><p class="box-t">L'essentiel</p><p>2 ou 3 phrases qui résument tout.</p></div>
- Des parties <h2> courtes et explicites (3 à 7), avec des <h3> si utile.
- Phrases courtes et précises ; listes à puces plutôt que longs paragraphes ; explique les termes techniques.
- Chaque définition importante dans un encadré def ; les termes clés en <strong> ; au plus un <mark> par partie, sur l'idée la plus importante.
- Un <table> (avec <thead>) dès qu'on compare, classe ou date des éléments.
- Des encadrés ex pour des exemples concrets, warn pour les pièges, tip pour les moyens de mémorisation, seulement s'ils aident vraiment.
${o.schema?`- Quand un processus, un cycle, une chronologie ou une structure s'y prête, ajoute 1 ou 2 schémas : ${SVGR}.`:'- N’ajoute pas de schéma.'}
- Termine par <h2>À retenir</h2> et une liste de 3 à 6 points.
${o.level==='court'?'- Fais une SYNTHÈSE : garde l’essentiel, environ une page.':'- Sois COMPLET : garde toutes les informations utiles de la source.'}
- Reste fidèle à la source : n'invente aucun fait, chiffre, date ou nom. Ignore menus, publicités, liens de navigation et mentions du site.`}
const AIK={simple:['Simplifier, clarifier','spark'],exemple:['Ajouter un exemple concret','box'],table:['Transformer en tableau','table'],points:['Résumer en points clés','ul'],schema:['En faire un schéma','pen']};
const AIP={simple:'Réécris ce passage de fiche de révision de façon plus claire et plus concise, phrases courtes, termes clés en <strong>. Garde toutes les informations.',
 exemple:'Garde ce passage tel quel puis ajoute juste après un encadré <div class="box ex"><p class="box-t">Exemple</p>…</div> avec un exemple concret et exact qui aide à comprendre.',
 table:'Transforme ce passage en un tableau HTML clair (<table> avec <thead>), sans perdre d’information.',
 points:'Résume ce passage en une liste à puces de points clés (3 à 7), termes clés en <strong>.',
 schema:`Transforme ce passage en un ${SVGR}, suivi d’une phrase de légende en <p>.`};
async function aiSel(kind){
 if(!getKey()){toast(NOKEY,7000,['Réglages',()=>openSettings('ai')]);return}
 restoreSel();const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast('Sélectionne d’abord un passage.');return}
 const r=s.getRangeAt(0);const d=document.createElement('div');d.appendChild(r.cloneContents());const src=d.innerHTML;
 const ph=document.createElement('span');ph.className='aiwait';ph.contentEditable='false';ph.textContent='Réécriture en cours…';
 r.deleteContents();const tb=topBlock(r.startContainer);(tb&&tb!==ed&&tb.nodeType===1&&!tb.textContent.trim())?tb.replaceWith(ph):r.insertNode(ph);
 const put=h=>{const t=document.createElement('template');t.innerHTML=h;ph.replaceWith(t.content);refreshToc();changed()};
 try{const out=await ai({prompt:`${AIP[kind]}\n${RULES}\nPas de <h1>.\n\nPassage :\n${src}`,maxTokens:6000});put(clean(strip(out.text))||clean(src))}
 catch(e){put(clean(src));toast(e.message||'La réécriture n’a pas abouti.')}}

/* ---- import : coller / photo ---- */
function openImport(mode,pre){
 const inEd=!!ed&&V.edit;let photo=null,abort=null,result='';
 const subOpts=subsSorted().map(s=>`<option value="${esc(s.id)}" ${s.id===V.sub?'selected':''}>${esc(s.name)}</option>`).join('');
 const m=modal(`<h2>Importer un cours</h2>
 <div class="seg" role="tablist"><button data-m="paste" role="tab">${ic('paste',17)} Texte</button><button data-m="photo" role="tab">${ic('camera',17)} Photo</button></div>
 <div data-p="paste"><div class="pastebox" contenteditable="true" aria-label="Zone où coller le texte"></div></div>
 <div data-p="photo" hidden><label class="drop" tabindex="0">${ic('camera',30,1.6)}<b>Prendre ou choisir une photo</b><span>Cours imprimé ou manuscrit, page de livre, schéma…</span><input type="file" accept="image/*" hidden></label>
  <label class="chk"><input type="checkbox" class="sw" id="keepph" checked> Garder la photo originale dans la fiche</label></div>
 <div class="opts"><span>Mise en page</span><div class="seg" id="sty"><button data-v="fiche" class="on">Fiche optimisée</button><button data-v="fidele">Fidèle au texte</button></div></div>
 <div class="opts" id="lvlrow"><span>Longueur</span><div class="seg" id="lvl"><button data-v="complet" class="on">Complète</button><button data-v="court">Synthèse</button></div><label class="chk"><input type="checkbox" class="sw" id="sch" checked> Schémas si utile</label></div>
 ${inEd?'':`<label class="fl" style="margin-top:14px">Matière<select id="isub">${subOpts}</select></label>`}
 <div class="note" id="nokey" hidden><span>${esc(NOKEY)}</span><button class="btn" data-x="keys">Ouvrir les réglages</button></div>
 <div class="actions"><button class="btn" data-x="raw">Insérer sans IA</button><button class="btn pri" data-x="go">${ic('spark',18)} Mettre en page</button></div>
 <div class="result" hidden><div class="rhead"><span class="spin"></span><span id="rmsg"></span></div><div class="doc preview"></div>
 <div class="actions"><button class="btn" data-x="stop">Arrêter</button><button class="btn" data-x="again" hidden>Recommencer</button>${inEd?'<button class="btn" data-x="newf" hidden>Nouvelle fiche</button><button class="btn pri" data-x="ins" hidden>Insérer dans la fiche</button>':'<button class="btn pri" data-x="newf" hidden>Créer la fiche</button>'}</div></div>`,'wide',{onClose:()=>abort&&abort.abort()});
 const pb=$('.pastebox',m),res=$('.result',m),pv=$('.preview',m);let sty='fiche',lvl='complet';
 const setMode=k=>{mode=k;$$('[data-m]',m).forEach(b=>{b.classList.toggle('on',b.dataset.m===k);b.setAttribute('aria-selected',b.dataset.m===k)});$$('[data-p]',m).forEach(p=>p.hidden=p.dataset.p!==k);if(k==='paste')setTimeout(()=>pb.focus(),40)};
 setMode(mode);if(pre)pb.innerHTML=pre;
 const isub=$('#isub',m);const tint=()=>pv.setAttribute('style',scv((sub(isub?isub.value:V.sub)||{}).color||'#007aff'));tint();isub&&isub.addEventListener('change',tint);
 if(!getKey())$('#nokey',m).hidden=false;
 pb.addEventListener('paste',e=>{const cd=e.clipboardData;if(!cd)return;e.preventDefault();const h=cd.getData('text/html');const t=cd.getData('text/plain');pb.innerHTML=h?cleanPaste(h):textToHtml(t)});
 const fi=$('input[type=file]',m),drop=$('.drop',m);
 drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fi.click()}});
 fi.addEventListener('change',async()=>{const f=fi.files[0];if(!f)return;photo=await shrink(f,1700,.85);const u=URL.createObjectURL(photo);drop.classList.add('has');drop.innerHTML=`<img src="${u}" alt="Photo choisie"><span>Touche pour changer de photo</span>`;drop.appendChild(fi)});
 m.addEventListener('click',async e=>{
  const mb=e.target.closest('[data-m]');if(mb)return setMode(mb.dataset.m);
  const sv=e.target.closest('#sty [data-v],#lvl [data-v]');if(sv){$$('button',sv.parentElement).forEach(b=>b.classList.toggle('on',b===sv));if(sv.parentElement.id==='sty'){sty=sv.dataset.v;$('#lvlrow',m).style.opacity=sty==='fiche'?1:.4}else lvl=sv.dataset.v;return}
  const x=e.target.closest('[data-x]');if(!x)return;const k=x.dataset.x;
  if(k==='keys'){m.close();openSettings('ai')}
  else if(k==='raw'){let h=mode==='paste'?cleanPaste(pb.innerHTML):'';if(mode==='photo'&&photo)h=`<figure class="w-l"><img src="${esc(await storeImage(photo))}" alt="Photo du cours"><figcaption>Photo du cours</figcaption></figure>`;
   if(!h.trim()){toast(mode==='paste'?'Colle d’abord un texte.':'Choisis d’abord une photo.');return}deliver(h);m.close()}
  else if(k==='go'||k==='again')run();else if(k==='stop')abort&&abort.abort();
  else if(k==='ins'){deliver(result,true);m.close()}else if(k==='newf'){deliver(result,false,true);m.close()}});
 async function run(){
  if(!getKey()){$('#nokey',m).hidden=false;toast(NOKEY,6000);return}
  let prompt,images;
  if(mode==='paste'){const h=pb.innerHTML.trim();if(!h){toast('Colle d’abord un texte.');pb.focus();return}
   prompt=(sty==='fiche'?fichePrompt({schema:$('#sch',m).checked,level:lvl}):`Remets au propre ce contenu en fiche lisible, en français, SANS reformuler ni résumer : garde le texte, organise seulement la mise en forme (titres, listes, tableaux).\n${RULES}\nCommence par un <h1> de titre.`)+`\n\nContenu copié :\n${h.slice(0,80000)}`}
  else{if(!photo){toast('Choisis d’abord une photo.');return}images=[photo];
   prompt=`Voici la photo d'une page de cours (imprimée ou manuscrite). Lis tout le texte visible et recopie-le fidèlement, sans rien inventer ; écris [illisible] pour un mot que tu ne peux pas lire. Si la photo contient un schéma, redessine-le proprement : ${SVGR}.\n`+(sty==='fiche'?fichePrompt({schema:$('#sch',m).checked,level:lvl}):`Garde le texte tel quel, organise-le seulement (titres, listes, tableaux).\n${RULES}\nCommence par un <h1> de titre.`)}
  res.hidden=false;pv.innerHTML='';result='';$('.spin',m).hidden=false;$('#rmsg',m).textContent=mode==='photo'?'Lecture de la photo et mise au propre…':'Mise en page en cours…';
  $$('[data-x=ins],[data-x=newf],[data-x=again]',m).forEach(b=>b.hidden=true);$('[data-x=stop]',m).hidden=false;res.scrollIntoView({behavior:'smooth',block:'start'});
  const ac=new AbortController();abort=ac;let raf=0,last='';
  const show=t=>{last=t;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;pv.innerHTML=clean(strip(last))})};
  try{const out=await ai({prompt,images,signal:ac.signal,onText:show});
   result=clean(strip(out.text));pv.innerHTML=result;$('#rmsg',m).textContent=out.truncated?'Fiche prête (le contenu était long : la fin a pu être coupée).':'Fiche prête. Tu pourras tout modifier ensuite.';
   if(mode==='photo'&&$('#keepph',m).checked){const u=await storeImage(photo);result+=`<h2>Photo originale</h2><figure class="w-m"><img src="${esc(u)}" alt="Photo originale du cours"><figcaption>Photo originale</figcaption></figure>`}
   $$('[data-x=ins],[data-x=newf],[data-x=again]',m).forEach(b=>b.hidden=false)}
  catch(e){$('#rmsg',m).textContent=ac.signal.aborted?'Arrêté.':(e.message||'La mise en page n’a pas abouti.');$('[data-x=again]',m).hidden=false;if(last){result=clean(strip(last));$$('[data-x=ins],[data-x=newf]',m).forEach(b=>b.hidden=false)}}
  finally{$('.spin',m).hidden=true;$('[data-x=stop]',m).hidden=true;abort=null}}
 function deliver(html,intoEd=inEd,forceNew=false){
  const d=document.createElement('div');d.innerHTML=html;const h1=$('h1',d);const title=h1?h1.textContent.trim():'';h1&&h1.remove();const body=d.innerHTML;
  if(intoEd&&!forceNew&&ed){insBlock(body);const f=fiche(V.f);if(f&&!f.title&&title){f.title=title;const t=$('#ftitle');if(t)t.value=title}commit();toast('Contenu ajouté',1600);return}
  const sid=(isub&&isub.value)||V.sub||(subsSorted()[0]||{}).id;if(!sid){toast('Crée d’abord une matière.');return}
  newFiche(sid,title||'Nouvelle fiche',body)}}

/* ================= dessin ================= */
const DCOL=['#2b2935','#c2413a','#e08a3c','#e6c34a','#4f9a6a','#3767a8','#7b6cd9','#a35bc4'];
function openDraw(img){
 const TOOLS=[['pen','pen','Stylo'],['hl','marker','Surligneur'],['eraser','eraser','Gomme'],['line','line','Trait'],['arrow','arrow','Flèche'],['rect','rect','Rectangle'],['ellipse','circle','Ellipse'],['text','text','Texte']];
 const m=modal(`<h2>${img?'Modifier le dessin':'Dessin'}</h2>
 <div class="dtools"><div class="grp" role="group" aria-label="Outils">${TOOLS.map(([k,n,l],i)=>`<button class="tl ${i?'':'on'}" data-tool="${k}" aria-label="${l}" title="${l}">${ic(n)}</button>`).join('')}</div>
 <div class="grp" role="group" aria-label="Couleurs">${DCOL.map((c,i)=>`<button class="dot ${i?'':'on'}" data-col="${c}" style="--c:${c}" aria-label="Couleur ${i+1}"></button>`).join('')}</div>
 <label class="rng">Épaisseur <input type="range" min="1" max="20" value="3" id="dsz"></label>
 <select id="dbg" aria-label="Fond"><option value="blank">Fond uni</option><option value="grid">Quadrillé</option><option value="lines">Ligné</option><option value="dots">Pointillé</option></select>
 <button class="tl" data-d="undo" aria-label="Annuler le dernier trait">${ic('undo')}</button><button class="btn" data-d="clear">Effacer tout</button></div>
 <div class="cwrap"><canvas class="bgc"></canvas><canvas class="cv"></canvas><canvas class="ovc"></canvas></div>
 <div class="actions"><span class="mut" style="margin-right:auto;font-size:13px;align-self:center">Avec l’Apple Pencil, la pression règle l’épaisseur.</span><button class="btn" data-d="cancel">Annuler</button><button class="btn pri" data-d="ok">${img?'Mettre à jour':'Insérer'}</button></div>`,'wide',{sticky:true});
 const W=1400,H=900,bg=$('.bgc',m),cv=$('.cv',m),o=$('.ovc',m);[bg,cv,o].forEach(c=>{c.width=W;c.height=H});
 const x=cv.getContext('2d'),ox=o.getContext('2d');let tool='pen',col=DCOL[0],size=3,drawing=false,pts=[],start=null;const hist=[];
 function drawBg(k){const g=bg.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.strokeStyle='#e3e3e8';g.fillStyle='#c7c7cc';g.lineWidth=1.5;
  const ln=(a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
  if(k==='grid'){for(let i=40;i<W;i+=40)ln(i,0,i,H);for(let j=40;j<H;j+=40)ln(0,j,W,j)}else if(k==='lines'){for(let j=60;j<H;j+=50)ln(0,j,W,j)}else if(k==='dots'){for(let i=40;i<W;i+=40)for(let j=40;j<H;j+=40){g.beginPath();g.arc(i,j,2.2,0,7);g.fill()}}}
 drawBg('blank');
 if(img){const im=new Image();im.onload=()=>x.drawImage(im,0,0,W,H);im.src=img.src}
 const snap=()=>{hist.push(x.getImageData(0,0,W,H));if(hist.length>14)hist.shift()};
 const pos=e=>{const r=o.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height,p:e.pointerType==='pen'?(e.pressure||.5):.5}};
 const pen=(c,p)=>{c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.globalCompositeOperation=tool==='eraser'?'destination-out':'source-over';c.lineWidth=tool==='eraser'?size*6:size*p.p*2.2};
 function path(c,ps,w,a){c.save();c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(ps[0].x,ps[0].y);for(let i=1;i<ps.length;i++){const q={x:(ps[i-1].x+ps[i].x)/2,y:(ps[i-1].y+ps[i].y)/2};c.quadraticCurveTo(ps[i-1].x,ps[i-1].y,q.x,q.y)}c.lineTo(ps[ps.length-1].x,ps[ps.length-1].y);c.stroke();c.restore()}
 function shape(c,a,b){c.save();c.strokeStyle=col;c.lineWidth=size*1.3;c.lineCap='round';c.lineJoin='round';c.beginPath();
  if(tool==='line'||tool==='arrow'){c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();if(tool==='arrow'){const an=Math.atan2(b.y-a.y,b.x-a.x),L=14+size*3;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x-L*Math.cos(an-.42),b.y-L*Math.sin(an-.42));c.moveTo(b.x,b.y);c.lineTo(b.x-L*Math.cos(an+.42),b.y-L*Math.sin(an+.42));c.stroke()}}
  else if(tool==='rect'){const X=Math.min(a.x,b.x),Y=Math.min(a.y,b.y),w=Math.abs(b.x-a.x),h=Math.abs(b.y-a.y);c.roundRect?c.roundRect(X,Y,w,h,12):c.rect(X,Y,w,h);c.stroke()}
  else if(tool==='ellipse'){c.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2,Math.abs(b.y-a.y)/2,0,0,Math.PI*2);c.stroke()}c.restore()}
 const dfont=()=>fontCss(S.settings.fh);
 function placeText(e){const p=pos(e),r=o.getBoundingClientRect();const fpx=18+size*3;const inp=document.createElement('input');inp.className='dtxt';inp.setAttribute('aria-label','Texte à placer');
  inp.style.left=(e.clientX-r.left)+'px';inp.style.top=(e.clientY-r.top)+'px';inp.style.font=`500 ${fpx*r.width/W}px ${dfont()}`;inp.style.color=col;
  $('.cwrap',m).appendChild(inp);setTimeout(()=>inp.focus(),10);let done=false;
  const fin=()=>{if(done)return;done=true;if(inp.value.trim()){snap();x.save();x.globalCompositeOperation='source-over';x.font=`500 ${fpx}px ${dfont()}`;x.fillStyle=col;x.textBaseline='middle';x.fillText(inp.value,p.x,p.y);x.restore()}inp.remove()};
  inp.addEventListener('keydown',ev=>{if(ev.key==='Enter')fin();if(ev.key==='Escape'){done=true;inp.remove()}});inp.addEventListener('blur',fin)}
 o.addEventListener('pointerdown',e=>{e.preventDefault();if(tool==='text'){placeText(e);return}o.setPointerCapture(e.pointerId);drawing=true;snap();const p=pos(e);pts=[p];start=p;if(tool==='pen'||tool==='eraser'){x.beginPath();x.moveTo(p.x,p.y)}});
 o.addEventListener('pointermove',e=>{if(!drawing)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const ev of (evs.length?evs:[e])){const p=pos(ev);
  if(tool==='pen'||tool==='eraser'){pen(x,p);const l=pts[pts.length-1];const mx=(l.x+p.x)/2,my=(l.y+p.y)/2;x.quadraticCurveTo(l.x,l.y,mx,my);x.stroke();x.beginPath();x.moveTo(mx,my);pts.push(p)}
  else if(tool==='hl')pts.push(p);else start.end=p}
  if(tool==='hl'){ox.clearRect(0,0,W,H);path(ox,pts,size*5,.33)}else if(tool!=='pen'&&tool!=='eraser'){ox.clearRect(0,0,W,H);shape(ox,start,start.end||start)}});
 const end=e=>{if(!drawing)return;drawing=false;ox.clearRect(0,0,W,H);
  if(tool==='hl')path(x,pts,size*5,.33);else if(tool==='pen'||tool==='eraser'){if(pts.length===1){pen(x,pts[0]);x.lineTo(pts[0].x+.1,pts[0].y+.1);x.stroke()}x.globalCompositeOperation='source-over'}else shape(x,start,pos(e))};
 o.addEventListener('pointerup',end);o.addEventListener('pointercancel',end);
 $('#dsz',m).addEventListener('input',e=>size=+e.target.value);$('#dbg',m).addEventListener('change',e=>drawBg(e.target.value));
 m.addEventListener('click',async e=>{const t=e.target.closest('[data-tool]');if(t){tool=t.dataset.tool;$$('[data-tool]',m).forEach(b=>b.classList.toggle('on',b===t));return}
  const c=e.target.closest('[data-col]');if(c){col=c.dataset.col;$$('[data-col]',m).forEach(b=>b.classList.toggle('on',b===c));if(tool==='eraser'){tool='pen';$$('[data-tool]',m).forEach(b=>b.classList.toggle('on',b.dataset.tool==='pen'))}return}
  const d=e.target.closest('[data-d]');if(!d)return;const k=d.dataset.d;
  if(k==='undo'){hist.length&&x.putImageData(hist.pop(),0,0)}else if(k==='clear'){snap();x.clearRect(0,0,W,H)}
  else if(k==='cancel'){if(hist.length&&!await ask('Abandonner le dessin ?','Les traits non insérés seront perdus.','Abandonner'))return;m.close()}
  else if(k==='ok'){d.disabled=true;const out=document.createElement('canvas');out.width=W;out.height=H;const g=out.getContext('2d');g.drawImage(bg,0,0);g.drawImage(cv,0,0);
   const url=out.toDataURL('image/jpeg',.88);
   if(img&&ed&&ed.contains(img)){img.src=url;changed()}else insBlock(`<figure class="w-l"><img src="${esc(url)}" alt="Schéma dessiné" data-draw="1"><figcaption>Schéma</figcaption></figure>`);m.close()}})}

/* ================= PDF ================= */
const H2P='vendor/html2pdf.bundle.min.js';
async function exportPdf(id){
 if(id===V.f)commit();const f=fiche(id);if(!f)return;const s=sub(f.sub)||{color:'#007aff',name:''};
 toast('Création du PDF…',0);
 try{await loadScript(H2P)}catch(e){toast('Module PDF introuvable.');return}
 const w=document.createElement('div');w.className='pdfw';w.setAttribute('style',scv(s.color));
 w.innerHTML=`<div class="band"><span class="tag">${esc(s.name)}</span><h1>${esc(f.title||'Sans titre')}</h1></div><div class="doc">${clean(f.html)}</div>`;
 $$('[contenteditable]',w).forEach(n=>n.removeAttribute('contenteditable'));document.body.appendChild(w);
 const name=((f.title||'fiche').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w-]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'fiche')+'.pdf';
 let blob;try{try{await document.fonts.ready}catch(e){}
  blob=await window.html2pdf().set({margin:[8,0,10,0],filename:name,image:{type:'jpeg',quality:.95},html2canvas:{scale:2,backgroundColor:'#ffffff',logging:false},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','legacy'],avoid:['.box','tr','figure','svg','h2','h3','.toc-block']}}).from(w).outputPdf('blob')}
 catch(e){w.remove();toast('La création du PDF a échoué.');return}
 w.remove();$('.toast')&&$('.toast').remove();offerFile(blob,name,'Ton PDF est prêt')}

/* ================= actions ================= */
function newFiche(sid,title='',html='<h2>Introduction</h2><p><br></p>'){const now=Date.now();
 const f={id:nid('f'),sub:sid,title,html:clean(html),created:now,updated:now};S.fiches.push(f);persist('fiches',f);V.f=f.id;V.sub=sid;V.q='';V.edit=true;render();return f}
function editSub(id){const s=id?sub(id):null;let color=s?okc(s.color):PALETTE[S.subs.length%PALETTE.length];
 const m=modal(`<h2>${s?'Modifier la matière':'Nouvelle matière'}</h2>
 <div class="group"><div class="gr"><span class="tag" id="sprev" style="${scv(color)};height:30px;width:30px;padding:0;justify-content:center">${ic('book',16,2)}</span><input class="inp" id="sn" value="${esc(s?s.name:'')}" placeholder="Nom (ex. Droit civil, Biologie…)" maxlength="40" autofocus style="text-align:left;max-width:none;flex:1" aria-label="Nom de la matière"></div>
 <div class="swatch">${PALETTE.map(c=>`<button class="dot ${c===color?'on':''}" data-c="${c}" style="--c:${c}" aria-label="Couleur ${c}"></button>`).join('')}<label class="dot cust" title="Autre couleur"><input type="color" value="${color}" aria-label="Couleur personnalisée"></label></div></div>
 ${s?`<div class="actions" style="justify-content:flex-start"><button class="btn" data-x="up">${ic('up',18)}Monter</button><button class="btn" data-x="down">${ic('down',18)}Descendre</button><span class="sp"></span><button class="btn danger" data-x="del">${ic('trash',18)}Supprimer</button></div>`:''}
 <div class="actions"><button class="btn" data-x="cancel">Annuler</button><button class="btn pri" data-x="ok">${s?'Enregistrer':'Créer'}</button></div>`,'small');
 const prev=()=>$('#sprev',m).setAttribute('style',scv(color)+';height:30px;width:30px;padding:0;justify-content:center');
 $('#sn',m).addEventListener('keydown',e=>{if(e.key==='Enter')$('[data-x=ok]',m).click()});
 $('input[type=color]',m).addEventListener('input',e=>{color=e.target.value;$$('.dot',m).forEach(d=>d.classList.remove('on'));prev()});
 m.addEventListener('click',async e=>{const d=e.target.closest('[data-c]');if(d){color=d.dataset.c;$$('.dot',m).forEach(x=>x.classList.toggle('on',x===d));prev();return}
  const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;
  if(k==='cancel')m.close();
  else if(k==='ok'){const name=$('#sn',m).value.trim();if(!name){$('#sn',m).focus();toast('Donne un nom à la matière.');return}
   if(s){s.name=name;s.color=color;persist('matieres')}else{const n={id:nid('m'),name,color,order:Math.max(0,...S.subs.map(x=>x.order||0))+1,created:Date.now()};S.subs.push(n);persist('matieres');V.sub=n.id;V.f=null;V.q=''}
   m.close();render()}
  else if(k==='up'||k==='down'){const arr=subsSorted();const i=arr.indexOf(s),j=k==='up'?i-1:i+1;if(j<0||j>=arr.length)return;arr.splice(i,1);arr.splice(j,0,s);arr.forEach((x,n)=>x.order=n);persist('matieres');renderTabs()}
  else if(k==='del'){const n=count(s.id);m.close();if(!await ask(`Supprimer « ${s.name} » ?`,n?`Ses ${n} fiche${n>1?'s':''} seront supprimées aussi. C’est définitif.`:'Cette matière est vide.'))return;
   S.fiches.filter(f=>f.sub===s.id).forEach(f=>unpersist('fiches',f.id));S.fiches=S.fiches.filter(f=>f.sub!==s.id);S.subs=S.subs.filter(x=>x!==s);unpersist('matieres');if(V.sub===s.id){V.sub=null;V.f=null}render()}})}
function ficheMenu(anchor,id){const f=fiche(id);if(!f)return;
 pop(anchor,`${V.f!==id?`<button data-a="open">${ic('edit',18)}Ouvrir</button>`:''}<button data-a="pdf">${ic('share',18)}Exporter en PDF</button><button data-a="dup">${ic('copy',18)}Dupliquer</button><button data-a="move">${ic('move',18)}Déplacer…</button><button data-a="del" class="dz">${ic('trash',18)}Supprimer</button>`,async b=>{
  const a=b.dataset.a;
  if(a==='open'){V.f=id;V.edit=false;render()}else if(a==='pdf')exportPdf(id);
  else if(a==='dup'){if(V.f===id)commit();const n={...f,id:nid('f'),title:(f.title||'Sans titre')+' (copie)',created:Date.now(),updated:Date.now()};S.fiches.push(n);persist('fiches',n);render();toast('Fiche dupliquée',1500)}
  else if(a==='move')pop(anchor,`<div class="lbl">Déplacer vers</div>${subsSorted().filter(s=>s.id!==f.sub).map(s=>`<button data-s="${esc(s.id)}"><span class="sd" style="--c:${okc(s.color)}"></span>${esc(s.name)}</button>`).join('')||'<div class="lbl">Aucune autre matière</div>'}`,x=>{if(!x.dataset.s)return;f.sub=x.dataset.s;f.updated=Date.now();persist('fiches',f);if(V.f===id)V.sub=f.sub;render();toast('Fiche déplacée',1500)});
  else if(a==='del'){if(!await ask(`Supprimer « ${f.title||'Sans titre'} » ?`,'La fiche sera supprimée définitivement.'))return;S.fiches=S.fiches.filter(x=>x!==f);unpersist('fiches',id);if(V.f===id)V.f=null;render()}})}

/* ================= réglages ================= */
function fontOptions(v){const g=S.settings.gfonts||[];
 const o=(n,l=n)=>`<option value="${esc(n)}" ${n===v?'selected':''}>${esc(l)}</option>`;
 return `<optgroup label="Écriture manuscrite">${o(HAND,'Edu Hand (manuscrite)')}</optgroup><optgroup label="Polices Apple / système">${Object.keys(SYS).map(n=>o(n)).join('')}</optgroup>${customFams.length?`<optgroup label="Mes fichiers de police">${customFams.map(n=>o(n)).join('')}</optgroup>`:''}${g.length?`<optgroup label="Google Fonts">${g.map(n=>o(n)).join('')}</optgroup>`:''}`}
function openSettings(focus){const s=S.settings;
 const cur=k=>theme()[k];
 const papers=()=>PAPERS.map(([c,l])=>`<button class="ppr ${okc(s.paper)===c?'on':''}" data-paper="${c}" data-pat="${esc(s.pat||'plain')}" style="--c:${c}" aria-label="Papier ${l}">${l}</button>`).join('')+`<label class="ppr dot cust" style="width:66px;height:84px;border-radius:5px" title="Autre couleur de papier"><input type="color" data-k="paper" value="${okc(s.paper)}" aria-label="Couleur de papier personnalisée"></label>`;
 const m=modal(`<h2>Réglages</h2>
 <h3>Thème</h3><div class="group"><div class="presets">${Object.entries(PRESETS).map(([k,p])=>`<button class="pre ${s.preset===k?'on':''}" data-pre="${k}"><span class="pv" style="--x1:${p.d};--x2:${p.p};--x3:${p.a}"></span>${p.n}</button>`).join('')}</div></div>
 <h3>Couleur d’accent</h3><div class="group"><div class="swatch" id="accs">${ACCENTS.map(c=>`<button class="dot ${okc(s.a)===c&&s.a?'on':''}" data-acc="${c}" style="--c:${c}" aria-label="Accent ${c}"></button>`).join('')}<label class="dot cust" title="Autre couleur"><input type="color" data-k="a" value="${cur('a')}" aria-label="Accent personnalisé"></label><button class="chip" data-acc="">Celle du thème</button></div>
  <div class="gr"><span>Fond</span><input type="color" data-k="d" value="${cur('d')}" aria-label="Couleur du fond"></div><div class="gr"><span>Panneaux</span><input type="color" data-k="p" value="${cur('p')}" aria-label="Couleur des panneaux"></div></div>
 <p class="gnote">Le texte passe tout seul en foncé ou en clair selon la couleur sur laquelle il est posé.</p>
 <h3>Fiches</h3><div class="group">
  <div class="papers" id="papers">${papers()}</div>
  <div class="gr"><span>Motif du papier</span><div class="seg" id="pats">${PATS.map(([k,l])=>`<button data-pat="${k}" class="${(s.pat||'plain')===k?'on':''}">${l}</button>`).join('')}</div></div>
  <div class="gr"><label for="sff">Police du texte</label><select id="sff" data-s="ff">${fontOptions(s.ff)}</select></div>
  <div class="gr"><label for="sfh">Police des titres</label><select id="sfh" data-s="fh">${fontOptions(s.fh)}</select></div>
  <div class="gr"><label for="sfs">Taille du texte</label><input id="sfs" type="range" min="15" max="26" data-s="fs" value="${s.fs}"><output id="ofs">${s.fs} pt</output></div>
  <div class="tprev"><h4>La photosynthèse</h4><p>Les plantes fabriquent leur matière à partir de la <mark>lumière</mark>, de l’eau et du CO₂.</p></div></div>
 <h3>Ajouter des polices</h3><div class="group">
  <div class="gr"><input class="inp" id="gname" placeholder="Nom d’une police Google Fonts" style="text-align:left;max-width:none;flex:1" aria-label="Nom d’une police Google Fonts" autocomplete="off"><button class="btn" data-x="gadd">Ajouter</button></div>
  <div class="chips">${GSUG.map(n=>`<button class="chip" data-g="${esc(n)}">${ic('plus',14,2.2)}${esc(n)}</button>`).join('')}</div>
  <div class="gr"><span>Fichier de police (.ttf, .otf, .woff, .woff2)</span><button class="btn" data-x="fimp">${ic('font',18)}Importer…</button></div>
  <div id="flist" class="flist"></div></div>
 <p class="gnote">L’écriture manuscrite Edu Hand est incluse et marche hors connexion. Les polices Google Fonts se chargent depuis internet ; les fichiers importés restent sur cet appareil.</p>
 <h3 id="aih">Intelligence artificielle (facultatif)</h3><div class="group">
  <div class="gr"><label for="akey">Clé API Anthropic</label><input class="inp" id="akey" type="password" value="${esc(getKey())}" placeholder="sk-ant-…" autocomplete="off" spellcheck="false"></div>
  <div class="gr"><label for="amodel">Modèle</label><select id="amodel">${MODELS.map(([v,l])=>`<option value="${v}" ${s.model===v?'selected':''}>${l}</option>`).join('')}</select></div>
  <div class="gr"><span id="atest" class="mut" style="font-size:14px">${getKey()?'Clé enregistrée sur cet appareil.':'Aucune clé.'}</span><button class="btn" data-x="test">Tester</button></div></div>
 <p class="gnote">Sert à mettre en page les textes collés, lire les photos et retravailler un passage. Crée une clé sur <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a> (payant à l’usage). Elle reste uniquement dans ce navigateur, n’est jamais incluse dans les sauvegardes et ne doit jamais être mise dans le dépôt GitHub.</p>
 <h3>Carnet</h3><div class="group"><div class="gr"><label for="cname">Nom</label><input class="inp" id="cname" data-s="name" value="${esc(s.name)}" maxlength="40"></div></div>
 <h3>Sauvegarde</h3><div class="group"><div class="gr"><span>Exporter tout le carnet (.json)</span><button class="btn" data-x="exp">${ic('download',18)}Exporter</button></div><div class="gr"><span>Restaurer une sauvegarde</span><button class="btn" data-x="imp">Importer…</button></div></div>
 <p class="gnote">Tes fiches sont enregistrées dans ce navigateur, sur cet appareil. ${s.lastBackup?'Dernière sauvegarde : '+esc(new Date(s.lastBackup).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}))+'.':'Aucune sauvegarde exportée pour l’instant.'} Sur iPhone et iPad, ajoute l’appli à l’écran d’accueil pour que Safari ne l’efface pas.</p>
 <div class="actions"><button class="btn" data-x="reset">Réglages par défaut</button><span class="sp"></span><button class="btn pri" data-x="done">OK</button></div>`,'wide grouped');
 if(focus==='ai')setTimeout(()=>{$('#aih',m).scrollIntoView({block:'start'});$('#akey',m).focus()},60);
 const flist=()=>{$('#flist',m).innerHTML=[...customFams.map(f=>[f,'Fichier']),...(s.gfonts||[]).map(f=>[f,'Google Fonts'])].map(([f,t])=>`<div class="gr"><span style="font-family:${esc(fontCss(f))}">${esc(f)} <small class="mut">· ${t}</small></span><button class="btn plain" data-rm="${esc(f)}">Retirer</button></div>`).join('')};flist();
 const refreshSel=()=>{$('#sff',m).innerHTML=fontOptions(s.ff);$('#sfh',m).innerHTML=fontOptions(s.fh);flist()};
 let tS;const save=()=>{applySettings();clearTimeout(tS);tS=setTimeout(()=>{persist('settings');renderTabs();if(V.f&&ed){commit();const y=scrollY;renderMain();scrollTo(0,y)}else if(!V.f)renderMain()},400)};
 const syncPick=()=>$$('[data-k]',m).forEach(i=>{if(i.dataset.k!=='paper')i.value=cur(i.dataset.k)});
 const addG=async name=>{name=name.trim().replace(/\s+/g,' ');if(!name)return;if((s.gfonts||[]).includes(name)||SYS[name]||customFams.includes(name)||LOCAL.includes(name)){toast('Cette police est déjà disponible.');return}
  toast('Chargement de « '+name+' »…',0);const ok=await loadGoogle(name);if(!ok){gLoaded.delete(name);toast('Police introuvable sur Google Fonts (vérifie l’orthographe) ou pas de connexion.');return}
  s.gfonts=[...(s.gfonts||[]),name];save();refreshSel();toast('« '+name+' » ajoutée : choisis-la pour le texte ou les titres des fiches.',3000)};
 m.addEventListener('input',e=>{const t=e.target;
  if(t.dataset.k==='paper'){s.paper=t.value;$$('.ppr',m).forEach(b=>b.classList.remove('on'));save()}
  else if(t.dataset.k){if(t.dataset.k!=='a'&&s.preset!=='perso'){const th=theme();s.d=th.d;s.p=th.p;s.a=s.a||'';s.preset='perso';$$('.pre',m).forEach(b=>b.classList.remove('on'))}s[t.dataset.k]=t.value;if(t.dataset.k==='a')$$('#accs .dot',m).forEach(d=>d.classList.remove('on'));save()}
  else if(t.dataset.s){const k=t.dataset.s;s[k]=t.type==='range'?+t.value:t.value;if(k==='fs')$('#ofs',m).textContent=t.value+' pt';save()}
  else if(t.id==='akey'){setKey(t.value.trim());$('#atest',m).textContent=t.value.trim()?'Clé enregistrée sur cet appareil.':'Aucune clé.'}});
 m.addEventListener('change',e=>{if(e.target.dataset.s)save();if(e.target.id==='amodel'){s.model=e.target.value;save()}});
 $('#gname',m).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addG(e.target.value);e.target.value=''}});
 m.addEventListener('click',async e=>{
  const p=e.target.closest('[data-pre]');if(p){s.preset=p.dataset.pre;s.d=s.p=s.a='';$$('.pre',m).forEach(b=>b.classList.toggle('on',b===p));$$('#accs .dot',m).forEach(d=>d.classList.remove('on'));save();syncPick();return}
  const ac=e.target.closest('[data-acc]');if(ac){s.a=ac.dataset.acc;$$('#accs .dot',m).forEach(d=>d.classList.toggle('on',d===ac));save();syncPick();return}
  const pp=e.target.closest('[data-paper]');if(pp){s.paper=pp.dataset.paper;$$('.ppr',m).forEach(b=>b.classList.toggle('on',b===pp));save();return}
  const pt=e.target.closest('#pats [data-pat]');if(pt){s.pat=pt.dataset.pat;$$('#pats button',m).forEach(b=>b.classList.toggle('on',b===pt));$$('.ppr[data-paper]',m).forEach(b=>b.dataset.pat=s.pat);save();return}
  const g=e.target.closest('[data-g]');if(g){addG(g.dataset.g);return}
  const rm=e.target.closest('[data-rm]');if(rm){const f=rm.dataset.rm;if(!await ask(`Retirer « ${f} » ?`,'Les fiches qui l’utilisent reviendront à l’écriture manuscrite par défaut.','Retirer'))return;await removeFamily(f);refreshSel();return}
  const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;
  if(k==='done')m.close();
  else if(k==='reset'){for(const q of APPEAR)s[q]=DEF[q];save();m.close();openSettings()}
  else if(k==='gadd'){const i=$('#gname',m);addG(i.value);i.value=''}
  else if(k==='fimp')pickFile('.ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2',async files=>{if(await importFontFiles(files))refreshSel()},true);
  else if(k==='test'){const el=$('#atest',m);if(!getKey()){el.textContent='Saisis d’abord une clé.';return}el.textContent='Test en cours…';try{const r=await ai({prompt:'Réponds uniquement : OK',maxTokens:10});el.textContent=/ok/i.test(r.text)?'La clé fonctionne.':'Réponse inattendue, mais la clé est acceptée.'}catch(err){el.textContent=err.message}}
  else if(k==='exp')exportBackup();
  else if(k==='imp')pickFile('.json,application/json',f=>importBackup(f,m))})}
function exportBackup(){if(ed)commit();
 const data=JSON.stringify({app:'mes-fiches',v:1,date:new Date().toISOString(),settings:S.settings,subs:S.subs,fiches:S.fiches});
 const d=new Date(),name=`mes-fiches-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
 S.settings.lastBackup=Date.now();persist('settings');offerFile(new Blob([data],{type:'application/json'}),name,'Sauvegarde prête')}
async function importBackup(file,m){try{const j=JSON.parse(await file.text());if(!Array.isArray(j.subs)||!Array.isArray(j.fiches))throw 0;
 if(!await ask('Remplacer tout le carnet ?',`La sauvegarde contient ${j.subs.length} matière${j.subs.length>1?'s':''} et ${j.fiches.length} fiche${j.fiches.length>1?'s':''}. Le carnet actuel sera remplacé.`,'Remplacer'))return;
 S={settings:{...DEF,...(j.settings||{})},subs:j.subs.map(s=>({id:String(s.id),name:String(s.name||'Matière'),color:okc(s.color),order:+s.order||0,created:+s.created||Date.now()})),
  fiches:j.fiches.map(f=>({id:String(f.id),sub:String(f.sub),title:String(f.title||''),html:clean(f.html||''),created:+f.created||Date.now(),updated:+f.updated||Date.now()}))};migrate(S,j.settings);
 demo=false;enqueue(async()=>{await IDB.clear('fiches');await IDB.put('meta','main',plain(metaObj()));for(const f of S.fiches)await IDB.put('fiches',f.id,plain(f))});
 applySettings();V={sub:null,f:null,q:''};m&&m.close();render();toast('Sauvegarde restaurée')}catch(e){toast('Ce fichier n’est pas une sauvegarde valide.')}}

/* ================= carnet d'exemple ================= */
function loadDemo(){const now=Date.now(),h=36e5;
 S.subs=[{id:'m-hist',name:'Histoire',color:'#ffc9c2',order:0},{id:'m-svt',name:'Biologie',color:'#c8f0d4',order:1},{id:'m-maths',name:'Mathématiques',color:'#c7e3ff',order:2},{id:'m-ang',name:'Anglais',color:'#ffdcb8',order:3}];
 const box=(t,c,x)=>`<div class="box ${t}"><p class="box-t">${c}</p>${x}</div>`;
 const tx=(x,y,s,a='middle',w='400',f='#1d1d1f')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="-apple-system, Helvetica, sans-serif" font-size="${s}" font-weight="${w}" fill="${f}">`;
 S.fiches=[
 {id:'f-photo',sub:'m-svt',title:'La photosynthèse',created:now-50*h,updated:now-2*h,html:`${box('key',"L'essentiel",'<p>Les plantes chlorophylliennes fabriquent leur matière organique (du <strong>glucose</strong>) à partir de <strong>lumière</strong>, d’<strong>eau</strong> et de <strong>CO₂</strong>, et rejettent du <strong>dioxygène</strong>.</p>')}<nav class="toc-block" contenteditable="false"></nav>
<h2>L'équation bilan</h2><p><strong>6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</strong> (en présence de lumière)</p>
<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="20" width="160" height="50" rx="10" fill="#fff6dc" stroke="#e8c56a" stroke-width="1.5"/>${tx(90,50,16)}Lumière</text><rect x="10" y="90" width="160" height="50" rx="10" fill="#eef4ff" stroke="#9dbdf0" stroke-width="1.5"/>${tx(90,120,16)}Eau</text><rect x="10" y="160" width="160" height="50" rx="10" fill="#f2f2f7" stroke="#8e8e93" stroke-width="1.5"/>${tx(90,190,16)}CO₂</text><path d="M172 45L246 104M172 115H246M172 185L246 126" stroke="#8e8e93" stroke-width="1.5" fill="none"/><rect x="248" y="75" width="150" height="80" rx="40" fill="#e9f8ee" stroke="#8fd3a6" stroke-width="1.5"/>${tx(323,112,16,'middle','600')}Chloroplaste</text>${tx(323,132,13,'middle','400','#6e6e73')}dans la feuille</text><path d="M400 100L462 58M400 130L462 172" stroke="#8e8e93" stroke-width="1.5" fill="none"/><polygon points="464,57 452,58 457,67" fill="#8e8e93"/><polygon points="464,173 452,172 457,163" fill="#8e8e93"/><rect x="466" y="30" width="164" height="50" rx="10" fill="#f4ecfb" stroke="#c9a8ec" stroke-width="1.5"/>${tx(548,60,16)}Glucose</text><rect x="466" y="150" width="164" height="50" rx="10" fill="#eef4ff" stroke="#9dbdf0" stroke-width="1.5"/>${tx(548,180,16)}O₂ rejeté</text></svg>
${box('tip','Astuce','<p>Retiens « <strong>6 – 6 – 1 – 6</strong> » : 6 CO₂, 6 H₂O, 1 glucose, 6 O₂.</p>')}
<h2>Où a-t-elle lieu ?</h2><p>Dans les <strong>chloroplastes</strong> des cellules des feuilles, grâce à un pigment : la chlorophylle.</p>${box('def','Définition','<p><strong>Chlorophylle</strong> : pigment vert qui capte l’énergie lumineuse.</p>')}
<h3>Les deux phases</h3><table><thead><tr><th>Phase</th><th>Lieu</th><th>Ce qui se passe</th></tr></thead><tbody><tr><td>Phase photochimique</td><td>Thylakoïdes</td><td>La lumière est captée, l’eau est oxydée et l’<mark>O₂ est libéré</mark>.</td></tr><tr><td>Cycle de Calvin</td><td>Stroma</td><td>Le CO₂ est fixé puis réduit en glucose.</td></tr></tbody></table>
${box('warn','Attention','<p>Le dioxygène rejeté provient de l’<strong>eau</strong>, pas du CO₂ : piège classique.</p>')}
<h2>À retenir</h2><ul class="check"><li class="done">Écrire l’équation bilan</li><li>Légender un chloroplaste</li><li>Décrire les deux phases</li></ul>`},
 {id:'f-revo',sub:'m-hist',title:'La Révolution française (1789-1799)',created:now-80*h,updated:now-26*h,html:`${box('key',"L'essentiel",'<p>En dix ans, la France passe de la <strong>monarchie absolue</strong> à la <strong>République</strong>. Les révolutionnaires affirment la souveraineté de la nation et l’égalité des droits.</p>')}<nav class="toc-block" contenteditable="false"></nav>
<h2>Les causes</h2><ul><li>Une <strong>crise financière</strong> : le royaume est lourdement endetté.</li><li>Une société <strong>inégalitaire</strong> en trois ordres : clergé, noblesse, tiers état.</li><li>Les idées des <strong>Lumières</strong> contestent l’absolutisme.</li><li>De mauvaises récoltes en 1788 font flamber le prix du pain.</li></ul>
${box('def','Définition','<p><strong>Tiers état</strong> : ensemble de ceux qui n’appartiennent ni à la noblesse ni au clergé, soit l’immense majorité de la population.</p>')}
<h2>Chronologie</h2><table><thead><tr><th>Date</th><th>Événement</th></tr></thead><tbody><tr><td>5 mai 1789</td><td>Ouverture des États généraux</td></tr><tr><td>20 juin 1789</td><td>Serment du Jeu de paume</td></tr><tr><td>14 juillet 1789</td><td>Prise de la Bastille</td></tr><tr><td>4 août 1789</td><td>Abolition des privilèges</td></tr><tr><td>26 août 1789</td><td>Déclaration des droits de l’homme et du citoyen</td></tr><tr><td>21-22 sept. 1792</td><td>Abolition de la monarchie, proclamation de la République</td></tr><tr><td>21 janvier 1793</td><td>Exécution de Louis XVI</td></tr><tr><td>9 novembre 1799</td><td>Coup d’État de Bonaparte (18 brumaire)</td></tr></tbody></table>
<h2>À retenir</h2><ul><li>1789 met fin à la société d’ordres et aux privilèges.</li><li>La <mark>Déclaration des droits de l’homme</mark> pose les principes de liberté et d’égalité.</li><li>1799 : Bonaparte prend le pouvoir, fin de la période révolutionnaire.</li></ul>`},
 {id:'f-pyth',sub:'m-maths',title:'Le théorème de Pythagore',created:now-30*h,updated:now-5*h,html:`${box('def','Théorème','<p>Dans un <strong>triangle rectangle</strong>, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.</p>')}
<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg"><polygon points="190,190 450,190 190,40" fill="#eef4ff" stroke="#8fb3ea" stroke-width="1.5"/><rect x="190" y="172" width="18" height="18" fill="none" stroke="#8fb3ea" stroke-width="1.5"/>${tx(170,120,18,'end')}a</text>${tx(320,212,18)}b</text>${tx(335,105,18,'start','600','#3767a8')}c (hypoténuse)</text></svg>
<p><strong>c² = a² + b²</strong></p>
<h2>Calculer une longueur</h2>${box('ex','Exemple','<p>a = 3 cm et b = 4 cm, donc c² = 9 + 16 = 25 et <strong>c = 5 cm</strong>.</p>')}
${box('warn','Attention','<p>L’hypoténuse est le côté <strong>opposé à l’angle droit</strong> ; c’est toujours le plus long.</p>')}
<h2>La réciproque</h2><p>Si c² = a² + b², alors le triangle est <mark>rectangle</mark>. Elle sert à <strong>démontrer</strong> qu’un angle est droit.</p>`}]}

/* ================= événements globaux ================= */
document.addEventListener('click',async e=>{
 const so=e.target.closest('[data-open]');if(so){V.f=so.dataset.open;V.edit=false;render();return}
 const mn=e.target.closest('[data-menu]');if(mn){ficheMenu(mn,mn.dataset.menu);return}
 const sr=e.target.closest('[data-sort]');if(sr){sortMode=sr.dataset.sort;renderMain();return}
 const sb=e.target.closest('[data-sub]');if(sb&&!e.target.closest('.mod,.pop')){if(ed)commit();V.sub=sb.dataset.sub;V.f=null;V.q='';$('#q').value='';render();return}
 const a=e.target.closest('[data-act]');if(!a)return;const k=a.dataset.act;
 if(ed&&['home','back','newsub','settings'].includes(k))commit();
 if(k==='home'){V={sub:null,f:null,q:'',edit:false};$('#q').value='';render()}
 else if(k==='back'){V.f=null;V.edit=false;render()}
 else if(k==='editon')setEdit(true);
 else if(k==='editoff')setEdit(false);
 else if(k==='quiz'){const on=ed.classList.toggle('quiz');a.setAttribute('aria-pressed',on);a.style.background=on?'var(--t2)':'';$$('mark.rev',ed).forEach(x=>x.classList.remove('rev'));toast(on?'Les passages surlignés sont cachés : touche-les pour vérifier.':'Mode test terminé.',2600)}
 else if(k==='newsub')editSub(null);
 else if(k==='editsub')editSub(V.sub);
 else if(k==='newfiche')newFiche(V.sub);
 else if(k==='settings')openSettings();
 else if(k==='import'){if(!S.subs.length){toast('Crée d’abord une matière.');return}openImport('paste')}
 else if(k==='pdf')exportPdf(V.f);
 else if(k==='fmenu')ficheMenu(a,V.f);
 else if(k==='toctoggle')$('#toc').classList.toggle('open');
 else if(k==='demo'){loadDemo();demo=true;setStatus('demo');render()}
 else if(k==='wipe'){if(!await ask('Partir d’un carnet vide ?','Les fiches d’exemple seront retirées.','Vider'))return;S.subs=[];S.fiches=[];demo=false;enqueue(()=>IDB.put('meta','main',plain(metaObj())));V={sub:null,f:null,q:''};render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
window.addEventListener('pagehide',()=>{if(ed)commit()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ed)commit()});
addEventListener('scroll',()=>{const n=$('#main .nav');n&&n.classList.toggle('sc',scrollY>4)},{passive:true});

/* ================= démarrage ================= */
(async()=>{
 try{const m=await IDB.get('meta','main');const fs=await IDB.all('fiches');
  if(m&&(m.started||(m.subs||[]).length)){S={settings:{...DEF,...(m.settings||{})},subs:m.subs||[],fiches:fs||[]};if(migrate(S,m.settings))saveAll()}
  else{if(m&&m.settings&&m.settings.v>=2)S.settings={...DEF,...m.settings};loadDemo();demo=true}}
 catch(e){storageOK=false;loadDemo();demo=true;setTimeout(()=>toast('Stockage indisponible (navigation privée ?) : rien ne sera conservé.',7000),500)}
 await loadCustomFonts();applySettings();
 stState=demo?'demo':'ok';$('#q').addEventListener('input',onSearch);render();
 if(!demo&&S.fiches.length>3&&Date.now()-(S.settings.lastBackup||0)>21*864e5)setTimeout(()=>toast('Pense à exporter une sauvegarde de ton carnet.',6000,['Exporter',exportBackup]),1500);
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
})();
