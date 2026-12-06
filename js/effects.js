/* Typewriter, cursor glow, magnetic buttons, preloader, back to top, hero photo parallax. Loaded last. */
// Typewriter, glow, magnetic buttons, preloader, back to top
var tw=document.getElementById('tw'),RL=['AI & ML Engineer','Data Analyst','Data Scientist'],ri=0,ci=0,dl=false;
if(!reduce)(function ty(){var w=RL[ri];ci+=dl?-1:1;tw.textContent=w.slice(0,ci);var d=dl?35:75;if(!dl&&ci==w.length){dl=true;d=1400}else if(dl&&ci==0){dl=false;ri=(ri+1)%RL.length;d=300}setTimeout(ty,d)})();
var gl=document.getElementById('gl');
addEventListener('pointermove',function(e){if(e.pointerType!='mouse')return;gl.style.opacity=1;gl.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
if(!reduce)document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r2=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r2.left)/r2.width-.5)*10+'px,'+((e.clientY-r2.top)/r2.height-.5)*10+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
setTimeout(function(){document.getElementById('pre').classList.add('x')},reduce?0:1100);
var tp=document.getElementById('tp');
addEventListener('scroll',function(){tp.classList.toggle('v',scrollY>600)},{passive:true});
tp.onclick=function(){closeS();scrollTo({top:0,behavior:reduce?'auto':'smooth'})};
// 3D photo parallax in hero
var phx=document.querySelector('.ph');
if(!reduce&&phx)document.getElementById('hero').addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;phx.style.transform='perspective(700px) rotateY('+x*28+'deg) rotateX('+-y*28+'deg)'});
