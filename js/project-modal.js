/* Project detail window: own colours per project, 3D entrance, mouse tilt. Cards are rendered by roles.js. */
var md=document.getElementById('md'),mb=document.getElementById('mb'),mc=document.getElementById('mc'),last=null;
function openP(c){var p=DATA.projects.filter(function(x){return x.id==c.dataset.id})[0],t=p.th;last=c;
mb.style.setProperty('--g','linear-gradient(135deg,'+t[0]+','+t[1]+' 70%,'+t[0]+')');mb.style.setProperty('--pa',t[2]);mb.style.setProperty('--r',t[3]);
var h='<span class="sh"></span><span class="sh sh2"></span><div class="cb"><div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
[].forEach.call(c.children,function(n){if(n.tagName!='A'&&n.tagName!='SMALL')h+=n.outerHTML});
h+='<div class="chips">'+p.chips.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>'+[].map.call(c.querySelectorAll('a'),function(a){return a.outerHTML.replace('<a ','<a style="margin-right:.6rem" ')}).join('');
mc.innerHTML=h;mb.scrollTop=0;mb.style.transform='';md.hidden=false;document.body.style.overflow='hidden';document.getElementById('mx').focus()}
function closeP(){md.hidden=true;if(sl.hidden)document.body.style.overflow='';if(last)last.focus()}
function bindProjectCards(){document.querySelectorAll('#projects .card').forEach(function(c){c.tabIndex=0;c.setAttribute('role','button');
c.onclick=function(e){if(e.target.closest('a'))return;openP(c)};
c.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();openP(c)}};tilt(c)})}
md.onclick=function(e){if(e.target==md)closeP()};document.getElementById('mx').onclick=closeP;
addEventListener('keydown',function(e){if(e.key=='Escape'&&!md.hidden)closeP()});
md.addEventListener('pointermove',function(e){if(reduce)return;var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;mb.style.transform='perspective(1200px) rotateY('+x*10+'deg) rotateX('+-y*8+'deg)'});
