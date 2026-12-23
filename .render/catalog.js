(async()=>{
const T=await import('three'),R=new T.WebGLRenderer({antialias:true}),V=(...a)=>new T.Vector3(...a),pi=Math.PI,c=Math.cos,s=Math.sin
R.setSize(960,540)
let S,C=new T.PerspectiveCamera(39,16/9,.02,180),animations,shots,kind
let tex=new Uint8Array(512*512*4);crypto.getRandomValues(tex.subarray(0,65536));for(let i=0;i<tex.length;i++)tex[i]=Math.random()*255
let noise=new T.DataTexture(tex,512,512);noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.magFilter=noise.minFilter=T.LinearFilter;noise.needsUpdate=true
function mat(v){return new T.ShaderMaterial({uniforms:{v:{value:v},grain:{value:noise},light:{value:kind==='hero'?1:0},yard:{value:kind==='about'?1:0}},vertexShader:`
varying vec3 P,N;
void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`
uniform float v,light,yard;
uniform sampler2D grain;
varying vec3 P,N;
void main(){
vec3 n=normalize(N),e=normalize(cameraPosition-P),r=reflect(-e,n);
vec2 uv=vec2(P.x+P.z*.73,P.y+P.z*.31);
float g=texture2D(grain,uv*1.3).r-.5;
float a=texture2D(grain,uv*vec2(.014,.83)).r-.5;
float b=r.y*.7+r.x*.54+r.z*.3+a*.019;
float h=exp(-abs(b-.39)*23.)+.56*exp(-abs(b+.56)*8.)+.6*exp(-abs(b-.78)*5.);
float f=pow(1.-abs(dot(n,e)),3.);
float k=v*(.12+.18*n.y+.1*n.x+.11*sin(P.z*1.7)+.7*h+.55*f+.07*g+.09*a+.24*light+.19*yard);
k=max(.044,k)+.13*light;
if(v>2.)k=v-2.;
if(light>.5)k=.19+.49*k;if(v<0.)k=.957+.037*g+.02*a-.22*exp(-abs(P.x+.4*P.z-.74)*4.);
k=mix(k,.15+yard*.53,1.-exp(-length(cameraPosition-P)*(.009+yard*.023)));
gl_FragColor=vec4(vec3(k),1.);}`})}
function mesh(geo,v,x,y,z,parent=S){let m=new T.Mesh(geo,mat(v));parent.add(m);m.position.set(x,y,z);return m}
const box=(x,y,z,w,h,d,v,p)=>mesh(new T.BoxGeometry(w,h,d),v,x,y,z,p)
function cyl(x,y,z,r,h,v,p,N=48){return mesh(new T.CylinderGeometry(r,r,h,N),v,x,y,z,p)}
function group(x,y,z){let o=new T.Group();S.add(o);o.position.set(x,y,z);return o}
function beam(x,y,z,w,h,d,v){let o=group(x,y,z);for(let a of [-1,1]){box(0,a*h*.456,0,w,h*.088,d,v,o);box(0,a*h*.5,0,w,.006,d,v*1.45,o)}box(0,0,0,w*.084,h,d,v*.8,o);return o}
function view(x,y,z,a,b,d){C.position.set(x,y,z);C.lookAt(a,b,d)}
function scene(){S=new T.Scene();S.background=new T.Color(kind==='hero'?0xf4f4f2:kind==='about'?0xbbbbbb:0x0b0b0b);animations=[]}
window.setup=name=>{kind=name;shots=[];for(let id=0;id<(['services','solutions'].includes(name)?3:1);id++){scene();let cam=build(name,id);shots.push({S,animations,cam})}}
let ctx=document.createElement('canvas');ctx.width=960;ctx.height=540;let D=ctx.getContext('2d')
window.frame=t=>{let q=t*shots.length,j=Math.floor(q),u=q-j
function draw(i,u,alpha){let shot=shots[i];shot.cam(u);shot.animations.forEach(f=>f(u));R.render(shot.S,C);D.globalAlpha=alpha;D.drawImage(R.domElement,0,0)}
draw(j,u,1);if(shots.length>1&&u>.86)draw((j+1)%3,u-1,(u-.86)/.14)
if(kind==='editorial'){
D.globalAlpha=1
let shade=D.createLinearGradient(0,0,1000,0);shade.addColorStop(0,'rgba(11,11,11,.97)');shade.addColorStop(.4,'rgba(11,11,11,.78)');shade.addColorStop(1,'rgba(11,11,11,0)');D.fillStyle=shade;D.fillRect(0,0,1280,720)}
return ctx.toDataURL('image/jpeg',.96).split(',')[1]}
const {RoundedBoxGeometry}=await import('http://render/examples/jsm/geometries/RoundedBoxGeometry.js');function division(name){
let focus=0
if(name==='beams-structural'){
for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)beam(i*1.56,j*1.48-.72,0,1.48,1.44,6,.94)
}else if(name==='tmt-bars'){
for(let j=0;j<5;j++)for(let i=-5;i<=5;i++)bar(i*.43+(j%2)*.21,j*.38-.8,0,.19,6)
for(let z of [1.7,1.78,-1.5])cyl(0,.97,z,.035,4.85,1.25).rotation.z=pi/2
}else if(name==='ms-angles'||name==='ms-channels'){
for(let i=-2;i<=2;i++)for(let j=-2;j<=1;j++){
box(i,j*.75,0,.9,.09,6,1)
box(i-.41,j*.75+.33,0,.08,.64,6,.97)
if(name==='ms-channels')box(i+.41,j*.75+.33,0,.08,.64,6,.97)}
}else if(name==='pipes-hollow-sections'||name==='stainless-steel'){
for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){
let x=i*.7,y=j*.7
if(name==='stainless-steel'){
mesh(new T.CylinderGeometry(.34,.34,6,40,1,true),1.42,x,y,0).rotation.x=pi/2
mesh(new T.RingGeometry(.29,.34,40),1.5,x,y,3)
let m=mesh(new T.CylinderGeometry(.29,.29,6,40,1,true),.32,x,y,0);m.rotation.x=pi/2;m.material.side=T.BackSide
}else for(let a of [-1,1]){box(x+a*.3,y,0,.07,.67,6,1);box(x,y+a*.3,0,.54,.07,6,1)}
box(x,y,1.9,.6,.6,.02,.09)}
}else if(name==='gi-roofing'){
for(let j=0;j<8;j++)for(let i=-10;i<10;i++)box(i*.25,j*.23-.85,0,.34,.06,6,1.28).rotation.z=i%2?.7:-.7
}else if(name==='ms-bars-rods-flats'||name==='aluminium-products'||name==='ms-plates-sheets'){
let alu=name==='aluminium-products'
for(let j=0;j<10;j++){
if(name==='ms-bars-rods-flats'&&j>4)for(let i=-6;i<=6;i++)cyl(i*.36,j*.36-1.92,0,.17,6,1).rotation.x=pi/2
else for(let i=0;i<(alu?5:1);i++)box(alu?i-2:0,j*.26-1.25,Math.sin(j)*.05,alu?.94:4.8,.234,6,alu?1.5:.93)}
}else if(name==='hardware-fasteners'||name==='welding-consumables'){
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
if(name==='hardware-fasteners'){
cyl(i,-.3,j*1.2,.25,2,.72);cyl(i,.9,j*1.2,.53,.4,.94,S,6)
for(let k=0;k<18;k++)mesh(new T.TorusGeometry(.25,.04,5,24),1.12,i,k*.1-1.2,j*1.2).rotation.x=pi/2
}else if(i%2===0&&j===0)for(let k=0;k<50;k++)mesh(new T.TorusGeometry(.95,.028,6,64),1.14,i,k*.055-1.3,0).rotation.x=pi/2}
}else if(name==='cement'){
for(let j=0;j<6;j++)for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++){
let m=mesh(new RoundedBoxGeometry(1.75,.46,1.46,3,.17),1.24,i*1.76,j*.46-1.11,k*1.47);m.rotation.y=.04*Math.sin(i+j)
box(i*1.76,j*.46-1.11,k*1.47,1.77,.016,1.49,.85)}
}else if(name==='sand-aggregates-stone'){
let rand=()=>Math.random()-.5
for(let i=0;i<680;i++){let x=rand()*6,z=rand()*6;let m=mesh(new T.DodecahedronGeometry(.19+rand()*.19),.78+rand()*.65,x,1.25-.55*Math.hypot(x,z)+rand()*.48,z);m.rotation.set(i,i*2,i*.3)}
}else{
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
cyl(i,0,j,.16,2.8,.94);box(i,-1.36,j,.94,.1,.94,.75);cyl(i,.55,j,.34,.22,.96,S,6)
for(let k=0;k<15;k++)mesh(new T.TorusGeometry(.16,.027,5,24),1.12,i,k*.085+.1,j).rotation.x=pi/2}}
box(0,-1.84,0,60,.08,60,.22)
return t=>view(3.25+1.3*s(2*pi*t),2.85+.56*c(2*pi*t),8.1-.65*s(2*pi*t),0,focus,.92)}
function build(name,id){return division(name);
if(name==='hero'){
box(0,-.07,0,40,.1,40,-1)
for(let i=0;i<3;i++)box(4,.04+i*.13,i*.22,4,.12,13,1.05).rotation.y=-.38
beam(1.65,1,0,1.8,1.2,15,1.05).rotation.y=-.38
for(let i=0;i<5;i++)bar(2.95+i*.32,.55,0,.14,13,-.38)
return t=>view(.18*s(t*2*pi),8,2+.25*c(t*2*pi),.18*s(t*2*pi),0,0)}
if(name==='about'){
box(0,-.1,-42,50,.2,130,1)
for(let i=0;i<20;i++){
let z=12-i*6
box(0,10,z,32,.35,.24,.8)
for(let a of [-1,1]){
box(a*11,5,z,.38,10,.38,.65)
box(a*14,5,z, .2,10,6,.64)
box(a*6,10.2,z,12,.2,6,.6)
box(a*4,10,z-2,2,.1,3.7,3.1)
box(a*6,8.6,z,12,.16,.18,.65).rotation.z=-a*.23
box(a*3,.01,z,.06,.01,6,2.61)
for(let y of [0,2,4]){
box(a*7,y+.1,z,6,.18,5.9,.48)
if((i+2)%3===0)for(let k=0;k<3;k++){let x=a*(5+k*1.9);cyl(x,y+1,z,.85,4.9,1).rotation.x=pi/2;cyl(x,y+1,z,.33,4.92,.12).rotation.x=pi/2}
else if((i+2)%3===1)for(let k=0;k<5;k++)beam(a*(4.8+k*1.1),y+1,z,1,1.6,5,.96)
else for(let k=0;k<5;k++){box(a*(4.8+k*1.1),y+1,z,1,1.65,5,.85);box(a*(4.8+k*1.1),y+1,z+2.51,.89,1.54,.02,.14)}
}
}}
return t=>view(0,2.5,4-18*t,0,3,-60)}
return industrial(name,id)}

function bar(x,y,z,r,h,ang=0){
let o=group(x,y,z);o.rotation.y=ang
cyl(0,0,0,r,h,.83,o,24).rotation.x=pi/2
let ring=new T.TorusGeometry(r,r*.105,5,20)
for(let i=-h/2+r*.3;i<h/2;i+=r*.77)mesh(ring,1.04,0,0,i,o).rotation.y=.24
box(0,r,0,r*.16,r*.1,h,.87,o);return o}

function industrial(name,id){
if(name==='solutions'){
if(!id){
for(let i=-4;i<=4;i++){
for(let j=0;j<6;j++)beam(i*2,j*1.56,0,1.96,1.54,15,.8)
beam(i*3,6,-9,1.35,23,1.4,.95).rotation.x=pi/2}
return t=>view(6-2*t,1+t*2,12,0,6+t*2,5)}
if(id===1){
for(let j=0;j<4;j++)for(let i=-5;i<=5;i++)bar(i*.52+(j%2)*.25,j*.45,0,.23,8)
for(let z of [1.4,1.47,-1.5])for(let y of [1.62,1.67]){let m=cyl(.1,y,z,.034,5.9,1.32);m.rotation.z=pi/2}
return t=>view(3.6-t,3,5.4-t*2,0,1.42,2.9-t*2)}
for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
let x=i*1.04,y=j*1.04,z=Math.sin(i*31+j)*.12
for(let a of [-1,1]){box(x+a*.45,y,z,.1,1,10,.92);box(x,y+a*.45,z,.8,.1,10,.91)}
box(x,y,z+4.65,.81,.81,.02,.08)}
return t=>view(2+t*2,1+t,7+5*t,0,0,4)}
if(name==='services'&&id===2){
for(let i=0;i<6;i++)box(0,-.15-i*.33,0,12,.31,6,.74)
for(let i=0;i<5;i++){
let x=i*.72-2.7
cyl(x,.55,1,.18,1.1,.65)
cyl(x,1.2,1,.35,.24,.52,S,6)
cyl(x,1.33,1,.29,.025,.81,S,6)
for(let j=0;j<19;j++)mesh(new T.TorusGeometry(.18,.023,6,24),.64,x,.045+j*.042,1).rotation.x=pi/2}
for(let j=0;j<24;j++)for(let r of [1.1,1.16,1.22,1.28])mesh(new T.TorusGeometry(r,.032,6,96),1.13,1.66,j*.062+.04,.6).rotation.x=pi/2
return t=>view(-2+3*t,2.36,5,-.9+1.65*t,.73,.7)}
if(name==='services'&&!id){
box(0,-.55,0,16,.4,12,.38)
cyl(0,-.26,0,2.1,.15,.54)
cyl(0,.1,0,.59,.72,.9)
cyl(0,.47,0,.47,.04,.54)
let arm=group(0,0,0);box(0,-.13,1.3,.55,.26,2.9,.68,arm)
for(let z of [1.18,2.4]){cyl(0,.18,z,.29,.67,.88,arm);cyl(0,.55,z,.17,.09,.35,arm,6)}
for(let x of [-2,-3])cyl(x,.14,1.2,.3,.75,.64)
bar(-3,.15,.74,.14,6,pi/2)
let free=bar(0,.15,0,.14,3.2,pi/2)
let arc=Array.from({length:48},(_,i)=>mesh(new T.TorusGeometry(.14,i%4===0?.021:.014,6,24),.97,0,.15,0))
animations.push(t=>{let a=pi/2*(.5-.5*c(pi*Math.min(1,Math.max(0,t*1.4))))
arm.rotation.y=a;free.rotation.y=pi/2+a;free.position.set(.74*s(a)+1.6*c(a),.15,.74*c(a)-1.6*s(a))
arc.forEach((m,i)=>{let b=i*pi/96;m.visible=b<a;m.position.set(.74*s(b),.15,.74*c(b));m.rotation.y=pi/2+b})})
return t=>view(1-t,6,3,0,0,.4)}
let dark=name==='editorial'
for(let i=0;i<12;i++){beam(i*2-12,2,-5,.8,12,.75,.32).rotation.x=pi/2;box(0,i*.55,-6,30,.052,.1,.48)}
box(0,-.34,0,14,.65,5,.59)
for(let j=0;j<4;j++)beam(-3.6,-.1-j*1.5,0,3,1.5,14,.37)
let head=group(0,0,0)
for(let [y,r,h,v] of [[.34,.17,.27,.96],[.57,.32,.23,.65],[.82,.38,.3,.96],[1.47,.45,1,.46],[2.6,.62,1.5,.65]])cyl(0,y,0,r,h,v,head)
for(let i=0;i<13;i++)cyl(0,1+i*.06,0,.47,.026,.89,head)
mesh(new T.CylinderGeometry(.17,.065,.16,40),1.08,0,.13,0,head)
cyl(0,.04,0,.032,.14,3.2,head)
let glow=document.createElement('canvas');glow.width=glow.height=256
let g=glow.getContext('2d'),grad=g.createRadialGradient(128,128,0,128,128,128)
for(let k of [0,.07,.2,.5,1])grad.addColorStop(k,'rgba(255,255,255,'+(k===0?1:k===1?0:.045/k)+')')
g.fillStyle=grad;g.fillRect(0,0,256,256)
let flare=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(glow),blending:T.AdditiveBlending,depthWrite:false}));head.add(flare);flare.position.y=.055
let sparks=Array.from({length:90},()=>box(0,0,0,.006,.006,.07,3,head))
let line=box(0,0,0,.04,.01,1,.05)
animations.push(t=>{let a=t*2*pi;head.position.set(dark?1.65+.28*s(a):0,0,dark?.75+.66*c(a):2-3*t)
line.scale.z=2.5-head.position.z;line.position.set(head.position.x,0,2.5-line.scale.z/2)
flare.scale.setScalar(2+.16*s(a*47))
sparks.forEach((m,i)=>{let u=(t*(8+i%7)+i*.618+10)%1,b=i*93,h=.18+.74*s(i*43)**6,l=.5+1.8*c(i*26)**2
m.position.set(l*u*c(b),.02+h*u*(1-u)*4,l*u*s(b));m.lookAt(m.position.x+l*c(b),m.position.y+4*h*(1-2*u),m.position.z+l*s(b));m.visible=u<.86;m.scale.z=.35+u})})
return t=>dark?view(-2.8+.38*s(2*pi*t),2.15,7+.5*c(2*pi*t),0,.62,.5):view(2.9,1.45,4-3*t,0,.37,2-3*t)}
})()

