import {FROGS} from './frogs.js';

const TEAM=['Nazim','Gabriel','Tieoulé','Basile','Thomas','Maia'];
const PROJECTS=[
{id:'iad',t:'AIAD'},
{id:'iot-hw',g:'IoT',t:'Construction de la solution'},
{id:'iot-bc',g:'IoT',t:'Business case'},
{id:'iot-recap',g:'IoT',t:'Fiche récap des données'},
{id:'ga-ppt',g:'Génarchie',t:'PowerPoint'},
{id:'ga-erp',g:'Génarchie',t:'Choix d’une architecture ERP'},
{id:'fddm',t:'FDDM'},
{id:'nlpf1',g:'NLPF',t:'Soutenance 1'},
{id:'nlpf2',g:'NLPF',t:'Soutenance 2'},
{id:'moae',t:'MOAE'},
{id:'mepa',t:'MEPA'},
{id:'arcl',t:'ARCL'},
{id:'arla',t:'ARLA'},
{id:'cnp',t:'CNP'},
{id:'sdin',t:'SDIN'},
{id:'pov',t:'POV'},
{id:'mi',t:'MI'},
{id:'acoo',t:'ACOO'},
{id:'accc',t:'ACCC'},
{id:'upsi',t:'UBSI'},
{id:'opco',t:'OPCO'},
{id:'pae',t:'PAE'},
{id:'pmde1',g:'PMDE',t:'Rushs de questions'},
{id:'pmde2',g:'PMDE',t:'Soutenance'}];
const PL=Object.fromEntries(PROJECTS.map(p=>[p.id,(p.g?p.g+' · ':'')+p.t]));
const MONTHS=['J','F','M','A','M','J','J','A','S','O','N','D'];
const MFULL=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const MODELS=['Claude','ChatGPT','Gemini','Copilot','Mistral (Le Chat)','DeepSeek','Grok','Perplexity','Cursor / agent de code'];
const TASKS=[['code','Code'],['redac','Rédaction'],['slides','Slides & visuels'],['archi','Archi & réflexion'],['recherche','Recherche'],['debug','Debug']];
const QUAL=['Fiable','Créatif·ve','Rigoureux·se','Leader','Drôle','Calme sous pression','Bon·ne communicant·e','Pédagogue','Rapide','Curieux·se','Esprit d’équipe','Force de proposition','Organisé·e','Orateur·rice','Cerveau','Machine à livrer','Moteur d’ambiance','Sauveur·se de dernière minute'];
const FROG=Object.fromEntries(FROGS.map(f=>[f.id,f]));
const WI=[['focus','Focus & autonomie','Dispersé·e','Focus total'],['orga','Organisation','Chaotique','Carrée'],['stress','Gestion du stress','Je craque','Zen'],['anticip','Anticipation','Dernière minute','En avance']];
const WG=[['comm','Communication','Floue','Fluide'],['tasks','Répartition des tâches','Déséquilibrée','Équitable'],['dead','Respect des deadlines','Toujours en retard','Toujours à l’heure'],['decide','Prise de décision','Lente','Rapide'],['mood','Ambiance','Tendue','Au top']];
const CHT=['Outils de tickets','Outils de documents','Organisation','Weeklies','Habitudes','Horaires de séances de travail','Séances de travail','Travail en duo','Teambuilding','Autre'];
const STEPS=['Toi','Projets','Rythme','IA','Équipe','Façon de travailler','Changements','Bonus','Ta carte'];
const LEVELS=[[0,'Newbie'],[20,'Contributeur·rice'],[45,'Pilier'],[70,'Architecte'],[95,'Légende']];
const LS='kpi-bilan-draft-v2';
const RUSH=['','serein','tendu','nuit'],RUSHE={'':'Stress ?',serein:'😌 Serein',tendu:'😬 Tendu',nuit:'🧟 Nuit blanche'};

const fresh=()=>({name:'',projects:{},curve:{m:Array(11).fill(0),c:Array(11).fill(0)},ai:{models:{},months:{},best:{},mvp:'',flop:'',bug:''},peers:[],work:{i:{},g:{},size:'',iBest:'',iFix:'',gWorks:'',gBlocks:''},changes:[],chgT:{},fun:{}});
let S=fresh();
const fix=a=>Array.isArray(a)&&a.length===11?a:Array(11).fill(0);
function merge(d){const b=fresh();return{...b,...d,ai:{...b.ai,...d.ai},work:{...b.work,...d.work},curve:{m:fix(d.curve?.m),c:fix(d.curve?.c)}}}
let step=0,ADMIN_R=null,view='form',filter='all';
const $=s=>document.querySelector(s);
const num=b=>{if(typeof b!=='number')return b;const e=h('span');RB.count(e,b);return e};
function h(tag,a,...kids){const e=document.createElement(tag);if(a)for(const k in a){const v=a[k];if(k==='class')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='value')e.value=v;else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}for(const c of kids.flat())if(c!=null&&c!==false)e.append(c&&c.nodeType?c:document.createTextNode(c));return e}
function chips(opts,get,set,multi){const box=h('div',{class:'chips'});const bs=opts.map(o=>{const v=typeof o==='string'?o:o.v,l=typeof o==='string'?o:o.l;const b=h('button',{type:'button',class:'chip',onclick(){set(v);paint();bump()}},l);b._v=v;return b});function paint(){const c=get();bs.forEach(b=>b.classList.toggle('on',multi?(c||[]).includes(b._v):c===b._v))}bs.forEach(b=>box.append(b));paint();return box}
function slider(get,set,lo,hi,labels){const inp=h('input',{type:'range',min:0,max:5,step:.5,value:get()||0});const val=h('b');
 const paint=()=>{const v=+inp.value;inp.classList.toggle('unset',!v);val.textContent=v?(labels?labels[Math.max(0,Math.ceil(v)-1)]:f1(v)):'–'};
 inp.addEventListener('input',()=>{set(+inp.value);paint();bump()});paint();
 const w=h('div',{class:'sl'},inp,h('div',{class:'sle'},h('span',null,lo||''),val,h('span',null,hi||'')));w._inp=inp;return w}
function row(l,sm,ctl){return h('div',{class:'row'},h('div',{class:'lab'},l,sm?h('small',null,sm):null),ctl)}
function txt(get,set,ph,area){const e=h(area?'textarea':'input',{type:'text',placeholder:ph||'',value:get()||''});e.addEventListener('input',()=>{set(e.value);bump(true)});return e}
function sel(opts,get,set,ph){const e=h('select',null,h('option',{value:''},ph||'–'),opts.map(o=>h('option',{value:typeof o==='string'?o:o[0]},typeof o==='string'?o:o[1])));e.value=get()||'';e.addEventListener('change',()=>{set(e.value);bump()});return e}
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const f1=n=>n?(Math.round(n*10)/10).toString().replace('.',','):'–';
const others=()=>TEAM.filter(n=>n!==S.name);

