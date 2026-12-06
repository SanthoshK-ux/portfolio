/* Slide panels: every nav section opens as its own 3D panel. Also the About photo card. */
// Every section opens as a slide panel (sections are moved in, so all features keep working)
var sl=document.getElementById('sl'),sc=document.getElementById('sc'),placed=[];
var MAP={hire:['hire'],about:['hire','about'],skills:['skills'],services:['services'],projects:['projects'],ai:['ai'],experience:['experience','certs'],certs:['certs'],contact:['contact']};
function closeS(){placed.forEach(function(a){a[1].parentNode.replaceChild(a[0],a[1])});placed=[];sl.hidden=true;document.body.style.overflow='';
[].forEach.call(document.querySelectorAll('#nv a'),function(l){l.classList.remove('on')})}
function openS(k){closeS();var spn=document.getElementById('sp');spn.style.setProperty('--a',getComputedStyle(document.getElementById(k)).getPropertyValue('--a'));spn.setAttribute('data-k',k=='certs'?'experience':k=='hire'?'about':k);MAP[k].forEach(function(id){var e=document.getElementById(id),ph=document.createComment(id);e.parentNode.insertBefore(ph,e);sc.appendChild(e);placed.push([e,ph])});
[].forEach.call(document.querySelectorAll('#nv a'),function(l){l.classList.toggle('on',l.getAttribute('href')=='#'+k)});
document.getElementById('sp').scrollTop=0;sl.hidden=false;document.body.style.overflow='hidden';document.getElementById('sx').focus()}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var k=a.getAttribute('href').slice(1);
if(MAP[k]){e.preventDefault();openS(k)}else if(k=='hero')closeS()});
document.getElementById('sx').onclick=closeS;sl.onclick=function(e){if(e.target==sl)closeS()};
addEventListener('keydown',function(e){if(e.key=='Escape'&&!sl.hidden&&md.hidden&&kp.hidden)closeS()});
var hp=document.querySelector('.ph img');
if(hp){var ap=document.createElement('div');ap.className='t ap';ap.innerHTML='<img alt="Portrait of Santhosh K"><p><b>Santhosh K</b></p><p class="sub">AI & ML · Data Analyst</p>';ap.querySelector('img').src=hp.src;document.querySelector('#about>h2').after(ap);tilt(ap)}
