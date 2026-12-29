/* Новогоднее оформление главной: само с 20 декабря по 7 января, для zh и ja с 29 декабря по 3 января, по времени на устройстве посетителя. Проверка: адрес с #ny. */
(function(){'use strict';
var n=new Date(),md=(n.getMonth()+1)*100+n.getDate(),l=(document.documentElement.lang||'').slice(0,2),z=l==='zh'||l==='ja';
if(location.hash!=='#ny'&&!(z?md>=1229||md<=103:md>=1220||md<=107))return;
const f=v=>(Math.round(v*10)/10).toString(),rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},RAD=Math.PI/180;
const topY=(x,w)=>10*(1-Math.pow(2*x/w-1,2));

const uri=(w,h,b,d)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+f(w)+'" height="'+f(h)+'" viewBox="0 0 '+f(w)+' '+f(h)+'">'+(d?'<defs>'+d+'</defs>':'')+b+'</svg>').replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29')+'")';
const rg=(id,S,a)=>'<radialGradient id="'+id+'"'+(a||'')+'>'+S.map(s=>'<stop offset="'+s[0]+'" stop-color="'+s[1]+'" stop-opacity="'+(s[2]==null?1:s[2])+'"/>').join('')+'</radialGradient>';

const C=(x,y,r,fill,o)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+fill+'"'+(o==null?'':' opacity="'+o+'"')+'/>';
const ST=(d,c,w,o)=>d?'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(o==null?'':' opacity="'+o+'"')+'/>':'';

/* хвойная ветвь: стебель, боковые веточки, на каждой — сотни тонких иголок четырёх тонов; кончики светлее */
function fir(x,y,a,len,c,q,o){o=o||{};const B=['','','',''],stem=[];let S='';
 const twig=(x,y,a,len,nl,main)=>{const n=Math.max(4,Math.round(len/1.55)),st=len/n;let px=x,py=y,d='M'+f(x)+' '+f(y);const side=[];
  for(let i=0;i<n;i++){const t=i/n;a+=(o.dr==null?.2:o.dr)*(Math.cos(a*RAD)>0?1:-1)*(main?1:.7);px+=Math.cos(a*RAD)*st;py+=Math.sin(a*RAD)*st;d+='L'+f(px)+' '+f(py);
   for(const s of [-1,1]){const an=(a+s*(62-34*t+(q()-.5)*20))*RAD,l=nl*(1-.45*t*t)*(.72+q()*.45)*(i<2?.7:1),k=q(),up=Math.sin(an)<0;B[k<.3?0:k<.66?1:up||k>.9?2:1]+='M'+f(px)+' '+f(py)+'l'+f(Math.cos(an)*l)+' '+f(Math.sin(an)*l);
    if(k>.8)B[3]+='M'+f(px+Math.cos(an)*l*.55)+' '+f(py+Math.sin(an)*l*.55)+'l'+f(Math.cos(an)*l*.45)+' '+f(Math.sin(an)*l*.45)}
   if(main&&i>3&&i<n*.86&&i%Math.round(9/1.55)===0)side.push([px,py,a,t,side.length%2?1:-1])}
  for(let k=-2;k<=2;k++){const an=(a+k*15)*RAD;B[2]+='M'+f(px)+' '+f(py)+'l'+f(Math.cos(an)*nl*.8)+' '+f(Math.sin(an)*nl*.8)}
  stem.push(d);side.forEach(s=>twig(s[0],s[1],s[2]+s[4]*(40+q()*10),len*(.42-.3*s[3])*(.85+q()*.3),nl*.84,0))};
 twig(x,y,a,len,o.nl||10,1);const w=o.w||1.05;
 S+=ST(B[0],c[0],w)+ST(stem.join(''),c[4]||c[0],w*1.3)+ST(B[1],c[1],w)+ST(B[2],c[2],w*.95)+ST(B[3],c[3],w*.8);return S}
/* провисающий провод: точки крепления, прогиб; возвращает путь и точки лампочек */
function wire(P,sag,gap){let d='';const L=[];let acc=gap*.6;for(let k=0;k<P.length-1;k++){const a=P[k],b=P[k+1],sg=sag[k%sag.length],n=40;let lx=a[0],ly=a[1];d+=(k?'':'M'+f(a[0])+' '+f(a[1]))+'Q'+f((a[0]+b[0])/2)+' '+f((a[1]+b[1])/2+sg*2)+' '+f(b[0])+' '+f(b[1]);
 for(let i=1;i<=n;i++){const t=i/n,u=1-t,x=a[0]+(b[0]-a[0])*t,y=u*u*a[1]+2*u*t*((a[1]+b[1])/2+sg*2)+t*t*b[1];acc+=Math.hypot(x-lx,y-ly);if(acc>=gap&&t>.04&&t<.97){L.push([x,y]);acc=0}lx=x;ly=y}}return {d,L}}