/* ---------- progress ---------- */
function stepPct(i){
 if(i===0)return S.name?1:0;
 if(i===1){const n=PROJECTS.filter(p=>{const d=S.projects[p.id];return d&&d.impact&&d.effort}).length;return Math.min(1,n/5)}
 if(i===2)return [...S.curve.m,...S.curve.c].filter(Boolean).length/22;
 if(i===3){const r=Object.values(S.ai.models).filter(Boolean).length;const b=Object.values(S.ai.best).filter(Boolean).length;return Math.min(1,(r?.5:0)+b/12+(S.ai.mvp?.2:0))}
 if(i===4){const n=S.peers.filter(p=>(p.q&&p.q.length)||p.again||p.plus||p.minus||p.frog).length;return Math.min(1,n/Math.max(1,others().length))}
 if(i===5){const n=[...Object.values(S.work.i),...Object.values(S.work.g)].filter(Boolean).length;return n/(WI.length+WG.length)}
 if(i===6)return Math.min(1,S.changes.length/3);
 if(i===7)return Object.values(S.fun).filter(Boolean).length/6;
 return 0}
function totalPct(){let t=0;for(let i=0;i<8;i++)t+=stepPct(i);return Math.round(t/8*100)}
function paintProgress(){const p=totalPct();$('#xpf').style.width=p+'%';$('#pct').textContent=p+' %';let l=LEVELS[0][1];for(const [m,n] of LEVELS)if(p>=m)l=n;$('#lvl').textContent=l;
 document.querySelectorAll('.tab .pc').forEach((e,i)=>{if(i<8)e.textContent=Math.round(stepPct(i)*100)+'%'})}
let saveT;function bump(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(LS,JSON.stringify({...S,_t:Date.now()}));$('#saved').textContent='Brouillon enregistré ✓'}catch(e){}},300);paintProgress()}

