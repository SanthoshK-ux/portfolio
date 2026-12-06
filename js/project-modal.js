/* Project detail window (own colours and 3D scene tint per project), project filters, window tilt. */
// Project detail modal: each project has its own design and 3D scene colours
var P=[
{g:'linear-gradient(135deg,#f7f9ff,#dde7ff 70%,#f7f9ff)',a:'#2f5fd0',b:0xa9c0ff,r:'50%',f:['ATS-style scoring', 'Semantic job matching', 'Skill-gap detection', 'NLP processing', 'AI-generated feedback', 'Interview questions']},
{g:'linear-gradient(135deg,#f6f8fb,#d9e3f1 70%,#f6f8fb)',a:'#24527a',b:0x9fb8d6,r:'12%',f:['KPI tracking', 'Attrition analysis', 'Workforce analysis', 'Interactive slicers', 'DAX measures', 'Data cleaning']},
{g:'linear-gradient(135deg,#f4fbff,#d4ecfa 70%,#f4fbff)',a:'#0f7aa8',b:0x9fd3ee,r:'50%',f:['Real-time data', 'REST API integration', 'JSON parsing', 'Error handling']},
{g:'linear-gradient(135deg,#fbf6f8,#efd9e1 70%,#fbf6f8)',a:'#a3405f',b:0xe0a5b8,r:'0%',f:['Churn rates', 'Customer demographics', 'Tenure analysis', 'Churn factors']},
{g:'linear-gradient(135deg,#f4fbf7,#d5eede 70%,#f4fbf7)',a:'#1f7a55',b:0x9ed7bb,r:'30%',f:['Sales and profit', 'Profit margin', 'City-wise sales', 'Monthly trends', 'Top-selling products']},
{g:'linear-gradient(135deg,#f5f8fa,#dbe5ea 70%,#f5f8fa)',a:'#2d6a7a',b:0xa4c9d3,r:'8%',f:['FastAPI', 'REST APIs', 'SQLite', 'Input validation', 'Duplicate email handling']},
{g:'linear-gradient(135deg,#f9f6fd,#e5dbf5 70%,#f9f6fd)',a:'#6d45b5',b:0xc9b4ee,r:'50%',f:['AI journaling', 'Firebase Authentication', 'Cloud Firestore', 'TypeScript']}];
var md=document.getElementById('md'),mb=document.getElementById('mb'),mc=document.getElementById('mc'),last=null;
function openP(i,c){var p=P[i];last=c;
mb.style.setProperty('--g',p.g);mb.style.setProperty('--pa',p.a);mb.style.setProperty('--r',p.r);
var h='<span class="sh"></span><span class="sh sh2"></span><div class="cb"><div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
[].forEach.call(c.children,function(n){if(n.tagName!='A'&&n.tagName!='SMALL')h+=n.outerHTML});
h+='<div class="chips">'+p.f.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>'+c.querySelector('a').outerHTML;
mc.innerHTML=h;mb.scrollTop=0;mb.style.transform='';md.hidden=false;document.body.style.overflow='hidden';
if(window.setScene)setScene(parseInt(p.a.slice(1),16),p.b);document.getElementById('mx').focus()}
function closeP(){md.hidden=true;if(sl.hidden)document.body.style.overflow='';if(window.setScene)setScene(0x9db3d8,0xe3b95a);if(last)last.focus()}
document.querySelectorAll('#projects .card').forEach(function(c,i){c.tabIndex=0;c.setAttribute('role','button');
c.querySelector('a').insertAdjacentHTML('beforebegin','<small class="sub" style="margin-top:.8rem">Click the card for details</small>');
c.onclick=function(e){if(e.target.closest('a'))return;openP(i,c)};
c.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();openP(i,c)}}});
md.onclick=function(e){if(e.target==md)closeP()};document.getElementById('mx').onclick=closeP;
addEventListener('keydown',function(e){if(e.key=='Escape'&&!md.hidden)closeP()});
// Project filters
var CT=[['AI & ML','Python'],['Power BI'],['Python'],['Power BI'],['Power BI'],['Backend','Python'],['AI & ML','Backend']],pf=document.getElementById('pf'),pcs=document.querySelectorAll('#projects .card');
['All','AI & ML','Power BI','Backend','Python'].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.className='btn'+(i?'':' on');b.textContent=n;b.onclick=function(){[].forEach.call(pf.children,function(c){c.classList.remove('on')});b.classList.add('on');pcs.forEach(function(c,k){c.style.display=(n=='All'||CT[k].indexOf(n)>-1)?'':'none'});pcs[0].parentNode.scrollLeft=0};pf.appendChild(b)});

md.addEventListener('pointermove',function(e){if(reduce)return;var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;mb.style.transform='perspective(1200px) rotateY('+x*10+'deg) rotateX('+-y*8+'deg)'});
