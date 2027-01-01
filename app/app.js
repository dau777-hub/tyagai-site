{
const $=i=>document.getElementById(i),EL=$('data'),DEMO=EL?JSON.parse(EL.textContent):null,DAY=864e5,NS='http://www.w3.org/2000/svg';
let NOW=DEMO?DEMO.at:Date.now();
const h=(t,a,...c)=>{const e=document.createElement(t);for(const k in a||{}){const v=a[k];if(k==='on')for(const n in v)e.addEventListener(n,v[n]);else if(k==='css')e.style.cssText=v;else if(v!=null&&v!==false)e.setAttribute(k,v)}e.append(...c.flat().filter(x=>x!=null&&x!==false));return e};
const s=(t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e};
const nf=(v,d=0)=>v.toLocaleString('ru-RU',{maximumFractionDigits:d}),pl=(n,a,b,c)=>{const m=n%100,k=n%10;return m>10&&m<20||k>4||k===0?c:k===1?a:b},date=(t,o={day:'numeric',month:'long'})=>new Date(t).toLocaleDateString('ru-RU',o),d0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()},mon=t=>{const d=new Date(d0(t));d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getTime()},noon=t=>{const d=new Date(t);d.setHours(12,0,0,0);return d.getTime()};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),short=d=>d.toLocaleDateString('ru-RU',{month:'short'}).replace('.',''),shift=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return d.getTime()};
const ago=t=>{const n=Math.round((d0(NOW)-d0(t))/DAY);return n<1?'сегодня':n===1?'вчера':n+' '+pl(n,'день','дня','дней')+' назад'};
/* вес на экране: килограммы или фунты, внутри всегда килограммы */
let US=0;const W=v=>US?Math.round(v*2.20462):v,U=()=>US?'фн':'кг',ton=kg=>US?nf(kg*2.20462/1e3)+' тыс. фн':nf(kg/1e3)+' т';
/* подсказка у пальца или курсора */
const tip=(e,...x)=>{const t=$('tip');t.replaceChildren(...x.filter(Boolean).map((y,i)=>h('div',i?null:{css:'font-weight:600'},y)));t.hidden=false;const r=t.getBoundingClientRect();t.style.left=Math.max(8,Math.min(innerWidth-r.width-8,e.clientX-r.width/2))+'px';t.style.top=Math.max(8,e.clientY-r.height-18)+'px'},untip=()=>$('tip').hidden=true;
addEventListener('scroll',untip,{passive:true});
/* рисунок по ширине своей карточки: перерисовывается, когда она меняется */
const fit=new Map(),ro=new ResizeObserver(l=>l.forEach(x=>{const o=fit.get(x.target),w=Math.floor(x.contentRect.width);if(o&&w>40&&o.w!==w){o.w=w;o.f(w)}}));
const draw=(el,f)=>{const o={w:0,f:w=>el.replaceChildren(f(w))};fit.set(el,o);ro.unobserve(el);ro.observe(el);const w=Math.floor(el.clientWidth-parseFloat(getComputedStyle(el).paddingLeft)*2);if(w>40){o.w=w;o.f(w)}};