/* ---------- charts ---------- */
const NS='http://www.w3.org/2000/svg';
function sv(tag,a,txt){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e}
const CM=['Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];
const CMF=['Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const CS=[['m','Énergie & motivation','var(--acc)'],['c','Charge de travail','var(--acc2)']];
const legend=()=>h('div',{class:'lg'},CS.map(([k,n,c])=>h('span',null,h('i',{style:'background:'+c}),n)));
function curveChart(data,o={}){const W=640,H=250,pl=28,pr=16,pt=12,pb=28,n=11,bw=(W-pl-pr)/(n-1),X=i=>pl+i*bw,Y=v=>pt+(H-pt-pb)*(1-v/5);
 const s=sv('svg',{viewBox:`0 0 ${W} ${H}`,class:'lc',role:'img','aria-label':'Courbes d’énergie et de charge, de février à décembre 2026'});if(!o.readonly)s.style.touchAction='none';
 for(let i=1;i<=5;i++)s.append(sv('line',{x1:pl,x2:W-pr,y1:Y(i),y2:Y(i),stroke:'var(--line)'}),sv('text',{x:4,y:Y(i)+4},i));
 CM.forEach((l,i)=>s.append(sv('text',{x:X(i),y:H-8,'text-anchor':'middle'},l)));
 const cur=sv('rect',{y:pt,width:bw,height:H-pt-pb,rx:6,style:'fill:var(--acc);opacity:.12',visibility:'hidden'});s.append(cur);
 const g={};CS.forEach(([k,,col])=>{const path=sv('path',{fill:'none',style:'stroke:'+col,'stroke-width':3,'stroke-linejoin':'round','stroke-linecap':'round'});const dots=CM.map(()=>sv('circle',{r:5.5,style:'fill:'+col,visibility:'hidden'}));s.append(path,...dots);g[k]={path,dots}});
 const hint=sv('text',{x:W/2,y:H/2,'text-anchor':'middle',style:'font-size:17px;fill:var(--mut)',visibility:'hidden'},'Dessine ta courbe ici, de gauche à droite');s.append(hint);
 const api={el:s,active:'m',cursor:-1};
 api.update=()=>{CS.forEach(([k])=>{const pts=[];data[k].forEach((x,i)=>{const d=g[k].dots[i];if(x>0){d.setAttribute('cx',X(i));d.setAttribute('cy',Y(x));d.setAttribute('visibility','visible');pts.push([X(i),Y(x)])}else d.setAttribute('visibility','hidden')});
  g[k].path.setAttribute('d',pts.length>1?'M'+pts.map(p=>p.join(',')).join('L'):'');const on=o.readonly||k===api.active;g[k].path.style.opacity=on?1:.3;g[k].dots.forEach(d=>d.style.opacity=on?1:.3)});
  cur.setAttribute('visibility','hidden');hint.setAttribute('visibility',!o.readonly&&!data[api.active].some(Boolean)?'visible':'hidden')};
 if(!o.readonly){let dr=false,last=null;const pos=e=>{const r=s.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
  const draw=e=>{const[x,y]=pos(e);const i=Math.max(0,Math.min(n-1,Math.round((x-pl)/bw)));const v=Math.max(.5,Math.round(Math.min(5,(1-(y-pt)/(H-pt-pb))*5)*2)/2);const d=data[api.active];
   if(last&&last[0]!==i){const a=last[0],va=last[1],st=i>a?1:-1;for(let q=a;q!==i+st;q+=st)d[q]=Math.max(.5,Math.round((va+(v-va)*((q-a)/(i-a)))*2)/2)}else d[i]=v;
   last=[i,v];api.cursor=i;api.update();o.onEdit&&o.onEdit()};
  s.addEventListener('pointerdown',e=>{dr=true;last=null;try{s.setPointerCapture(e.pointerId)}catch(_){}draw(e)});
  s.addEventListener('pointermove',e=>{if(dr)draw(e)});['pointerup','pointercancel'].forEach(t=>s.addEventListener(t,()=>{dr=false;last=null}))}
 api.update();return api}

/* ---------- steps ---------- */
function sToi(){return h('div',null,h('h1',null,'Le bilan 2026'),h('p',{class:'sub'},'Environ 5 minutes, surtout des curseurs. Ton brouillon est enregistré dans ce navigateur ; tu enverras tout à la fin.'),
 h('div',{class:'card'},h('div',{class:'lab'},'Qui es-tu ?'),h('div',{style:'height:8px'}),chips(TEAM,()=>S.name,v=>{S.name=v;paintTabs()}),
 h('p',{class:'note',style:'margin-top:14px'},'🔒 Tes réponses (dont les retours sur tes coéquipiers) ne sont lisibles que par l’organisateur. Reste factuel·le et bienveillant·e : le but est d’apprendre, pas de juger.')))}

function projRow(p){const d=S.projects[p.id]||(S.projects[p.id]={});const card=h('div',{class:'card prow'});const dot=h('span',{class:'dot'});
 const po=h('span',{class:'rb'});
 const st=h('button',{type:'button',class:'chip sm',onclick(){d.rush=RUSH[(RUSH.indexOf(d.rush||'')+1)%4];paint();bump()}});
 const pg=h('div',{class:'pg'},
  h('div',null,h('div',{class:'lab'},'Impact'),slider(()=>d.impact,v=>{d.impact=v;paint()},'Figurant','Moteur')),
  h('div',null,h('div',{class:'lab'},'Charge'),slider(()=>d.effort,v=>{d.effort=v;paint()},'Légère','Énorme')),
  h('div',null,h('div',{class:'lab'},'Fun'),slider(()=>d.fun,v=>{d.fun=v;paint()},'Corvée','Kiffé')));
 const note=txt(()=>d.note,v=>d.note=v,'Note (optionnel)',true);note.style.minHeight='44px';note.style.marginTop='8px';
 function paint(){dot.className='dot'+((d.impact&&d.effort)?' ok':'');RB.squish(po,{checked:!!d.po,label:'PO',onChange(v){d.po=v;paint();bump()}});st.textContent=RUSHE[d.rush||''];st.classList.toggle('on',!!d.rush);paintProgress()}
 card.append(h('div',{class:'pt'},dot,h('b',null,PL[p.id]),po,st),pg,note);paint();return card}
function sProjets(){const w=h('div',null,h('h1',null,'Tes projets'),h('p',{class:'sub'},'Trois curseurs par projet. Laisse vide un projet où tu n’étais pas : il compte comme non participant. « PO » si tu l’étais ; touche le stress pour le changer (😌 → 😬 → 🧟). La note est optionnelle.'),
 chips([{v:'all',l:'Tous'},{v:'todo',l:'Non remplis'},{v:'done',l:'Remplis'}],()=>filter,v=>{filter=v;rerender()}));
 let last='__';for(const p of PROJECTS){const d=S.projects[p.id]||{};const ok=d.impact&&d.effort;if(filter==='todo'&&ok)continue;if(filter==='done'&&!ok)continue;if(p.g&&p.g!==last)w.append(h('div',{class:'grp'},p.g));last=p.g||'';w.append(projRow(p))}return w}

function sRythme(){const w=h('div',null,h('h1',null,'Ton rythme'),h('p',{class:'sub'},'Dessine ta courbe de février à décembre 2026 : appuie sur le graphique et trace-la avec ton doigt ou ta souris, de gauche à droite. Haut = fort, bas = faible. Une courbe pour ton énergie/motivation, une pour ta charge de travail.'));
 let active='m';const ch=curveChart(S.curve,{onEdit(){bump()}});
 const tabs=chips(CS.map(([k,n])=>({v:k,l:n})),()=>active,v=>{active=v;ch.active=v;ch.update()});
 w.append(h('div',{class:'card'},tabs,h('div',{style:'height:8px'}),ch.el,legend(),h('p',{class:'note'},'Retrace par-dessus pour corriger. La courbe active est celle du bouton sélectionné ci-dessus.'),
  h('div',{style:'display:flex;gap:8px;flex-wrap:wrap'},h('button',{class:'btn',type:'button',onclick(){bump();submit(true)}},'Enregistrer ma courbe'),h('button',{class:'btn ghost',type:'button',onclick(){S.curve[active].fill(0);ch.update();bump()}},'Effacer cette courbe'))));
 ch.update();return w}

function monthPills(arr){const box=h('div',{class:'mps'},h('small',null,'Utilisée en :'));MONTHS.forEach((m,i)=>{const b=h('button',{type:'button',class:'mp'+(arr[i]?' on':''),title:MFULL[i],onclick(){arr[i]=!arr[i];b.classList.toggle('on',arr[i]);bump()}},m);box.append(b)});return box}
function aiRow(name,key,getR,setR){const arr=S.ai.months[key]||(S.ai.months[key]=Array(12).fill(false));return h('div',{style:'padding:8px 0;border-top:1px solid var(--line)'},h('div',{class:'lab'},name),slider(getR,setR,'Décevante','Indispensable',['Décevante','Moyenne','Correcte','Très bonne','Indispensable']),monthPills(arr))}
function sIA(){const w=h('div',null,h('h1',null,'Les IA de l’année'),h('p',{class:'sub'},'Règle le curseur et touche les mois où tu l’as utilisée. Laisse vide celles que tu n’as pas utilisées.'));
 const c=h('div',{class:'card'});MODELS.forEach(m=>c.append(aiRow(m,m,()=>S.ai.models[m],v=>S.ai.models[m]=v)));
 c.append(h('div',{style:'padding:8px 0;border-top:1px solid var(--line)'},txt(()=>S.ai.other,v=>S.ai.other=v,'Autre modèle (optionnel)')),aiRow('Note de cet autre modèle','__other',()=>S.ai.otherR,v=>S.ai.otherR=v));w.append(c);
 const used=()=>[...MODELS,...(S.ai.other?[S.ai.other]:[])];
 const b=h('div',{class:'card'},h('div',{class:'grp',style:'margin-top:0'},'Le meilleur par usage'));TASKS.forEach(([k,l])=>b.append(row(l,'',sel(used(),()=>S.ai.best[k],v=>S.ai.best[k]=v,'–'))));
 b.append(row('🏆 MVP de l’année','',sel(used(),()=>S.ai.mvp,v=>S.ai.mvp=v)),row('📉 Plus grosse déception','',sel(used(),()=>S.ai.flop,v=>S.ai.flop=v)),row('Anecdote','Le plantage ou la perle de l’année',txt(()=>S.ai.bug,v=>S.ai.bug=v,'',true)));w.append(b);return w}

function frogPick(p){const w=h('div',{class:'frogs'});const paint=()=>w.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.id===p.frog));
 FROGS.forEach(f=>w.append(h('button',{type:'button',class:'frog','data-id':f.id,onclick(){p.frog=p.frog===f.id?'':f.id;paint();bump()}},h('img',{src:f.src,alt:f.label,loading:'lazy'}))));paint();return w}
function peerOf(n){let p=S.peers.find(x=>x.name===n);if(!p){p={name:n};S.peers.push(p)}return p}
function sEquipe(){const w=h('div',null,h('h1',null,'Tes coéquipiers'),h('p',{class:'sub'},'Retours lisibles uniquement par l’organisateur. Les textes sont optionnels.'));
 if(!S.name){w.append(h('div',{class:'card'},'Choisis d’abord qui tu es dans l’onglet « Toi ».'));return w}
 others().forEach(n=>{const p=peerOf(n);w.append(h('div',{class:'card'},h('b',null,n),
  row('3 qualités','Jusqu’à 3 : une 4e remplace la plus ancienne',chips(QUAL,()=>p.q,v=>{p.q=p.q||[];const i=p.q.indexOf(v);if(i<0){p.q.push(v);if(p.q.length>3)p.q.shift()}else p.q.splice(i,1)},true)),
  row('Si '+n+' était une grenouille, il / elle serait :','Clique sur une photo',frogPick(p)),
  row('Retravailler avec ?','',slider(()=>p.again,v=>p.again=v,'Plutôt non','Dès demain')),
  row('➕ Ce qui marchait','',txt(()=>p.plus,v=>p.plus=v,'Factuel, constructif',true)),
  row('➖ Ce qui a coincé','',txt(()=>p.minus,v=>p.minus=v,'Un comportement, pas une personne',true))))});return w}

function sWork(){const w=h('div',null,h('h1',null,'Façon de travailler'),h('p',{class:'sub'},'Place le curseur où ça se situe.'));
 const a=h('div',{class:'card'},h('div',{class:'grp',style:'margin-top:0'},'Moi, en individuel'));WI.forEach(([k,l,lo,hi])=>a.append(row(l,'',slider(()=>S.work.i[k],v=>S.work.i[k]=v,lo,hi))));
 a.append(row('Ma meilleure habitude','',txt(()=>S.work.iBest,v=>S.work.iBest=v,'',true)),row('Ce que je dois changer','',txt(()=>S.work.iFix,v=>S.work.iFix=v,'',true)));
 const g=h('div',{class:'card'},h('div',{class:'grp',style:'margin-top:0'},'Nous, en groupe'));WG.forEach(([k,l,lo,hi])=>g.append(row(l,'',slider(()=>S.work.g[k],v=>S.work.g[k]=v,lo,hi))));
 g.append(row('Taille idéale','',chips([{v:'solo',l:'Solo'},{v:'duo',l:'Binôme'},{v:'3-4',l:'3–4'},{v:'5+',l:'5 et +'}],()=>S.work.size,v=>S.work.size=v)),row('Ce qui marche','',txt(()=>S.work.gWorks,v=>S.work.gWorks=v,'',true)),row('Ce qui bloque','',txt(()=>S.work.gBlocks,v=>S.work.gBlocks=v,'',true)));w.append(a,g);return w}

let LASTCAT=CHT[0];
function sChange(){const w=h('div',null,h('h1',null,'Les changements'),h('p',{class:'sub'},'Choisis un type, dis si le changement était bon ou mauvais, écris le détail, puis ajoute-le. Tu peux en ajouter autant que tu veux, dans tous les types.'));
 let cat=LASTCAT,kind='';const cs=h('select',null,CHT.map(c=>h('option',{value:c},c)));cs.value=cat;cs.addEventListener('change',()=>{cat=cs.value;LASTCAT=cat});
 const bg=h('button',{type:'button',class:'good'},'👍 Bon changement'),bb=h('button',{type:'button',class:'bad'},'👎 Mauvais changement');
 const paint=()=>{bg.classList.toggle('on',kind==='good');bb.classList.toggle('on',kind==='bad')};
 bg.onclick=()=>{kind=kind==='good'?'':'good';paint()};bb.onclick=()=>{kind=kind==='bad'?'':'bad';paint()};
 const t=h('textarea',{placeholder:'Le détail, ex : j’ai apprécié de limiter les horaires de travail après 14h'});const err=h('p',{class:'err',style:'margin:6px 0 0'},'');
 const add=()=>{const x=t.value.trim();if(!kind){err.textContent='Choisis bon ou mauvais changement.';return}if(!x){err.textContent='Écris un petit détail.';return}
  S.changes.push({type:kind,text:x,cat});bump();rerender()};
 w.append(h('div',{class:'card'},h('div',{class:'chgh'},h('div',{style:'min-width:200px;flex:1'},cs),h('div',{class:'seg'},bg,bb)),t,err,h('div',{style:'margin-top:10px'},h('button',{class:'btn',type:'button',onclick:add},'+ Ajouter ce changement'))));
 CHT.forEach(c=>{const l=S.changes.map((x,i)=>[x,i]).filter(([x])=>(x.cat||'Autre')===c);if(!l.length)return;
  w.append(h('div',{class:'grp'},c),...l.map(([x,i])=>h('div',{class:'card chgi '+(x.type==='good'?'g':'b')},h('div',null,(x.type==='good'?'👍 ':'👎 ')+x.text),h('button',{class:'x',type:'button','aria-label':'Supprimer',onclick(){S.changes.splice(i,1);bump();rerender()}},'✕'))))});return w}

function sBonus(){const po=PROJECTS.map(p=>[p.id,PL[p.id]]);const w=h('div',null,h('h1',null,'Bonus'),h('p',{class:'sub'},'Pour finir en beauté.'));const F=S.fun;
 w.append(h('div',{class:'card'},row('L’année en un mot','',txt(()=>F.word,v=>F.word=v,'Un seul mot')),row('Note globale','',slider(()=>F.score,v=>F.score=v,'Dure','Top')),
 row('🔁 Projet à rejouer','',sel(po,()=>F.replay,v=>F.replay=v)),row('🗑️ Projet à oublier','',sel(po,()=>F.forget,v=>F.forget=v)),row('🎤 Meilleure soutenance','',sel(po,()=>F.pres,v=>F.pres=v)),
 row('⭐ MVP de l’année','Celui ou celle qui a le plus porté l’équipe, tous projets confondus',sel(others(),()=>F.mvp,v=>F.mvp=v)),
 row('🌱 Révélation','Celui ou celle qui t’a le plus surpris·e en bien : progrès, initiative, niveau inattendu',sel(others(),()=>F.rev,v=>F.rev=v)),
 row('Un dernier mot','',txt(()=>F.last,v=>F.last=v,'',true))));return w}

/* ---------- personal wrapped ---------- */
function mine(){return PROJECTS.map(p=>({p,d:S.projects[p.id]})).filter(r=>r.d&&!r.d.skip&&r.d.impact&&r.d.effort)}
function sCarte(){const r=mine();const w=h('div',null);
 const im=avg(r.map(x=>x.d.impact)),ef=avg(r.map(x=>x.d.effort)),nights=r.filter(x=>x.d.rush==='nuit').length,pos=r.filter(x=>x.d.po).length;
 const roi=[...r].sort((a,b)=>b.d.impact/b.d.effort-a.d.impact/a.d.effort)[0],fun=[...r].filter(x=>x.d.fun).sort((a,b)=>b.d.fun-a.d.fun)[0];
 const e=S.curve.m,has=e.some(Boolean),pk=e.indexOf(Math.max(...e)),lo=has?e.indexOf(Math.min(...e.map(v=>v||9))):-1;
 const aiM=MONTHS.map((_,i)=>Object.values(S.ai.months).filter(a=>a[i]).length),aiPk=aiM.some(Boolean)?aiM.indexOf(Math.max(...aiM)):-1;
 const arch=!r.length?'À révéler':im>=3.5&&ef<=3?'Le Sniper : fort impact, effort malin':im>=3.5?'Le Pilier : gros impact, gros engagement':ef>=3.5?'La Fourmi : beaucoup donné, pas toujours vu':'Le Caméléon : tu t’adaptes';
 const k=(b,s)=>h('div',{class:'k'},h('b',null,num(b)),h('span',null,s));
 w.append(h('div',{class:'wrapped'},h('div',{class:'note',style:'color:#fff;opacity:.8'},'Ta carte d’année'),h('h2',null,(S.name||'Toi')+', tu es…'),h('div',{class:'arch'},arch),
 h('div',{class:'kg'},k(r.length,'projets notés'),k(pos,'fois PO'),k(f1(im)+' / 5','impact moyen'),k(f1(ef)+' / 5','charge moyenne'),k(nights,'nuits blanches'),k(roi?PL[roi.p.id]:'–','meilleur rapport impact/effort'),k(fun?PL[fun.p.id]:'–','projet le plus fun'),k(has?CMF[pk]:'–','mois de feu'),k(lo>=0?CMF[lo]:'–','mois creux'),k(aiPk>=0?MFULL[aiPk]:'–','mois le plus IA'),k(S.ai.mvp||'–','ton MVP IA'))));
 if(has||S.curve.c.some(Boolean)){const c=curveChart(S.curve,{readonly:true});w.append(h('div',{class:'card'},h('b',null,'Ma courbe'),c.el,legend()))}
 w.append(h('div',{class:'card'},h('b',null,'Prêt·e à envoyer ?'),h('p',{class:'note'},'Tu pourras revenir modifier tes réponses ou ta courbe : un nouvel envoi remplace le précédent.'),h('div',{style:'display:flex;gap:8px;flex-wrap:wrap'},h('button',{class:'btn',id:'send',type:'button',onclick(){submit()}},'Envoyer mes réponses')),h('p',{id:'msg',class:'note'},'')));return w}
function msg(t,bad){const m=$('#msg');if(m){m.textContent=t;m.className=bad?'err':'note'}}
const REPO='maiabuc/bilan-2026';
const PUBKEY='MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAw3YvKLvXnvWBMvBTR1MkBToW6dv_yrG3_Xrrh_nfF0573BHKoT5TFn92UWXi3pmADianN4DgQIS4-DpmJdhF7l3dZBwL_In1WZhAMdXQ-zq_lSLiGHvJYp989MjUBfNFYb7gLD-HJeB2RltEMsXoOj48SZ9FHJuju1lakGbaxvIsXc8oQuE1O1x1Ksc-poYMBfjj5qqORvgT2XxlHERw515Rxp6L6vz6R26pwxJaqPDh9FEeyxvXoK6g_MmOCmNP75fuOeZTcz6IIeCHx36cDJ5gk0-oC6lcC5deO45E83R4OWKe43FjK81PpOsgUtjtMu6GaMmqq5sSvlTHV1ESYQIDAQAB';
const b64e=u=>{let t='';u.forEach(c=>t+=String.fromCharCode(c));return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64d=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const r=atob(t),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u};
const pipe=async(data,st)=>new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(st)).arrayBuffer());
async function seal(obj){const gz=await pipe(new TextEncoder().encode(JSON.stringify(obj)),new CompressionStream('gzip'));
 const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt']);const iv=crypto.getRandomValues(new Uint8Array(12));
 const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,gz));
 const pub=await crypto.subtle.importKey('spki',b64d(PUBKEY),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
 const wk=new Uint8Array(await crypto.subtle.encrypt({name:'RSA-OAEP'},pub,await crypto.subtle.exportKey('raw',key)));
 return 'BILAN1.'+b64e(wk)+'.'+b64e(iv)+'.'+b64e(ct)}
