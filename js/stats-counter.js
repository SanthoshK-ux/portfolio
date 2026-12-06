/* Viewport-triggered animated numbers. */
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
var el=e.target,t=parseFloat(el.dataset.n),sf=el.dataset.s||'',d=t%1?1:0,st=performance.now();
(function f(n){var p=reduce?1:Math.min((n-st)/1200,1);el.textContent=(t*p).toFixed(d)+(p==1?sf:'');if(p<1)requestAnimationFrame(f)})(st)})},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(e){co.observe(e)});
