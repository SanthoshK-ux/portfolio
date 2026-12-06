/* Three.js background: lit steel and gold objects, pearls, moon orbit. Exposes window.setScene(a,b). */
// Page-wide 3D scene: real lighting on gold and pearl objects
try{
var r=new THREE.WebGLRenderer({canvas:document.getElementById('c'),alpha:true,antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
var s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,80);cam.position.z=9;
// studio reflection map (warm softboxes) so the metal catches light
var ec=document.createElement('canvas');ec.width=ec.height=128;var cx=ec.getContext('2d'),gr=cx.createLinearGradient(0,0,0,128);
gr.addColorStop(0,'#ffffff');gr.addColorStop(.45,'#c9d6ee');gr.addColorStop(.75,'#4c6598');gr.addColorStop(1,'#101a30');
cx.fillStyle=gr;cx.fillRect(0,0,128,128);cx.fillStyle='rgba(255,255,255,.95)';cx.fillRect(20,20,40,18);cx.fillRect(80,50,30,12);
var env=new THREE.CubeTexture([ec,ec,ec,ec,ec,ec]);env.needsUpdate=true;env.encoding=THREE.sRGBEncoding;
var gold=new THREE.MeshStandardMaterial({color:0x9db3d8,metalness:1,roughness:.25,envMap:env,envMapIntensity:1.3});
var rose=gold.clone();rose.color.setHex(0xe3b95a);
var pearl=new THREE.MeshPhysicalMaterial({color:0xfffaf0,metalness:.1,roughness:.18,clearcoat:1,clearcoatRoughness:.1,envMap:env,envMapIntensity:.9});
s.add(new THREE.AmbientLight(0xeaf0ff,.5));
var key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(4,5,7);s.add(key);
var fill=new THREE.PointLight(0xffffff,1.1,40);fill.position.set(-6,-2,6);s.add(fill);
var rim=new THREE.PointLight(0xffd27a,.9,30);rim.position.set(0,-5,-4);s.add(rim);
var R=new THREE.Group(),Lg=new THREE.Group();s.add(R,Lg);
var knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.15,.36,220,36,2,3),gold);
var ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.05,24,160),rose),ring2=new THREE.Mesh(new THREE.TorusGeometry(1.7,.04,24,160),rose);
ring.rotation.x=1.2;ring2.rotation.y=1;R.add(knot,ring,ring2);
var ico=new THREE.Mesh(new THREE.IcosahedronGeometry(1.15,0),gold);Lg.add(ico);
var ring3=new THREE.Mesh(new THREE.TorusGeometry(1.9,.035,20,140),rose);ring3.rotation.x=1.9;Lg.add(ring3);
var moon=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),pearl);moon.scale.setScalar(.2);Lg.add(moon);
var fl=[],sg=new THREE.SphereGeometry(1,32,24),og=new THREE.OctahedronGeometry(1);
function add(geo,mat,a){var m=new THREE.Mesh(geo,mat);m.position.set(a[0],a[1],a[2]);m.scale.setScalar(a[3]);s.add(m);fl.push({m:m,b:a[1],p:Math.random()*6,sp:.4+Math.random()*.6})}
[[-2.6,2.4,-1,.32],[2.2,-2.6,-1,.26],[-1.2,-3,.5,.2],[5.4,2.2,-2,.4],[-5.6,-2.2,-1,.3],[1.4,3.2,-2,.18]].forEach(function(a){add(sg,pearl,a)});
[[-3.4,-.2,-2,.3],[3,.8,-3,.25],[.6,-3.4,-1,.22],[-5.8,3,-3,.34],[5.8,-3.2,-2,.28],[-.8,3.8,-3,.2]].forEach(function(a){add(og,gold,a)});
var n=500,pos=new Float32Array(n*3);for(var i=0;i<n*3;i++)pos[i]=(Math.random()-.5)*(i%3==2?24:30);
var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
var dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0x6f8fc8,size:.06,transparent:true,opacity:.75}));s.add(dust);
window.setScene=function(a,b){gold.color.setHex(a);rose.color.setHex(b);dust.material.color.setHex(a)};
var mx=0,my=0,sy=0,W=innerWidth;
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){var w=innerWidth,h=innerHeight;W=w;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
size();addEventListener('resize',size);
var tm=0;
function loop(){tm+=.01;
var max=Math.max(1,document.documentElement.scrollHeight-innerHeight);sy+=(scrollY/max-sy)*.06;
var wide=W>760,sc=wide?1:.6;
R.position.set(wide?4.3*Math.cos(sy*Math.PI*3):0,(wide?0:3.2)+Math.sin(sy*Math.PI*2)*1.2,0);R.scale.setScalar(sc);
Lg.position.set(wide?-4.6*Math.cos(sy*Math.PI*3):0,(wide?.2:-3.2)-sy*1.5,0);Lg.scale.setScalar(sc);
knot.rotation.x=tm*.5+sy*5;knot.rotation.y=tm*.7;ring.rotation.z=tm*.4;ring2.rotation.x=tm*.3;
ico.rotation.y=tm*.5;ico.rotation.x=tm*.3+sy*4;ring3.rotation.z=tm*.5;moon.position.set(Math.cos(tm*2)*1.9,Math.sin(tm*1.3)*.5,Math.sin(tm*2)*1.9);
fl.forEach(function(f){f.m.position.y=f.b+Math.sin(tm*f.sp*3+f.p)*.25;f.m.rotation.y+=.01});
key.position.set(4*Math.cos(tm*.5)+mx*8,5-my*6,7);
R.rotation.y+=(mx*.6-R.rotation.y)*.05;R.rotation.x+=(my*.5-R.rotation.x)*.05;
dust.rotation.y=tm*.03;cam.position.z=9+sy*2;
r.render(s,cam);if(!reduce)requestAnimationFrame(loop)}
loop();
}catch(e){}