async function unseal(tok,priv){const[,k,iv,ct]=tok.split('.');const raw=await crypto.subtle.decrypt({name:'RSA-OAEP'},priv,b64d(k));const aes=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
 const gz=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(iv)},aes,b64d(ct)));return JSON.parse(new TextDecoder().decode(await pipe(gz,new DecompressionStream('gzip'))))}
async function submit(quiet){if(quiet)return;if(!S.name){msg('Choisis d’abord qui tu es (onglet « Toi »).',1);return}
 try{msg('Chiffrement…');const d=JSON.parse(JSON.stringify(S));d.updatedAt=Date.now();d.v=3;const tok=await seal(d);
  const url='https://github.com/'+REPO+'/issues/new?title='+encodeURIComponent('Bilan 2026 · '+S.name)+(tok.length<6000?'&body='+encodeURIComponent(tok):'');
  let copied=false;try{await navigator.clipboard.writeText(tok);copied=true}catch(e){}
  const m=$('#msg');m.className='note';
  m.replaceChildren('Réponses chiffrées. Dernière étape : valide l’envoi sur GitHub (compte GitHub requis).',h('div',{style:'margin:10px 0'},h('a',{href:url,target:'_blank',rel:'noopener',class:'btn',style:'display:inline-block;text-decoration:none'},'Ouvrir GitHub')),
   h('div',null,tok.length<6000?'Sur la page GitHub, clique sur « Submit new issue ».':'Sur la page GitHub, colle le texte ci-dessous dans la description'+(copied?' (déjà copié)':'')+', puis clique sur « Submit new issue ».'),h('textarea',{readonly:true,value:tok,style:'margin-top:8px;font-size:11px'}))}
 catch(e){msg('Échec du chiffrement : essaie un navigateur récent (Chrome, Firefox, Safari).',1)}}