/* ---------- сервер ---------- */
const HOST='qwisnvxyaibmtqexpkgq.supabase.co',API='https://'+HOST+'/functions/v1/desk',KEY='tyag-desk',mem=k=>{try{return k===undefined?localStorage.getItem(KEY):k===null?localStorage.removeItem(KEY):localStorage.setItem(KEY,k)}catch(e){return null}};
let key=mem()||'';
const api=async(f,x)=>{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json',...(key?{'x-desk':key}:{})},body:JSON.stringify({f,...x})});let j={};try{j=await r.json()}catch(e){}return {...j,status:r.status}};

/* ---------- мой кабинет ---------- */
let B=null,at=0,mo=0,mine=null,base='';
const spark=(p,w=76,H=30)=>{const q=light(p),v=p.filter((y,i)=>!q[i]).map(y=>y[1]),a=Math.min(...v),b=Math.max(...v),X=i=>2+i*(w-4)/Math.max(1,v.length-1),Y=z=>H-4-(b>a?(z-a)/(b-a):.5)*(H-8),g=s('svg',{viewBox:`0 0 ${w} ${H}`,'aria-hidden':'true'});g.append(s('path',{d:v.map((z,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(z).toFixed(1)).join(''),fill:'none',stroke:'var(--acc)','stroke-width':2,'stroke-linejoin':'round'}));return g};
/* лёгкая неделя: вес ниже рабочего, а через раз-другой вернулся — в линию не идёт, остаётся точкой */
function light(p){let m=0;return p.map((y,i)=>{const l=y[1]<m*.95&&p.slice(i+1,i+5).some(z=>z[1]>=m*.97);if(!l)m=y[1];return l})}
const pct=g=>(g>0?'+':'')+Math.round(g*100)+' %',few=(p,a,b)=>Math.max(...p.slice(a,b).map(y=>y[1]));
const lifts=(b,n)=>b.lift.map(x=>{const p=x.p.filter(y=>y[0]>NOW-365*DAY);return {...x,p,a:p.length?few(p,0,3):0,b:p.length?few(p,-3):0}}).filter(x=>x.p.length>(n||5)).map(x=>({...x,g:x.b/x.a-1})).sort((a,b)=>b.p.length-a.p.length||b.b-a.b);
const fig=(l,size)=>l.map(x=>h('div',null,h('span',{class:'num',css:size?'font-size:'+size+'px':null},String(x[0])),h('span',{class:'soft'},x[1])));
function me(){US=B.us||0;const S=B.hist.filter(r=>r[1]>NOW-365*DAY),L=lifts(B);
 $('y-n').textContent=DEMO?'Пример: данные вымышлены':'Обновлено: '+ago(B.at)+', '+new Date(B.at).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
 $('y-h').textContent=S.length?S.length+' '+pl(S.length,'тренировка','тренировки','тренировок')+' за год':'Здесь появится ваш год';
 $('y-f').replaceChildren(...fig([[nf(S.reduce((a,r)=>a+(r[0]&&r[1]-r[0]<144e5?r[1]-r[0]:0),0)/36e5),'часов в зале'],[ton(S.reduce((a,r)=>a+r[4],0)),'поднято'],[B.st,pl(B.st,'неделя','недели','недель')+' подряд'],[B.best,'лучшая серия']]));
 year(S);if(at>=L.length)at=0;if(!at&&!me.was){at=L.reduce((m,x,i)=>x.b>L[m].b&&x.p.length>20?i:m,0)}me.was=1;
 document.querySelectorAll('[data-need=lift]').forEach(x=>x.hidden=!L.length);if(L.length)strength(L);muscles();
 if(!mine||JSON.stringify(mine)===base){mine=copy(B.plan);base=JSON.stringify(mine);editor($('p-d'),mine,()=>{$('p-k').disabled=JSON.stringify(mine)===base;$('p-k').textContent='Отправить в телефон'})}
 report(S,L)}
function year(S){const q=S.map(r=>r[4]).sort((a,b)=>a-b),cuts=[.25,.5,.75].map(k=>q[Math.floor(q.length*k)]||1);
 draw($('y-c'),w=>{const by={};S.forEach(r=>{const k=d0(r[1]);(by[k]=by[k]||[]).push(r)});const end=mon(NOW),N=53,rows=w<640?2:1,per=Math.ceil(N/rows),lab=w<640?0:34,gap=w<640?3:4,c=(w-lab-gap*(per-1))/per,H=24+7*(c+gap),g=s('svg',{viewBox:`0 0 ${w} ${rows*H+(rows-1)*14}`,role:'img','aria-label':'Тренировки по дням за год'});
  for(let i=0;i<N;i++){const t=shift(end,-(N-1-i)*7),z=Math.floor(i/per),x=lab+(i%per)*(c+gap),y=z*(H+14)+24,a=new Date(shift(t,6));if(a.getDate()<=7&&i%per<per-2)g.append(s('text',{x,y:y-9},short(a)));
   for(let j=0;j<7;j++){const d=shift(t,j);if(d>NOW)continue;const l=by[d],k=l?l.reduce((z,r)=>z+r[4],0):0,e=s('rect',{x,y:y+j*(c+gap),width:c,height:c,rx:Math.min(4,c/4),fill:l?`var(--h${1+cuts.filter(z=>k>z).length})`:'var(--track)','fill-opacity':l?1:.45});
    if(l){const f=e2=>tip(e2,date(d,{weekday:'long',day:'numeric',month:'long'}),'Тренировка '+l.map(r=>r[2]).join(' и '),ton(k)+(l.every(r=>r[0])?' · '+Math.round(l.reduce((z,r)=>z+r[1]-r[0],0)/6e4)+' мин':''));e.addEventListener('pointermove',f);e.addEventListener('pointerdown',f);e.addEventListener('pointerleave',untip)}g.append(e)}}
  if(lab)['пн','ср','пт'].forEach((x,i)=>g.append(s('text',{x:0,y:24+i*2*(c+gap)+c*.72},x)));return g})}
function strength(L){const x=L[at];$('l-h').textContent=x.t+': '+nf(W(x.a),1)+' → '+nf(W(x.b),1)+' '+U();
 $('l-l').replaceChildren(...L.map((y,i)=>h('button',{'aria-pressed':i===at,on:{click(){at=i;strength(L)}}},h('span',null,y.t),spark(y.p),h('span',{class:'num'+(y.g>0?' acct':'')},pct(y.g)))));
 draw($('l-c'),w=>{const H=w<640?300:478,P=x.p.map(y=>[y[0],W(y[1]),y[2]?W(y[2]):0]),t0=P[0][0],t1=P[P.length-1][0],all=P.flatMap(y=>y.slice(1).filter(z=>z>0)),lo=Math.min(...all)*.94,hi=Math.max(...all)*1.04,rt=64,X=t=>8+(t-t0)/Math.max(1,t1-t0)*(w-rt-16),Y=v=>H-30-(v-lo)/(hi-lo)*(H-54),g=s('svg',{viewBox:`0 0 ${w} ${H}`,role:'img','aria-label':x.t+': вес и расчётный максимум за год'});
  const st=[1,2,5,10,20,25,50].find(k=>(hi-lo)/k<6)||100;for(let v=Math.ceil(lo/st)*st;v<hi;v+=st){g.append(s('line',{x1:8,x2:w-rt,y1:Y(v),y2:Y(v),stroke:'var(--line)'}));g.append(s('text',{x:w-rt+10,y:Y(v)+5},nf(v)))}
  for(let m=new Date(t0);m<t1;){m=new Date(m.getFullYear(),m.getMonth()+(w<640?3:2),1);if(m<t1-12*DAY)g.append(s('text',{x:X(m),y:H-6,'text-anchor':'middle'},short(m)))}
  const Q=light(P);P.forEach((y,i)=>{if(Q[i])g.append(s('circle',{cx:X(y[0]),cy:Y(y[1]),r:3,fill:'var(--h3)'}))});
  const path=(k,c,sw)=>g.append(s('path',{d:P.filter((y,i)=>y[k]>0&&!Q[i]).map((y,i)=>(i?'L':'M')+X(y[0]).toFixed(1)+' '+Y(y[k]).toFixed(1)).join(''),fill:'none',stroke:c,'stroke-width':sw,'stroke-linejoin':'round','stroke-linecap':'round'}));if(P.some(y=>y[2]))path(2,'var(--soft)',2);path(1,'var(--acc)',3.5);
  const z=P[P.length-1];g.append(s('circle',{cx:X(z[0]),cy:Y(z[1]),r:6,fill:'var(--acc)',stroke:'var(--card)','stroke-width':2}));const lab=(y,tx,c)=>g.append(s('text',{x:X(z[0])+4,y,'text-anchor':'end',style:'font-weight:600;font-size:16px;fill:'+c},tx));lab(Y(z[1])+32,'вес','var(--acct)');if(z[2])lab(Y(z[2])-14,'расчётный максимум','var(--soft)');
  const cr=s('line',{y1:10,y2:H-30,stroke:'var(--soft)','stroke-width':1,visibility:'hidden'}),hit=s('rect',{x:0,y:0,width:w,height:H,fill:'transparent'}),mv=e=>{const r=g.getBoundingClientRect(),px=(e.clientX-r.left)*w/r.width,y=P.reduce((a,b)=>Math.abs(X(b[0])-px)<Math.abs(X(a[0])-px)?b:a);cr.setAttribute('x1',X(y[0]));cr.setAttribute('x2',X(y[0]));cr.setAttribute('visibility','visible');tip(e,date(y[0]),nf(y[1],1)+' '+U(),y[2]?'максимум '+nf(y[2],1):null)};
  hit.style.touchAction='pan-y';hit.addEventListener('pointermove',mv);hit.addEventListener('pointerdown',mv);hit.addEventListener('pointerleave',()=>{untip();cr.setAttribute('visibility','hidden')});g.append(cr,hit);return g})}
/* четыре полные недели против четырёх до них; нынешняя неполная не в счёт */
function muscles(){const sum=(a,b)=>{const o={};B.mus.slice(a,b).forEach(w=>{for(const k in w)o[k]=(o[k]||0)+w[k]/4});return o},A=sum(1,5),C=sum(5,9),mx=Math.max(1,...Object.values(A),...Object.values(C)),K=Object.keys(B.grp).filter(k=>A[k]||C[k]).sort((a,b)=>(A[b]||0)-(A[a]||0));$('m-s').hidden=!K.length;
 $('m-c').replaceChildren(...K.map(k=>{const a=Math.round(A[k]||0),b=Math.round(C[k]||0),d=a-b;return h('div',{'aria-label':B.grp[k]+': '+a+', раньше '+b},h('span',{css:'font-weight:500'},B.grp[k]),h('div',{class:'bar'},h('i',{css:`width:${(A[k]||0)/mx*100}%`}),h('u',{css:`left:calc(${(C[k]||0)/mx*100}% - 1.5px)`})),h('span',{class:'num'},String(a),h('small',null,d?(d>0?'+':'−')+Math.abs(d):'=')))}))}

/* ---------- правка плана: строки переставляются за ручку, нажатие открывает подходы и вес ---------- */
const copy=p=>JSON.parse(JSON.stringify(p));
function editor(box,plan,changed){let sel=null;
 const paint=()=>box.replaceChildren(...plan.map((d,di)=>h('div',{class:'card day','data-d':di},h('h3',null,'День '+'ABCDEFG'[di],h('span',{class:'soft'},d.st||d.ex.length)),d.ex.map((e,i)=>row(e,di,i))))),did=()=>{paint();changed()};
 const stepper=(v,f)=>h('div',null,h('button',{'aria-label':'Меньше',on:{click(){f(-1);did()}}},'−'),h('span',null,v),h('button',{'aria-label':'Больше',on:{click(){f(1);did()}}},'+'));
 const sets=(e,n)=>{const r=x=>String(x||'').replace(/^\s*\d+\s*(?=[×x])/,n+' ');e.n=n;e.d=r(e.d);e.dt=r(e.dt)};
 function row(e,di,i){const on=sel===e,dose=String(e.dt||e.d).replace(/^\s*\d+\s*[×x]\s*/,'');
  return h('div',{class:'ex'+(on?' on':'')},h('span',{class:'grip','aria-hidden':'true',on:{pointerdown:ev=>lift(ev,di,i)}},(()=>{const g=s('svg',{viewBox:'0 0 14 20'});[3,10,17].forEach(y=>[3,11].forEach(x=>g.append(s('circle',{cx:x,cy:y,r:1.8,fill:'currentColor'}))));return g})()),
   h('button',{class:'nm','aria-expanded':String(on),on:{click(){sel=on?null:e;paint()}}},e.t),h('div',{class:'num do'},e.n+' × '+dose.replace(/ (на|в) .*$/,''),h('small',null,e.kg?nf(W(e.kg),1)+' '+U():'без веса')),
   on&&h('div',{class:'step'},stepper(e.n+' '+pl(e.n,'подход','подхода','подходов'),z=>sets(e,Math.max(1,Math.min(8,e.n+z)))),e.kg&&stepper(nf(W(e.kg),1)+' '+U(),z=>{const q=US?5/2.20462:e.kg>=20?2.5:1;e.kg=Math.round(Math.max(q,e.kg+z*q)*100)/100}),h('button',{class:'x',disabled:plan[di].ex.length<2,on:{click(){plan[di].ex.splice(i,1);sel=null;did()}}},'Убрать')))}
 function lift(ev,di,i){ev.preventDefault();const src=ev.target.closest('.ex');src.classList.add('drag');let to=null;const mv=e=>{const u=document.elementFromPoint(e.clientX,e.clientY),c=u&&u.closest('.day');box.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));if(!c||!box.contains(c)){to=null;return}c.classList.add('over');const r=[...c.querySelectorAll('.ex')],k=r.findIndex(x=>{const b=x.getBoundingClientRect();return e.clientY<b.top+b.height/2});to=[+c.dataset.d,k<0?r.length:k]},
   up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(to&&(to[0]===di||plan[di].ex.length>1&&!plan[to[0]].ex.some(x=>x.id===plan[di].ex[i].id))){const [x]=plan[di].ex.splice(i,1);plan[to[0]].ex.splice(to[0]===di&&to[1]>i?to[1]-1:to[1],0,x);did()}else paint()};addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
 paint()}
