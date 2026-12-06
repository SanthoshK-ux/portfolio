/* Certificates: edit the C array to add every certificate. */
// Certificates: add every certificate as [name, provider, type] in this list
var C=[["GenAI Powered Data Analytics Job Simulation","Tata Group (Forage)","Job simulation"],["Machine Learning using Python","SimpliLearn","Course"],["Data Labelling Job Simulation","Forage","Job simulation"],["Career Edge – Employability Skills (IT)","TCS iON","Course"],["Networking and Technology Workshops","Cisco Networking Academy","Workshop"]];
var oldg=document.querySelector('#certs>.grid:not(#cg)');if(oldg)oldg.remove();
var cg=document.getElementById('cg'),cs=document.getElementById('cs'),cf=document.getElementById('cf'),cm=document.getElementById('cm'),ty='All',showAll=false;
function tilt(c){if(reduce)return;c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform='rotateY('+x*14+'deg) rotateX('+-y*14+'deg) translateZ(8px)';c.style.setProperty('--gx',(x+.5)*100+'%');c.style.setProperty('--gy',(y+.5)*100+'%')});c.addEventListener('pointerleave',function(){c.style.transform=''})}
function rc(){var q=cs.value.toLowerCase(),l=C.filter(function(x){return(ty=='All'||x[2]==ty)&&(x[0]+' '+x[1]).toLowerCase().indexOf(q)>-1});
document.getElementById('cc').textContent='('+C.length+')';
cg.innerHTML='';(showAll?l:l.slice(0,9)).forEach(function(x){var d=document.createElement('div');d.className='t';d.innerHTML='<p><b>'+x[0]+'</b></p><p class="sub">'+x[1]+'</p><div class="chips"><span>'+x[2]+'</span></div>';cg.appendChild(d);tilt(d)});
cm.style.display=l.length>9?'':'none';cm.textContent=showAll?'Show fewer':'Show all '+l.length}
['All'].concat(C.map(function(x){return x[2]}).filter(function(v,i,a){return a.indexOf(v)==i})).forEach(function(n,i){var b=document.createElement('button');b.type='button';b.className='btn'+(i?'':' on');b.textContent=n;b.onclick=function(){ty=n;[].forEach.call(cf.children,function(c){c.classList.remove('on')});b.classList.add('on');rc()};cf.appendChild(b)});
cs.oninput=rc;cm.onclick=function(){showAll=!showAll;rc()};rc();
document.querySelectorAll('[data-n="5"]').forEach(function(e){e.dataset.n=C.length});
