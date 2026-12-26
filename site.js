(function(){var k='tyagai-lang',s=null;try{s=localStorage.getItem(k)}catch(e){}
var H=document.documentElement,tb=document.querySelector('.th'),mc=document.querySelector('meta[name=theme-color]');function ap(){var l=H.getAttribute('data-theme')==='light';if(mc)mc.content=l?'#f3f2f4':'#000000'}ap();
if(tb)tb.addEventListener('click',function(){var l=H.getAttribute('data-theme')==='light';if(l)H.removeAttribute('data-theme');else H.setAttribute('data-theme','light');try{localStorage.setItem('tyagai-theme',l?'dark':'light')}catch(e){}ap()});
document.addEventListener('click',function(ev){var d=document.querySelector('.lg');if(d&&d.open&&!d.contains(ev.target))d.open=false});
document.querySelectorAll('.lg a').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem(k,a.getAttribute('data-l'))}catch(e){}})});
if(document.documentElement.hasAttribute('data-root')&&!s){var have=["ru", "es", "de", "fr", "pt", "it", "tr", "ja", "zh", "kk"],n=(navigator.languages||[navigator.language||'']);for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(c==='en')break;if(have.indexOf(c)>=0){location.replace('/'+c+'/');break}}}
/* движение: блоки проявляются при прокрутке, телефоны первого экрана уходят с разной скоростью, в разделе «как это работает» экраны сменяются на закреплённом телефоне */
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,IO='IntersectionObserver' in window;
var io=IO&&!rm?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -7% 0px',threshold:.06}):null;
document.querySelectorAll('.rv').forEach(function(el){if(io)io.observe(el);else el.classList.add('in')});
requestAnimationFrame(function(){requestAnimationFrame(function(){H.classList.add('on')})});
var hv=document.querySelector('.hv'),tk=false,fine=!!(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches),scd=null;function sc(){tk=false;var y=window.pageYOffset||0,d=y>8;if(d!==scd){scd=d;H.classList.toggle('sc',d)}if(hv&&fine&&!rm&&y<1600){hv.style.setProperty('--p1',(-y*.05).toFixed(1)+'px');hv.style.setProperty('--p2',(-y*.14).toFixed(1)+'px')}}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
var ps=[].slice.call(document.querySelectorAll('.pst')),pi=[].slice.call(document.querySelectorAll('.pi'));function act(i){ps.forEach(function(e,q){e.classList.toggle('on',q===i)});pi.forEach(function(e,q){e.classList.toggle('on',q===i)})}
if(ps.length){act(0);if(IO){var po=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)act(ps.indexOf(e.target))})},{rootMargin:'-46% 0px -46% 0px'});ps.forEach(function(e){po.observe(e)})}}
/* кольцо повторов: живая полоса. Повтор длится 3,2 с: выдох на усилии, затем вдох; цвет перетекает, как в приложении */
var rd=document.querySelector('.rdemo');if(rd){var NS='http://www.w3.org/2000/svg',g=rd.querySelector('.rg'),num=rd.querySelector('.rn'),lab=rd.querySelector('.rlab'),N=10,F=[];
 for(var q=0;q<N;q++){var a0=-Math.PI/2+q*2*Math.PI/N+.075,a1=-Math.PI/2+(q+1)*2*Math.PI/N-.075,P=function(a){return (50+41*Math.cos(a)).toFixed(2)+' '+(50+41*Math.sin(a)).toFixed(2)},d='M'+P(a0)+'A41 41 0 0 1 '+P(a1);
  [0,1].forEach(function(f){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('pathLength','1');if(f){p.style.strokeDasharray='1 1';p.style.strokeDashoffset=1;F.push(p)}else p.setAttribute('class','b');g.appendChild(p)})}
 var T=3200,t0=null,run=false,last=-1,lb='';
 function fr(ts){if(!run)return;if(t0===null)t0=ts;var x=((ts-t0)/T)%N,c=Math.floor(x),f=x-c;if(c!==last){for(var q=0;q<N;q++)F[q].style.strokeDashoffset=q<c?0:1;num.textContent=c+1;num.setAttribute('font-size',c>=9?38:50);last=c}F[c].style.strokeDashoffset=1-f;var b=f<.42?'out':'in';if(b!==lb){lb=b;rd.setAttribute('data-b',b);lab.textContent=lab.getAttribute('data-'+b)}requestAnimationFrame(fr)}
 function fit(){lab.style.fontSize='';var cur=lab.textContent,m=0;['in','out'].forEach(function(k){lab.textContent=lab.getAttribute('data-'+k);m=Math.max(m,lab.scrollWidth)});lab.textContent=cur;var c=lab.clientWidth;if(m>c&&c>0)lab.style.fontSize=(parseFloat(getComputedStyle(lab).fontSize)*c/m*.96).toFixed(1)+'px'}
 fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('resize',fit);
 if(rm||!IO){for(var q=0;q<3;q++)F[q].style.strokeDashoffset=0;num.textContent=4}
 else new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!run){run=true;t0=null;last=-1;requestAnimationFrame(fr)}}else run=false})},{threshold:.25}).observe(rd)}
/* защита от копирования */
function free(t){return t&&t.closest&&t.closest('a[href^="mailto:"],input,textarea,select')}
['contextmenu','dragstart','copy','cut','selectstart'].forEach(function(n){document.addEventListener(n,function(ev){if(!free(ev.target))ev.preventDefault()})});
document.addEventListener('keydown',function(ev){var k=(ev.key||'').toLowerCase();if(free(ev.target))return;if((ev.ctrlKey||ev.metaKey)&&('sucapx'.indexOf(k)>=0&&k.length===1))ev.preventDefault()});
})();