/* стеклянный шар */
const ballD=(id,c)=>rg(id,[[0,c[0]],[.38,c[1]],[.8,c[2]],[1,c[3]]],' cx=".36" cy=".3" r=".78"');
const ball=(x,y,r,id,y0,m)=>ST('M'+f(x)+' '+f(y0)+'V'+f(y-r-2),m,.7,.8)+'<rect x="'+f(x-r*.24)+'" y="'+f(y-r-r*.24)+'" width="'+f(r*.48)+'" height="'+f(r*.34)+'" rx=".8" fill="'+m+'"/>'+C(x,y,r,'url(#'+id+')')+'<ellipse cx="'+f(x-r*.36)+'" cy="'+f(y-r*.42)+'" rx="'+f(r*.24)+'" ry="'+f(r*.15)+'" fill="#fff" opacity=".72" transform="rotate(-38 '+f(x-r*.36)+' '+f(y-r*.42)+')"/>'+ST('M'+f(x-r*.5)+' '+f(y+r*.62)+'a'+f(r*.8)+' '+f(r*.8)+' 0 0 0 '+f(r*1.12)+' '+f(-r*.22),'#fff',f(r*.09),.3);

const FIRD=['#14241c','#24422f','#3d6a4d','#93b79c','#4a3426'],FIRL=['#5d7a6b','#7f9c8d','#a9beb2','#eef4f1','#8d7a70'],FIRS=['#0a1410','#16291f','#2a4a38','#9fc2ae','#2a1d18'];
const AMB=['#fff3d6','#ffb84d','#ff8a1f'];

function garland(w,D,o){const q=rnd(11),y=o.y||0,s=o.s||1,P=[[-6,topY(0,w)+y+2],[w*.31,topY(w*.31,w)+y],[w*.67,topY(w*.67,w)+y],[w+6,topY(w,w)+y+2]],W=wire(P,[17*s,21*s,16*s],18*s),pts=[];
 let b=ST(W.d,D?'#5b4530':'#b3adbb',D?1.1:1);W.L.forEach((p,i)=>{const x=p[0],yy=p[1],big=i%3===1,r=(big?2.7:2.1)*s,hy=yy+(big?6.5:4.5)*s;pts.push([x,hy,r]);
  if(D){b+=C(x,hy,r*6.2,'url(#ga)',big?.8:.55)+ST('M'+f(x)+' '+f(yy)+'V'+f(hy-r),'#6d543a',1)+'<ellipse cx="'+f(x)+'" cy="'+f(hy)+'" rx="'+f(r*.86)+'" ry="'+f(r*1.2)+'" fill="url(#gb)"/>'}
  else{b+=ST('M'+f(x)+' '+f(yy)+'V'+f(hy-r),'#b3adbb',.8)+C(x,hy,r*1.25,big?'url(#bo)':'url(#si)')}});
 return {b,pts,d:D?rg('ga',[[0,'#ffb04a',.6],[.35,'#ff8a1f',.24],[1,'#ff8a1f',0]])+rg('gb',[[0,AMB[0]],[.5,AMB[1]],[1,AMB[2]]]):ballD('bo',['#e58ba6','#a12a55','#7a1539','#4a0b22'])+ballD('si',['#ffffff','#e6e4eb','#b5b1bf','#8b8796'])}}

