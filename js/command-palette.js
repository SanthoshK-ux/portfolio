/* Command palette (Ctrl or Cmd + K). */
// Command palette (Ctrl or Cmd + K)
var kp=document.getElementById('kp'),pi=document.getElementById('pi'),pl=document.getElementById('pl'),sel=0,cur2=[];
function cmds(){function o(k){return function(){openS(k)}}function w(u){return function(){window.open(u,'_blank','noopener')}}
return [['About me',o('about')],['Skills',o('skills')],['Services',o('services')],['Projects',o('projects')],['AI and ML',o('ai')],['Experience and certificates',o('experience')],['Contact',o('contact')],['Download resume',function(){document.querySelector('.dlr').click()}],['Copy email',function(){document.getElementById('cp').click()}],['Open GitHub',w('https://github.com/SanthoshK-ux')],['Open LinkedIn',w('https://linkedin.com/in/santhosh-k-19a657343')],['Toggle theme',function(){document.getElementById('th').click()}]].concat(['ai','ds','da','fs'].map(function(k){return ['View as '+DATA.roles[k].label,function(){setRole(k)}]}))}
function rk(){var q=pi.value.toLowerCase();cur2=cmds().filter(function(x){return x[0].toLowerCase().indexOf(q)>-1});if(sel>=cur2.length)sel=0;pl.innerHTML='';
cur2.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.className=(i==sel?'on ':'')+'command-item';b.innerHTML='<span class="command-icon" aria-hidden="true">'+(x[0].indexOf('View as')===0?'↗':'⌁')+'</span><span class="command-label">'+x[0]+'</span><span class="command-enter" aria-hidden="true">↵</span>';b.onclick=function(){closeK();x[1]()};pl.appendChild(b)})
if(!cur2.length){pl.innerHTML='<p class="command-empty">No matching commands</p>'}}
function openK(){kp.hidden=false;pi.value='';sel=0;rk();pi.focus();if(window.matchMedia('(pointer: fine)').matches)setTimeout(function(){pi.select()},0)}
function closeK(){kp.hidden=true}
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();kp.hidden?openK():closeK()}
else if(!kp.hidden){if(e.key=='Escape')closeK();else if(e.key=='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,cur2.length-1);rk()}else if(e.key=='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);rk()}else if(e.key=='Enter'&&cur2[sel]){closeK();cur2[sel][1]()}}});
pi.oninput=function(){sel=0;rk()};kp.onclick=function(e){if(e.target==kp)closeK()};document.getElementById('kb').onclick=openK;