/* ---------- dashboard ---------- */
const bar=(l,v,max,suf)=>h('div',{class:'bl'},h('span',null,l),h('div',{class:'bt'},h('i',{style:'width:'+Math.min(100,(v/max)*100)+'%'})),h('span',null,suf??f1(v)));
function heat(label,arr,max=5,fmt,labs=MONTHS){const gt='grid-template-columns:repeat('+labs.length+',1fr)';return h('div',{style:'margin:8px 0'},h('div',{class:'lab'},label),h('div',{class:'months',style:gt},arr.map((v,i)=>h('div',{class:'mc','data-l':Math.round(v/max*5),title:labs[i]+' : '+(fmt?fmt(v):f1(v)),style:'display:flex;align-items:center;justify-content:center;font-size:12px'},v?(fmt?fmt(v):f1(v)):''))),h('div',{class:'ml',style:gt},labs.map(m=>h('span',null,m))))}
async function dashboard(){const w=$('#view');w.replaceChildren(h('h1',null,'Résultats de l’équipe'),h('p',{class:'sub'},'Chargement…'));
 let R=ADMIN_R||[],G={};try{G=JSON.parse(localStorage.getItem('kpi-grades')||'{}')}catch(e){}
 w.replaceChildren(h('h1',null,'Résultats de l’équipe'),h('p',{class:'sub'},R.length+' réponse(s). Moyennes sur 5 sauf mention contraire.'));
 const P=PROJECTS.map(p=>{const a=R.map(r=>({r,d:r.projects?.[p.id]})).filter(x=>x.d&&!x.d.skip&&x.d.impact&&x.d.effort);const g=k=>avg(a.map(x=>x.d[k]).filter(Boolean));
  return{p,n:a.length,im:g('impact'),ef:g('effort'),fun:g('fun'),nuit:a.filter(x=>x.d.rush==='nuit').length,po:a.filter(x=>x.d.po).map(x=>x.r.name),roi:g('effort')?g('impact')/g('effort'):0}});
 const act=P.filter(x=>x.n);const top=(k,desc=true)=>[...act].filter(x=>x[k]).sort((a,b)=>desc?b[k]-a[k]:a[k]-b[k])[0];
 const kp=(b,s)=>h('div',{class:'card'},h('b',null,num(b)),h('span',null,s));
 w.append(h('div',{class:'kpi'},kp(R.length,'réponses'),kp(f1(avg(R.map(r=>+r.fun?.score).filter(Boolean)))+' / 5','note de l’année'),kp(act.reduce((a,x)=>a+x.nuit,0),'nuits blanches cumulées'),
  kp(top('fun')?PL[top('fun').p.id]:'–','projet le plus fun'),kp(top('ef')?PL[top('ef').p.id]:'–','projet le plus lourd'),kp(top('roi')?PL[top('roi').p.id]:'–','meilleur ROI impact/effort'),kp(top('fun',false)?PL[top('fun',false).p.id]:'–','projet le plus pénible')));
 let sk='n',dir=-1;const tb=h('div',{class:'tw'});const cols=[['t','Projet'],['n','Rép.'],['im','Impact'],['ef','Charge'],['fun','Fun'],['roi','ROI'],['nuit','🧟'],['po','PO'],['gr','Note /20']];
 function draw(){const key=(x,k)=>k==='t'?PL[x.p.id]:k==='gr'?+G[x.p.id]||0:k==='po'?x.po.length:x[k];const rows=[...P].sort((a,b)=>{const x=key(a,sk),y=key(b,sk);return(x>y?1:x<y?-1:0)*dir});
  tb.replaceChildren(h('table',null,h('tr',null,cols.map(([k,l])=>h('th',{onclick(){dir=sk===k?-dir:-1;sk=k;draw()}},l))),rows.map(x=>h('tr',null,h('td',null,PL[x.p.id]),h('td',null,x.n),h('td',null,f1(x.im)),h('td',null,f1(x.ef)),h('td',null,f1(x.fun)),h('td',null,f1(x.roi)),h('td',null,x.nuit||''),h('td',null,[...new Set(x.po)].join(', ')),
   h('td',null,h('input',{class:'gr',type:'number',min:0,max:20,step:.5,value:G[x.p.id]??'',onchange(e){const v=e.target.value;if(v==='')delete G[x.p.id];else G[x.p.id]=+v;try{localStorage.setItem('kpi-grades',JSON.stringify(G))}catch(e){}corr()}}))))))}
 const cr=h('p',{class:'note'},'');function corr(){const pts=P.filter(x=>x.n&&G[x.p.id]!=null).map(x=>[x.ef,x.im,+G[x.p.id]]);if(pts.length<4){cr.textContent='Renseigne au moins 4 notes obtenues pour voir le lien charge / impact / résultat.';return}
  const pe=(a,b)=>{const ma=avg(a),mb=avg(b);let n=0,da=0,db=0;a.forEach((v,i)=>{n+=(v-ma)*(b[i]-mb);da+=(v-ma)**2;db+=(b[i]-mb)**2});return da&&db?n/Math.sqrt(da*db):0};
  const ce=pe(pts.map(p=>p[0]),pts.map(p=>p[2])),ci=pe(pts.map(p=>p[1]),pts.map(p=>p[2]));cr.textContent='Corrélation avec la note obtenue : charge : '+f1(ce)+' · impact : '+f1(ci)+' (−1 à 1, indicatif sur '+pts.length+' projets).'}
 draw();corr();w.append(h('div',{class:'card'},h('b',null,'Performance par projet'),h('p',{class:'note'},'Clique sur un titre pour trier. ROI = impact moyen ÷ charge moyenne. Saisis la note obtenue par projet (enregistrée pour l’équipe).'),tb,cr));
 // project notes
 const nc=h('div',{class:'card'},h('b',null,'Notes par projet'));let nn=0;PROJECTS.forEach(p=>{const ns=R.map(r=>({n:r.name,t:r.projects?.[p.id]?.note})).filter(x=>x.t);if(ns.length){nn++;nc.append(h('div',{class:'grp'},PL[p.id]),ns.map(x=>h('div',{class:'good-t'},x.n+' : '+x.t)))}});if(nn)w.append(nc);
 // rhythm
 const cv=k=>CM.map((_,i)=>avg(R.map(r=>(r.curve?.[k]||[])[i]).filter(Boolean)));const cm=cv('m'),cc=cv('c');
 const hi=cm.some(Boolean)?cm.indexOf(Math.max(...cm)):-1,lo=cm.some(Boolean)?cm.indexOf(Math.min(...cm.map(v=>v||9))):-1;
 const rc=h('div',{class:'card'},h('b',null,'Périodes fortes et creux (moyenne de l’équipe)'),h('p',{class:'note'},hi>=0?'Pic : '+CMF[hi]+' · creux : '+CMF[lo]+'.':'Pas encore de courbes.'));
 if(hi>=0){const c=curveChart({m:cm,c:cc},{readonly:true});rc.append(c.el,legend(),heat('Énergie & motivation',cm,5,null,CM),heat('Charge',cc,5,null,CM))}w.append(rc);
 // ai
 const M=[...MODELS,...new Set(R.map(r=>r.ai?.other).filter(Boolean))].map(m=>{const v=R.map(r=>m===r.ai?.other?r.ai.otherR:r.ai?.models?.[m]).filter(Boolean);return{m,n:v.length,a:avg(v)}}).filter(x=>x.n).sort((a,b)=>b.a-a.a);
 const tally=a=>{const o={};a.filter(Boolean).forEach(x=>o[x]=(o[x]||0)+1);return Object.entries(o).sort((a,b)=>b[1]-a[1])};
 const ac=h('div',{class:'card'},h('b',null,'Modèles d’IA'),M.map(x=>bar(x.m+' ('+x.n+')',x.a,5)));
 const usage=m=>MONTHS.map((_,i)=>R.filter(r=>(r.ai?.months?.[m]||[])[i]).length);const tot=MONTHS.map((_,i)=>R.reduce((a,r)=>a+Object.values(r.ai?.months||{}).filter(x=>x[i]).length,0));
 ac.append(h('div',{class:'grp'},'Quand l’IA est utilisée'),heat('Tous modèles (utilisations déclarées)',tot,Math.max(1,...tot),v=>String(v)));
 M.filter(x=>MODELS.includes(x.m)).slice(0,5).forEach(x=>{const u=usage(x.m);ac.append(heat(x.m,u,Math.max(1,R.length),v=>String(v)))});
 ac.append(h('div',{class:'grp'},'Meilleur par usage (votes)'));
 TASKS.forEach(([k,l])=>{const t=tally(R.map(r=>r.ai?.best?.[k]));ac.append(h('div',null,h('b',null,l+' : '),t.length?t.map(([n,c])=>h('span',{class:'tag'},n+' ×'+c)):'–'))});
 ac.append(h('div',null,h('b',null,'🏆 MVP : '),tally(R.map(r=>r.ai?.mvp)).map(([n,c])=>h('span',{class:'tag'},n+' ×'+c))),h('div',null,h('b',null,'📉 Déception : '),tally(R.map(r=>r.ai?.flop)).map(([n,c])=>h('span',{class:'tag'},n+' ×'+c))));
 const an=R.map(r=>r.ai?.bug).filter(Boolean);if(an.length)ac.append(h('div',{class:'grp'},'Anecdotes'),an.map(a=>h('div',{class:'note'},'• '+a)));w.append(ac);
 // work
 const wc=h('div',{class:'card'},h('b',null,'Façon de travailler'),h('div',{class:'grp'},'Individuel'));WI.forEach(([k,l])=>wc.append(bar(l,avg(R.map(r=>r.work?.i?.[k]).filter(Boolean)),5)));wc.append(h('div',{class:'grp'},'Groupe'));WG.forEach(([k,l])=>wc.append(bar(l,avg(R.map(r=>r.work?.g?.[k]).filter(Boolean)),5)));
 wc.append(h('div',{class:'grp'},'Taille de groupe idéale'),tally(R.map(r=>r.work?.size)).map(([n,c])=>h('span',{class:'tag'},n+' ×'+c)));
 [['gWorks','Ce qui marche en groupe','good-t'],['gBlocks','Ce qui bloque','bad-t'],['iBest','Meilleures habitudes','good-t'],['iFix','À changer','bad-t']].forEach(([k,l,c])=>{const a=R.map(r=>r.work?.[k]).filter(Boolean);if(a.length)wc.append(h('div',{class:'grp'},l),a.map(t=>h('div',{class:c},t)))});w.append(wc);
 const chc=h('div',{class:'card'},h('b',null,'Changements de l’année'));
 const allc=R.flatMap(r=>[...(r.changes||[]).map(x=>({...x,cat:x.cat||'Autre'})),...Object.entries(r.chgT||{}).filter(([,x])=>x&&x.v).map(([k,x])=>({type:x.v,text:x.text||'',cat:k}))]);
 CHT.forEach(k=>{const l=allc.filter(x=>x.cat===k);if(!l.length)return;const g=l.filter(x=>x.type==='good').length;
  chc.append(h('div',{class:'grp'},k+' · 👍 '+g+' · 👎 '+(l.length-g)),...l.filter(x=>x.text).map(x=>h('div',{class:x.type==='good'?'good-t':'bad-t'},(x.type==='good'?'👍 ':'👎 ')+x.text)))});
 w.append(chc);
 const pm={};R.forEach(r=>(r.peers||[]).forEach(p=>{const k=p.name.trim().toLowerCase();(pm[k]=pm[k]||{name:p.name,fr:[],b:[],f:[],a:[],plus:[],minus:[]});(p.q||[]).concat(p.badge?[p.badge]:[]).forEach(x=>pm[k].b.push(x));if(p.frog)pm[k].fr.push(p.frog);[['Git',p.fun],['Prof',p.prof],['Perso',p.funCustom]].forEach(([l,v])=>{if(v)pm[k].f.push(l+' : '+v)});if(p.again)pm[k].a.push(p.again);if(p.plus)pm[k].plus.push(p.plus);if(p.minus)pm[k].minus.push(p.minus)}));
 const pc=h('div',{class:'card'},h('b',null,'Apprentissages par membre'),h('p',{class:'note'},'Visible par toi uniquement.'));
 Object.values(pm).sort((a,b)=>b.a.length-a.a.length).forEach(p=>pc.append(h('div',{style:'margin:12px 0'},h('b',null,p.name),h('span',{class:'note'},' · envie de retravailler : '+f1(avg(p.a))+'/5 ('+p.a.length+')'),h('div',null,tally(p.b).map(([n,c])=>h('span',{class:'tag'},n+' ×'+c))),h('div',null,p.f.map(t=>h('span',{class:'tag'},'🎭 '+t))),h('div',{class:'frogrow'},p.fr.filter(id=>FROG[id]).map(id=>h('img',{src:FROG[id].src,alt:'grenouille'}))),p.plus.map(t=>h('div',{class:'good-t'},t)),p.minus.map(t=>h('div',{class:'bad-t'},t)))));w.append(pc);
 const F=R.map(r=>r.fun||{});w.append(h('div',{class:'card'},h('b',null,'Palmarès'),
  h('div',null,h('b',null,'⭐ MVP : '),tally(F.map(f=>f.mvp)).map(([n,c])=>h('span',{class:'tag'},n+' ×'+c))),h('div',null,h('b',null,'🌱 Révélation : '),tally(F.map(f=>f.rev)).map(([n,c])=>h('span',{class:'tag'},n+' ×'+c))),
  h('div',null,h('b',null,'🔁 À rejouer : '),tally(F.map(f=>f.replay)).map(([n,c])=>h('span',{class:'tag'},(PL[n]||n)+' ×'+c))),h('div',null,h('b',null,'🗑️ À oublier : '),tally(F.map(f=>f.forget)).map(([n,c])=>h('span',{class:'tag'},(PL[n]||n)+' ×'+c))),
  h('div',null,h('b',null,'🎤 Meilleure soutenance : '),tally(F.map(f=>f.pres)).map(([n,c])=>h('span',{class:'tag'},(PL[n]||n)+' ×'+c))),h('div',null,h('b',null,'L’année en un mot : '),F.map(f=>f.word).filter(Boolean).map(x=>h('span',{class:'tag'},x)))));
 w.append(h('div',{class:'card'},h('button',{class:'btn ghost',type:'button',onclick(){const b=this;navigator.clipboard.writeText(JSON.stringify(R)).then(()=>b.textContent='Copié ✓').catch(()=>b.textContent='Copie refusée')}},'Copier toutes les réponses (JSON)')))}

