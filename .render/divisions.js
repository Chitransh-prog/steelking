function division(name){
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
