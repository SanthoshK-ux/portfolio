/* Contact form (opens email app), copy email, live local time. */
document.getElementById('sd').onclick=function(){var n=document.getElementById('fn').value,e=document.getElementById('fe').value,m=document.getElementById('fm').value;location.href='mailto:santhoshsudha128@gmail.com?subject='+encodeURIComponent('Portfolio message from '+(n||'a visitor'))+'&body='+encodeURIComponent(m)+'%0A%0A'+encodeURIComponent(n+(e?' ('+e+')':''))};
// Live local time
try{var ck=document.createElement('p');ck.className='sub';document.querySelector('#contact>h2').after(ck);
(function tk(){ck.textContent='Local time in Rajapalayam: '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST';setTimeout(tk,30000)})()}catch(e){}
// Copy email
document.getElementById('cp').onclick=function(){var t=document.getElementById('toast'),m='santhoshsudha128@gmail.com';
function ok(){t.style.opacity=1;setTimeout(function(){t.style.opacity=0},1800)}
try{navigator.clipboard.writeText(m).then(ok,function(){t.textContent=m;ok()})}catch(e){t.textContent=m;ok()}};
