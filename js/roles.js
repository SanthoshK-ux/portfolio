/* Role-based views: hero, about, skills, sphere, projects and resume links follow the selected role. Loaded last. */
(function(){
var R=DATA.roles,K=['ai','ds','da','fs'],cur='ai',cat='All',$=function(i){return document.getElementById(i)};
var GH=DATA.profile.gh+'/';
function words(r){var w=[];r.skills.forEach(function(g){g[1].replace(/\([^)]*\)/g,'').split(',').forEach(function(x){x=x.trim();if(x&&w.indexOf(x)<0)w.push(x)})});return w.slice(0,30)}
function snap(r){var s=r.snap,h='<p><b>'+s.t+'</b> <span class="sub">'+s.s+'</span></p>';
h+='<div class="kp">'+s.k.map(function(k){return '<div><strong>'+k[0]+'</strong><span>'+k[1]+'</span></div>'}).join('')+'</div>';
if(s.b)h+=s.b.map(function(b){return '<div class="bar"><span style="width:7.6rem">'+b[0]+'</span><i style="width:'+Math.max(b[1],3)+'%"></i>'+b[1]+'%</div>'}).join('');
if(s.n)h+='<p class="sub" style="font-size:.92rem;margin-top:.6rem">'+s.n+'</p>';
$('snap').innerHTML=h}
function skills(r){var g=$('sk');g.innerHTML=r.skills.map(function(s){return '<button class="flip" type="button"><div class="fi"><div class="ff"><h3>'+s[0]+'</h3><small>Hover or tap to flip</small></div><div class="fb">'+s[1]+'</div></div></button>'}).join('');
[].forEach.call(g.children,function(f){f.onclick=function(){f.classList.toggle('on')}})}
function projects(k){var r=R[k];
var L=DATA.projects.map(function(p,i){var j=r.feat.indexOf(p.id);return [j>-1?j:50+i,p]}).sort(function(a,b){return a[0]-b[0]});
DATA.projects.forEach(function(p){if(p.pin==null)return;for(var i=0;i<L.length;i++)if(L[i][1]===p){L.splice(p.pin,0,L.splice(i,1)[0]);break}});
$('pgrid').innerHTML=L.map(function(x){var p=x[1],f=r.feat.indexOf(p.id)>-1,bl=p.bul[k]||p.bul.def;
return '<article class="t card" data-id="'+p.id+'" data-cats="'+p.cats.join('|')+'"><h3>'+p.name+(f?'<span class="badge">Featured</span>':'')+'</h3><div class="tag">'+(p.stack[k]||p.stack.def)+'</div><ul>'+bl.map(function(b){return '<li>'+b+'</li>'}).join('')+'</ul>'
+(p.kp?'<div class="out"><div class="kp">'+p.kp.map(function(q){return '<div><strong>'+q[0]+'</strong><span>'+q[1]+'</span></div>'}).join('')+'</div></div>':'')
+'<small class="sub" style="margin-top:.8rem">Click the card for details</small><a href="'+GH+p.repo+'" target="_blank" rel="noopener">View on GitHub</a>'
+(p.live?'<a href="'+p.live+'" target="_blank" rel="noopener">Try Live App</a>':'')+'</article>'}).join('');
bindProjectCards();filter()}
function filter(){var pc=document.querySelectorAll('#pgrid .card');pc.forEach(function(c){c.style.display=(cat=='All'||c.dataset.cats.split('|').indexOf(cat)>-1)?'':'none'});if(pc[0])pc[0].parentNode.scrollLeft=0}
window.setRole=function(k){if(!R[k])return;cur=k;var r=R[k];
[].forEach.call($('rs').children,function(b){b.classList.toggle('on',b.dataset.k==k)});
RL=r.titles;ri=0;ci=0;dl=false;$('tw').textContent=r.titles[0];
document.querySelector('.hero-t .lead').textContent=r.lead;$('abt').textContent=r.summary;$('opn').textContent=r.open;
snap(r);skills(r);setSphere(words(r));projects(k);
document.querySelectorAll('.dlr').forEach(function(a){a.href='assets/resumes/'+r.resume;a.setAttribute('download',r.resume)});
var rp=$('rpg');if(rp)rp.href='resume.html?role='+k;
var hm=document.querySelector('a.btn.p[href^="mailto"]');if(hm)hm.href='mailto:'+DATA.profile.email+'?subject='+encodeURIComponent('Opportunity: '+r.label);
document.title='Santhosh K | '+r.label;
try{localStorage.setItem('role',k)}catch(e){}
try{history.replaceState(null,'','?role='+k+location.hash)}catch(e){}};
K.forEach(function(k){var b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=R[k].short;b.onclick=function(){setRole(k)};$('rs').appendChild(b)});
['All','AI & ML','Data & BI','Backend','Web'].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.className='btn'+(i?'':' on');b.textContent=n;
b.onclick=function(){cat=n;[].forEach.call($('pf').children,function(c){c.classList.remove('on')});b.classList.add('on');filter()};$('pf').appendChild(b)});
var q=null,s=null;try{q=new URLSearchParams(location.search).get('role')}catch(e){}try{s=localStorage.getItem('role')}catch(e){}
setRole(R[q]?q:R[s]?s:'ai');
})();
