const {chromium}=require('playwright');
(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({reducedMotion:"no-preference",viewport:{width:1440,height:850}})
p.on('pageerror',e=>console.log(e.message.slice(0,220)))
p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url().slice(0,100))})
for(let w of [1440,390]){
await p.setViewportSize({width:w,height:850})
await p.goto('http://localhost:3003/catalog/beams-structural',{waitUntil:'domcontentloaded',timeout:90000})
await p.waitForTimeout(1800); console.log(await p.evaluate(()=>[document.title,document.querySelector('video')?.outerHTML,document.body.innerText.slice(0,100)]))
await p.waitForTimeout(1600)
console.log(await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('video').currentTime]))
await require('sharp')(await p.screenshot()).resize(Math.min(800,w)).toFile('.render/test'+w+'.jpg')
await p.locator('.film-toggle').click()
await p.waitForTimeout(300);console.log('paused',await p.locator('.film-window video').evaluate(v=>v.paused))
}
await p.emulateMedia({reducedMotion:'reduce'})
for(let url of ['services','solutions','about','catalog','faq','contact','checkout','products/'+require('../data/store.json').products[0].slug]){
await p.goto('http://localhost:3003/'+url,{waitUntil:'domcontentloaded',timeout:60000})
await p.waitForTimeout(400)
console.log(url,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelectorAll('video').length,document.querySelector('video')?.paused]))}
}finally{await b.close()}})()