const wire=p=>({days:p.map(d=>({i:d.i,sub:d.sub,ex:d.ex.map(e=>({id:e.id,v:e.v,n:e.n,d:e.d,rest:e.rest,kg:e.kg}))}))});
$('p-k').addEventListener('click',async()=>{const k=$('p-k');k.disabled=true;if(DEMO){k.textContent='Отправлено · это пример';return}k.textContent='Отправляю…';const r=await api('plan',{plan:wire(mine)}).catch(()=>({status:0}));if(r.status===200){base=JSON.stringify(mine);k.textContent='Телефон включит план сам'}else{k.disabled=false;k.textContent='Не вышло. Ещё раз'}});

/* ---------- отчёт ---------- */
function report(S,L){const M=Array.from({length:6},(_,i)=>{const d=new Date(NOW);return new Date(d.getFullYear(),d.getMonth()-i-(d.getDate()<5?1:0),1)}).filter(m=>S.some(r=>r[1]>=m.getTime()&&r[1]<new Date(m.getFullYear(),m.getMonth()+1,1).getTime()));$('r-s').hidden=!M.length;if(!M.length)return;if(mo>=M.length)mo=0;
 $('r-m').replaceChildren(...M.map((m,i)=>h('button',{'aria-pressed':i===mo,on:{click(){mo=i;report(S,L)}}},m.toLocaleDateString('ru-RU',{month:'long'}))));
 const a=M[mo].getTime(),b=new Date(M[mo].getFullYear(),M[mo].getMonth()+1,1).getTime(),q=S.filter(r=>r[1]>=a&&r[1]<b),T=x=>{const p=x.p.filter(y=>y[0]<a),c=x.p.filter(y=>y[0]>=a&&y[0]<b);return p.length&&c.length?[Math.max(...p.map(y=>y[1])),Math.max(...c.map(y=>y[1]))]:[0,0]},R=L.map(x=>({t:x.t,v:T(x)})).filter(x=>x.v[1]>x.v[0]).sort((x,y)=>y.v[1]/y.v[0]-x.v[1]/x.v[0]),K=[];for(let t=mon(a);t<b;t=shift(t,7))K.push([t,q.filter(r=>mon(r[1])===t).reduce((z,r)=>z+r[4],0)]);const m=Math.max(1,...K.map(x=>x[1]));
 $('r-c').replaceChildren(h('div',{class:'row'},h('h3',{class:'grow',css:'font-size:28px'},M[mo].toLocaleDateString('ru-RU',{month:'long',year:'numeric'}).replace(/^./,z=>z.toUpperCase()).replace(' г.','')),h('div',{class:'figs'},fig([[q.length,pl(q.length,'тренировка','тренировки','тренировок')],[nf(q.reduce((z,r)=>z+(r[0]&&r[1]-r[0]<144e5?r[1]-r[0]:0),0)/36e5),'часов'],[ton(q.reduce((z,r)=>z+r[4],0)),'поднято']],40))),
  h('div',{class:'cols'},h('div',{class:'rec'},h('h3',null,R.length?'Новые веса':'Новых весов нет'),R.slice(0,8).map(x=>h('div',null,h('span',null,x.t),h('span',{class:'num'},nf(W(x.v[0]),1)+' → '+nf(W(x.v[1]),1))))),h('div',{class:'rec'},h('h3',null,US?'Тысячи фунтов по неделям':'Тонны по неделям'),K.map(x=>h('div',{css:'display:grid;grid-template-columns:84px minmax(0,1fr) 52px;align-items:center'},h('span',{class:'soft'},date(x[0],{day:'numeric',month:'short'}).replace('.','')),h('div',{class:'bar'},h('i',{css:`width:${x[1]/m*100}%`})),h('span',{class:'num',css:'text-align:end'},nf(x[1]/1e3*(US?2.20462:1))))))))}