/* ---------- shell ---------- */
const FNS=[sToi,sProjets,sRythme,sIA,sEquipe,sWork,sChange,sBonus,sCarte];
function rerender(){const y=scrollY;if(view==='dash'){dashboard();return}if(view==='admin'){adminView();return}$('#view').replaceChildren(FNS[step]());paintTabs();paintProgress();scrollTo(0,y)}
function paintTabs(){const t=$('#tabs');t.replaceChildren(...STEPS.map((s,i)=>h('button',{type:'button',class:'tab'+(view==='form'&&i===step?' on':''),onclick(){view='form';go(i)}},h('span',{class:'ix'},String(i+1).padStart(2,'0')),s,i<8?h('span',{class:'pc'},''):null)),...(ADMIN_R?[h('button',{type:'button',class:'tab'+(view==='dash'?' on':''),onclick(){view='dash';paintTabs();rerender()}},'Résultats')]:[]));paintProgress();
 $('#prev').style.visibility=step?'visible':'hidden';$('#next').style.visibility=step<STEPS.length-1?'visible':'hidden'}
function go(i){step=Math.max(0,Math.min(STEPS.length-1,i));rerender();scrollTo(0,0)}
$('#prev').onclick=()=>{view='form';go(step-1)};$('#next').onclick=()=>{view='form';go(step+1)};
(function(){try{const d=JSON.parse(localStorage.getItem(LS)||'null');if(d)S=merge(d)}catch(e){}})();
const GATE='e5419d7dd800f1cc4b13117cfc52725b0a35bc4827fdad81096c92b670360c27';let gateOK=false;try{gateOK=localStorage.getItem('kpi-gate')==='1'}catch(e){}
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function showGate(){document.body.classList.add('locked');const inp=h('input',{type:'text',placeholder:'Le code secret',autocomplete:'off'});const m=h('p',{class:'err'},'');
 const go=async()=>{if(await sha(inp.value.trim().toLowerCase())===GATE){gateOK=true;try{localStorage.setItem('kpi-gate','1')}catch(e){}document.body.classList.remove('locked');rerender()}else m.textContent='Mauvais code. Demande à Maia.'};
 inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
 $('#view').replaceChildren(h('h1',null,'Entre le code de la team'),h('p',{class:'sub'},'Le code t’a été donné par Maia.'),h('div',{class:'card'},inp,h('div',{style:'height:10px'}),h('button',{class:'btn',type:'button',onclick:go},'Entrer'),m))}
