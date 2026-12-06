/* Draggable 3D skill sphere. */
// 3D skill sphere (drag to spin)
(function(){var el=document.getElementById('sph');if(!el)return;
var W=['Python','SQL','Java','TypeScript','HTML','Machine Learning','NLP','TF-IDF','Sentence-Transformers','LLM APIs','Gemini','OpenAI','Power BI','Tableau','Excel','DAX','Power Query','FastAPI','REST APIs','SQLite','MySQL','Firebase','Cloud Firestore','Git','GitHub','EDA','Statistics','Data Cleaning','Dashboards','KPI Tracking'],n=W.length,pts=[],nodes=[];
W.forEach(function(t,i){var y=1-i/(n-1)*2,rd=Math.sqrt(1-y*y),th=i*2.399963;pts.push([Math.cos(th)*rd,y,Math.sin(th)*rd]);var d=document.createElement('span');d.className='w';d.textContent=t;el.appendChild(d);nodes.push(d)});
var ax=.002,ay=.006,drag=false,lx=0,ly=0;
el.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;ly=e.clientY;el.setPointerCapture(e.pointerId);el.style.cursor='grabbing'});
el.addEventListener('pointermove',function(e){if(drag){ay=(e.clientX-lx)*.0009;ax=-(e.clientY-ly)*.0009;lx=e.clientX;ly=e.clientY}});
el.addEventListener('pointerup',function(){drag=false;el.style.cursor='grab'});
function f(){var R=el.clientWidth*.4,ca=Math.cos(ax),sa=Math.sin(ax),cb=Math.cos(ay),sb=Math.sin(ay);
pts.forEach(function(p,i){var y1=p[1]*ca-p[2]*sa,z1=p[1]*sa+p[2]*ca,x2=p[0]*cb+z1*sb,z2=-p[0]*sb+z1*cb;p[0]=x2;p[1]=y1;p[2]=z2;var k=(z2+1)/2,nd=nodes[i];
nd.style.transform='translate(-50%,-50%) translate3d('+x2*R+'px,'+y1*R+'px,'+z2*R+'px) scale('+(.7+.5*k)+')';nd.style.opacity=.3+.7*k;nd.style.zIndex=Math.round(z2*100)+100});
if(!drag){ax+=(.002-ax)*.03;ay+=(.006-ay)*.03}
if(!reduce)requestAnimationFrame(f)}
f()})();