/* ---------- тренер ---------- */
let C=[],cur=0,draft=null,code='';
const ring=(n,g,z=60)=>{const r=z/2-4,l=2*Math.PI*r,e=s('svg',{viewBox:`0 0 ${z} ${z}`,role:'img','aria-label':n+' из '+g}),o={cx:z/2,cy:z/2,r,fill:'none','stroke-width':6};e.append(s('circle',{...o,stroke:'var(--track)'}));if(n)e.append(s('circle',{...o,stroke:'var(--acc)','stroke-linecap':'round','stroke-dasharray':l,'stroke-dashoffset':l*(1-Math.min(1,n/g)),transform:`rotate(-90 ${z/2} ${z/2})`}));e.append(s('text',{x:z/2,y:z/2+6.5,'text-anchor':'middle',style:'stroke:none;font:600 19px Oswald,sans-serif;fill:var(--ink)'},n+'/'+g));return e};
const weeks=(l,G,w=96,H=40)=>{const b=(w-11*3)/12,g=s('svg',{viewBox:`0 0 ${w} ${H}`,role:'img','aria-label':'Тренировок в неделю за двенадцать недель'});l=Array(Math.max(0,12-l.length)).fill(0).concat(l.slice(-12));l.forEach((n,i)=>{const k=Math.max(3,Math.min(1,n/G)*H);g.append(s('rect',{x:i*(b+3),y:H-k,width:b,height:k,rx:2,fill:n>=G?'var(--acc)':n?'var(--h2)':'var(--track)'}))});return g};
const SENT={wait:['План ждёт ответа',1],on:['План принят',1],no:['Клиент оставил прежний план',0]};
/* кому нужен взгляд: давно не был или вес стоит сразу в двух упражнениях */
const row=c=>{const d=c.head,n=d&&d.last?Math.round((d0(NOW)-d0(d.last))/DAY):null,gone=n!=null&&n>=7,flat=d&&d.flat&&d.flat.length>1;return {...c,gone:n||0,hot:!!(gone||flat),why:!d?'Ждём данные с телефона':gone?'Без тренировок '+n+' '+pl(n,'день','дня','дней'):flat?'Вес стоит: '+d.flat.slice(0,2).join(', ').toLowerCase():d.up&&d.up.length?'Вес растёт: '+d.up[0].toLowerCase():'Идёт по плану'}};
const say=c=>c.state==='wait'&&c.start?'План ждёт ответа. Начало '+date(c.start+'T12:00'):c.state&&SENT[c.state]&&(c.state==='wait'||Date.parse(c.sent)>NOW-7*DAY)?SENT[c.state][0]:'';
function crew(){const k=C.filter(c=>c.hot).length;$('c-h').textContent=!C.length?'Позовите первого клиента':k?(k<7?['','Одному нужен','Двоим нужен','Троим нужен','Четверым нужен','Пятерым нужен','Шестерым нужен'][k]:k+' клиентам нужен')+' ваш взгляд':'У всех всё по плану';$('c-n').textContent=DEMO?'Пример: люди и цифры вымышлены':'';
 $('c-k').textContent=code?code.slice(0,4)+'-'+code.slice(4):'';$('c-b').hidden=!C.length;
 $('c-l').replaceChildren(...C.map((c,i)=>h('button',{'aria-pressed':String(i===cur),on:{click(){cur=i;$('c-e').hidden=true;crew();$('c-b').classList.add('open');if(innerWidth<=860)scrollTo({top:0})}}},ring(c.head?c.head.n:0,c.head?c.head.g:3),h('span',null,h('b',null,c.name),h('span',{class:'why'+(c.hot&&!say(c)?' hot':'')},say(c)||c.why)),weeks(c.head?c.head.wk:[],c.head?c.head.g:3))));
 if(C.length)client()}