gateOK?rerender():showGate();
paintTabs();
const admBtn=document.getElementById('adm');if(admBtn)admBtn.onclick=()=>{view='admin';paintTabs();rerender()};
function adminView(){const w=$('#view');
 const key=h('textarea',{placeholder:'Clé privée (le contenu du fichier bilan-cle-privee.txt)',style:'font-size:12px'});
 const toks=h('textarea',{placeholder:'Réponses chiffrées (BILAN1.…) : charge-les depuis GitHub ou colle-les ici',style:'min-height:120px;font-size:12px'});const m=h('p',{class:'note'},'');
 const say=(t,bad)=>{m.textContent=t;m.className=bad?'err':'note'};
 const fetchGH=async()=>{say('Chargement depuis GitHub…');try{let all='';for(let p=1;p<=5;p++){const r=await fetch('https://api.github.com/repos/'+REPO+'/issues?state=all&per_page=100&page='+p);if(!r.ok)throw new Error(r.status);const j=await r.json();j.forEach(i=>all+='\n'+(i.body||''));if(j.length<100)break}for(let p=1;p<=5;p++){const r=await fetch('https://api.github.com/repos/'+REPO+'/issues/comments?per_page=100&page='+p);if(!r.ok)break;const j=await r.json();j.forEach(c=>all+='\n'+(c.body||''));if(j.length<100)break}toks.value=all;say('Réponses chargées : '+((all.match(/BILAN1\.[\w-]+\.[\w-]+\.[\w-]+/g)||[]).length)+' trouvée(s).')}catch(e){say('Chargement impossible (dépôt introuvable ou limite GitHub). Colle les réponses à la main.',1)}};
 const go=async()=>{try{say('Déchiffrement…');const priv=await crypto.subtle.importKey('pkcs8',b64d(key.value.trim()),{name:'RSA-OAEP',hash:'SHA-256'},false,['decrypt']);
   const list=[...new Set(toks.value.match(/BILAN1\.[\w-]+\.[\w-]+\.[\w-]+/g)||[])];const by={};let bad=0;
   for(const t of list){try{const d=await unseal(t,priv);if(!by[d.name]||(d.updatedAt||0)>(by[d.name].updatedAt||0))by[d.name]=d}catch(e){bad++}}
   ADMIN_R=Object.values(by);if(!ADMIN_R.length){say('Aucune réponse déchiffrée'+(bad?' ('+bad+' illisible(s) : mauvaise clé ?)':'')+'.',1);ADMIN_R=null;return}
   view='dash';paintTabs();rerender()}catch(e){say('Clé privée invalide.',1)}};
 w.replaceChildren(h('h1',null,'Espace organisateur'),h('p',{class:'sub'},'Les réponses sont chiffrées : seule la clé privée permet de les lire. Rien ne quitte ton navigateur.'),
  h('div',{class:'card'},key,h('div',{style:'height:10px'}),h('div',{style:'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px'},h('button',{class:'btn ghost',type:'button',onclick:fetchGH},'Charger depuis GitHub')),toks,h('div',{style:'height:10px'}),h('button',{class:'btn',type:'button',onclick:go},'Analyser'),m))}