const hd=document.querySelector('header');if(!hd||!document.querySelector('.hero'))return;/* только главная: на ней для ветвей есть место над заголовком */document.documentElement.classList.add('ssny');const sty=document.createElement('style');sty.textContent='.ssn{position:absolute;left:0;right:0;top:100%;height:120px;pointer-events:none;overflow:hidden;background:0 0/100% auto no-repeat;transition:opacity .4s}.ssn canvas{position:absolute;left:0;top:0;width:100%;height:100%}html.sc .ssn{opacity:0}html.ssny .hero{padding-top:78px}@media print{.ssn{display:none}}';document.head.appendChild(sty);const box=document.createElement('div');box.className='ssn';box.setAttribute('aria-hidden','true');hd.appendChild(box);
const DE=document.documentElement,dark=()=>DE.getAttribute('data-theme')!=='light';let pts=[],W=0;
function draw(){const w=W=box.offsetWidth,D=dark(),q=rnd(5),k=Math.min(1.35,Math.max(1,w/900)),c=D?FIRD:FIRL,m=D?'#c99a55':'#a7a2b0',G=(()=>{const N=Math.max(3,Math.round(w/190)),P=[];for(let i=0;i<=N;i++)P.push([-6+(w+12)*i/N,1]);const R=wire(P,[17*k,22*k,15*k],20*k);let b=ST(R.d,D?'#5b4530':'#b3adbb',1.1);const p=[];
  R.L.forEach((a,i)=>{const big=i%3===1,r=(big?2.9:2.2)*k,y=a[1]+(big?6.5:4.5)*k;p.push([a[0],y,r]);b+=ST('M'+f(a[0])+' '+f(a[1])+'V'+f(y-r),D?'#6d543a':'#b3adbb',.9)+(D?C(a[0],y,r*6.2,'url(#ga)',big?.8:.55)+C(a[0],y,r,'url(#gb)'):C(a[0],y,r*1.2,big?'url(#bo)':'url(#si)'))});return {b,p,d:garland(w,D,{}).d}})();
 pts=D?G.p:[];const L=Math.min(190,w*.3),svg=G.b+fir(w+10,-6,172,L,c,q,{dr:-.03,nl:11*k})+fir(w+8,8,150,L*.45,c,q,{dr:-.05,nl:9*k})+fir(-10,-6,8,L*.72,c,q,{dr:.05,nl:10*k})+fir(-9,8,34,L*.34,c,q,{dr:.05,nl:8.5*k})+ball(w-L*.46,42*k,9*k,'b1',12,m)+ball(w-L*.74,30*k,6*k,'b2',10,m)+ball(L*.28,34*k,7*k,D?'b2':'b1',10,m);
 box.style.backgroundImage=uri(w,120,svg,G.d+ballD('b1',['#f0a1b6','#a92e58','#6d1433','#350716'])+ballD('b2',D?['#fff0cf','#f3ab45','#b7661a','#5c2d08']:['#ffffff','#dddae4','#a5a0b0','#777283']))}
/* снег и мерцание: шесть секунд, затем замирает; прокрутка и скрытая страница останавливают сразу */
function play(){if(document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('canvas'),w=box.offsetWidth,h=120,dp=Math.min(2,devicePixelRatio||1);c.width=w*dp;c.height=h*dp;box.appendChild(c);const x=c.getContext('2d'),D=dark(),P=[];for(let i=0;i<Math.min(70,w/11);i++){const z=Math.random();P.push([Math.random()*w,Math.random()*h,1+z*1.6,10+z*24,Math.random()*6,.3+z*.5])}
 let t0=0,pt=0,on=1;const stop=()=>{on=0;c.style.transition='opacity .5s';c.style.opacity=0;setTimeout(()=>c.remove(),600)};addEventListener('scroll',stop,{once:true,passive:true});document.addEventListener('visibilitychange',stop,{once:true});
 requestAnimationFrame(function go(t){if(!on)return;if(!t0)t0=pt=t;const k=(t-t0)/6000,e=k<.75?1:Math.max(0,(1-k)*4),dt=Math.min(.05,(t-pt)/1000)*e;pt=t;x.clearRect(0,0,c.width,c.height);
  pts.forEach((p,i)=>{const s=Math.sin(t/520+i*2.4);if(s>0){const r=p[2]*6*dp,g=x.createRadialGradient(p[0]*dp,p[1]*dp,0,p[0]*dp,p[1]*dp,r);g.addColorStop(0,'rgba(255,214,140,'+.8*s*s*e+')');g.addColorStop(1,'rgba(255,138,31,0)');x.fillStyle=g;x.fillRect(p[0]*dp-r,p[1]*dp-r,2*r,2*r)}});
  x.fillStyle=D?'#fff':'#aaa6ba';P.forEach(p=>{p[1]+=p[3]*dt;if(p[1]>h){p[1]=-4;p[0]=Math.random()*w}x.globalAlpha=p[5]*Math.min(1,(h-p[1])/50)*(.4+.6*e);x.beginPath();x.arc((p[0]+Math.sin(t/900+p[4])*6)*dp,p[1]*dp,p[2]*dp*.8,0,7);x.fill()});x.globalAlpha=1;if(k<1)requestAnimationFrame(go)})}
draw();setTimeout(play,600);addEventListener('resize',()=>{if(box.offsetWidth!==W)draw()});new MutationObserver(draw).observe(DE,{attributes:true,attributeFilter:['data-theme']})})();