async function client(){const c=C[cur];if(!c.body&&!DEMO&&c.head){pane(c);const r=await api('client',{id:c.id}).catch(()=>({}));if(r.body){c.body=JSON.parse(r.body)}if(C[cur]!==c)return}pane(c)}
function pane(c){const d=c.head,lf=c.body?lifts(c.body,2).slice(0,6):[],was=US;US=c.body&&c.body.us||0;
 $('c-p').replaceChildren(h('button',{class:'back',on:{click(){$('c-b').classList.remove('open')}}},'‹ Все клиенты'),h('div',{class:'card',css:'display:grid;gap:20px'},h('h2',null,c.name),d&&h('div',{class:'figs',css:'gap:16px 32px'},fig([[d.last?ago(d.last):'ещё не было','последняя тренировка'],[d.st,pl(d.st,'неделя','недели','недель')+' подряд'],[d.k,pl(d.k,'тренировка','тренировки','тренировок')]],32)),
  lf.length?h('div',{class:'list'},lf.map(x=>h('div',{class:'li'},h('span',null,x.t),spark(x.p),h('span',{class:'num'+(x.g>0?' acct':'')},pct(x.g))))):!c.body?h('p',{class:'soft'},d?'Загружаю…':'Клиенту нужно один раз открыть приложение.'):null,say(c)?h('p',{class:'acct',css:'font-weight:600'},say(c)):null,c.body&&c.body.plan?h('button',{class:'key',on:{click:edit}},'Новый план'):null));US=was}
