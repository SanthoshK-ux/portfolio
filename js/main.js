/* Core: shared state, 3D tilt, reveal, scroll spy, theme, progress bar. Loaded first. */
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(prefers-color-scheme: dark)').matches&&!document.documentElement.dataset.theme)document.documentElement.dataset.theme='dark';
function tilt(c){if(reduce)return;c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform='rotateY('+x*14+'deg) rotateX('+-y*14+'deg) translateZ(8px)';c.style.setProperty('--gx',(x+.5)*100+'%');c.style.setProperty('--gy',(y+.5)*100+'%')});c.addEventListener('pointerleave',function(){c.style.transform=''})}
// 3D tilt with glare on every panel
document.querySelectorAll('.t').forEach(tilt);
// Tap to flip skill cards
document.querySelectorAll('.flip').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('on')})});
// Reveal, count-up
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in')})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(e,i){e.style.transitionDelay=(i%4)*70+'ms';io.observe(e)});
// Scroll spy
var links=[].slice.call(document.querySelectorAll('#nv a'));
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('header[id],section[id]').forEach(function(e){so.observe(e)});
var themeIcon=document.getElementById('theme-icon');if(themeIcon)themeIcon.textContent=(document.documentElement.dataset.theme=='dark')?'☾':'☀';
document.getElementById('th').onclick=function(){var d=document.documentElement,cur=d.dataset.theme||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');d.dataset.theme=cur=='dark'?'light':'dark';document.getElementById('theme-icon').textContent=d.dataset.theme=='dark'?'☾':'☀'};
addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;document.getElementById('pg').style.width=(m>0?scrollY/m*100:0)+'%'},{passive:true});
