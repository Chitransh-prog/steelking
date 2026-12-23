const fs=require('fs'),{spawn}=require('child_process');
(async()=>{
let b=await require('playwright').chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let p=await b.newPage();p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await p.route('http://render/**',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/'+r.request().url().slice(14))}))
await p.setContent('<script type=importmap>{"imports":{"three":"http://render/build/three.module.js"}}</script>')
await p.evaluate(fs.readFileSync('.render/catalog.js','utf8'))
for(let name of ["tmt-bars","ms-angles","ms-channels","beams-structural","ms-bars-rods-flats","ms-plates-sheets","pipes-hollow-sections","gi-roofing","stainless-steel","aluminium-products","welding-consumables","hardware-fasteners","cement","sand-aggregates-stone","construction-accessories"]){
if(name==='model'){fs.writeFileSync('public/models/alternates/steel-hero.glb',Buffer.from(await p.evaluate(()=>model()),'base64'));continue}
let test=name.startsWith('_');name=name.replace('_','')
let n=['solutions','services'].includes(name)?288:144
await p.evaluate(name=>setup(name),name)
let ff
if(!test)ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','24','-i','-','-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','21','-maxrate','2200k','-bufsize','3000k','-movflags','+faststart','public/videos/divisions/'+name+'.mp4'],{stdio:['pipe','inherit','inherit']})
for(let i=test?48:0;i<n;i+=test?96:1){
let data=Buffer.from(await p.evaluate(([i,n])=>frame(i/n),[i,n]),'base64')
if(i===0)await require("sharp")(data).jpeg({quality:85}).toFile("public/videos/divisions/"+name+".jpg");if(test)await require('sharp')(data).resize(400).toFile('.render/'+name+i+'.jpg')
else if(!ff.stdin.write(data))await require('events').once(ff.stdin,'drain')
if(i%60===0)console.log(name,i)
}
if(ff){ff.stdin.end();if((await require('events').once(ff,'exit'))[0])throw Error(name)}
}
}finally{await b.close()}
})()