function edit(){const c=C[cur];US=c.body.us||0;draft=copy(c.body.plan);$('c-e').hidden=false;$('e-h').textContent='Новый план: '+c.name;const was=Object.fromEntries(draft.flatMap((x,i)=>x.ex.map(e=>[e.id+'v'+e.v,i+'|'+e.n+'|'+e.d+'|'+e.kg]))),see=()=>{const w=document.querySelector('[name=when]:checked').value,d=$('e-date').value,z=Object.fromEntries(draft.flatMap((x,i)=>x.ex.map(e=>[e.id+'v'+e.v,i+'|'+e.n+'|'+e.d+'|'+e.kg]))),n=new Set([...Object.keys(was),...Object.keys(z)].filter(k=>was[k]!==z[k])).size;
  $('e-s').replaceChildren(h('b',{css:'font-weight:600;font-size:19px'},'Новый план'),...($('e-t').value.trim()?[h('p',null,$('e-t').value.trim())]:[]),h('p',{class:'soft'},(n?'Изменений: '+n:'План без изменений')+(w==='date'&&d?' · с '+date(d+'T12:00'):'')),h('div',{class:'yes','aria-hidden':'true'},h('span',null,'Принять'),h('span',null,'Прежний')));$('e-k').disabled=!n;$('e-k').textContent='Отправить план'};
 editor($('e-d'),draft,see);const t=new Date(shift(NOW,8-(new Date(NOW).getDay()||7)));$('e-date').value=iso(t);$('e-date').min=iso(new Date(NOW));$('e-date').oninput=()=>{document.querySelector('[value=date]').checked=true;see()};$('e-t').oninput=see;document.querySelectorAll('[name=when]').forEach(x=>x.onchange=see);see();$('c-e').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
$('e-x').addEventListener('click',()=>$('c-e').hidden=true);
$('e-k').addEventListener('click',async()=>{const c=C[cur],d=document.querySelector('[name=when]:checked').value==='date'?$('e-date').value:null,k=$('e-k');k.disabled=true;k.textContent='Отправляю…';const r=DEMO?{status:200}:await api('plan',{id:c.id,plan:wire(draft),start:d||null,note:$('e-t').value.trim()}).catch(()=>({status:0}));if(r.status!==200){k.disabled=false;k.textContent='Не вышло. Ещё раз';return}
 Object.assign(c,{state:'wait',start:d||null,sent:new Date(NOW).toISOString()});$('c-e').hidden=true;$('e-t').value='';crew();scrollTo({top:0})});
const order=()=>C.sort((a,b)=>b.hot-a.hot||b.gone-a.gone||a.name.localeCompare(b.name));
async function team(){if(DEMO)return;if(!code){$('c-f').hidden=false;$('c-b').hidden=true;$('c-h').textContent='Ведите клиентов в TyagAI';$('c-o').hidden=true;return}$('c-f').hidden=true;$('c-o').hidden=false;const r=await api('clients').catch(()=>({}));if(!r.list)return;const old=C[cur]&&C[cur].id,keep=Object.fromEntries(C.map(c=>[c.id,c]));C=r.list.map(x=>{const k=keep[x.id];return row({...x,head:x.head?JSON.parse(x.head):null,body:k&&k.at===x.at?k.body:null})});order();cur=Math.max(0,C.findIndex(c=>c.id===old));if($('c-e').hidden)crew()}
$('c-f').addEventListener('submit',async e=>{e.preventDefault();const r=await api('trainer',{name:$('c-i').value}).catch(()=>({}));if(r.code){code=r.code;team()}});

/* ---------- что на экране ---------- */
const show=k=>{['in','me','co'].forEach(x=>$(x).hidden=x!==k);$('seg').hidden=k==='in';$('out').hidden=k==='in'||!!DEMO;$('t-me').setAttribute('aria-pressed',String(k==='me'));$('t-co').setAttribute('aria-pressed',String(k==='co'));scrollTo({top:0});if(k==='co')team()};
$('t-me').addEventListener('click',()=>{show('me');if(me.late){me.late=0;me()}});$('t-co').addEventListener('click',()=>show('co'));
if(DEMO){B=DEMO.me;C=DEMO.cl.map(row);order();code='K7F429XA';show(location.hash==='#coach'?'co':'me');me();crew()}
else{
 let clock=0;const later=(f,ms)=>{clearTimeout(clock);clock=setTimeout(f,ms)};
 const who=()=>{const a=navigator.userAgent,b=/Edg\//.test(a)?'Edge':/OPR\//.test(a)?'Opera':/YaBrowser/.test(a)?'Яндекс Браузер':/Firefox\//.test(a)?'Firefox':/Chrome\//.test(a)?'Chrome':/Safari\//.test(a)?'Safari':'Браузер',o=/iPhone/.test(a)?'iPhone':/iPad/.test(a)||/Macintosh/.test(a)&&navigator.maxTouchPoints>1?'iPad':/Android/.test(a)?'Android':/Mac/.test(a)?'Mac':/Windows/.test(a)?'Windows':/Linux/.test(a)?'Linux':'';return b+(o?', '+o:'')};
 const qr=t=>{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;const g=s('svg',{viewBox:`0 0 ${n} ${n}`,role:'img','aria-label':'Код для входа','shape-rendering':'crispEdges'});g.append(s('path',{d}));return g};
 const PH=/iPhone|iPad/.test(navigator.userAgent),words=(a,b)=>{$('i-h').textContent=a;$('i-t').textContent=b};
 /* вход: показываем код, раз в две секунды спрашиваем, не подтвердил ли телефон; через три минуты код новый */
 async function gate(){key='';mem(null);B=null;C=[];code='';mine=null;show('in');PH?words('Войдите через приложение','Нажмите «Открыть TyagAI», дальше — «Войти».'):words('Войдите с телефона','Наведите камеру iPhone на код. Откроется TyagAI, останется нажать «Войти».');const r=await api('open',{name:who()}).catch(()=>({}));
  if(!r.key){words('Нет связи','Проверьте интернет и обновите страницу.');$('i-q').replaceChildren();return}
  const url='tyagai://desk/'+r.code,t0=Date.now();$('i-q').replaceChildren(qr(url));$('i-a').href=url;$('i-a').hidden=!PH;$('i-q').hidden=PH;
  const poll=async()=>{if(Date.now()-t0>17e4)return gate();key=r.key;const b=await api('board').catch(()=>({}));if(b.status===200){mem(r.key);return enter(b)}key='';later(poll,document.hidden?5e3:2e3)};later(poll,2500)}
 function enter(b){code=b.code||'';if(b.body){take(b);show(location.hash==='#coach'?'co':'me');me();later(fresh,6e4)}else{show('in');$('i-a').hidden=true;$('i-q').hidden=false;$('i-q').replaceChildren((()=>{const g=s('svg',{viewBox:'0 0 24 24'});g.append(s('path',{d:'M9.2 16.6 4.9 12.3l-1.6 1.6 5.9 5.9L21 8l-1.6-1.6z'}));return g})());words('Вы вошли','Данные появятся, как только приложение на телефоне будет открыто.');later(fresh,3e3)}}
 const take=b=>{B=JSON.parse(b.body);B.stamp=b.at;NOW=Date.now()};
 async function fresh(){const b=await api('board').catch(()=>({}));if(b.status===401)return gate();if(b.status===200&&b.body){if(!B)return enter(b);if(b.at!==B.stamp){take(b);if(!$('me').hidden)me();else me.late=1}if(!$('co').hidden&&$('c-e').hidden)team()}later(fresh,B?6e4:3e3)}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&key)fresh()});
 $('out').addEventListener('click',()=>{api('leave').catch(()=>{});gate()});
 if(/^[A-Za-z0-9]{43}$/.test(key)){show('in');words('Открываю кабинет','');api('board').then(b=>b.status===200?enter(b):b.status===401?gate():words('Нет связи','Проверьте интернет и обновите страницу.')).catch(()=>words('Нет связи','Проверьте интернет и обновите страницу.'))}else gate()}
}
