const fs=require('fs')
function edit(page,fn,imp='FilmHeader'){
let path='src/app/'+page+'page.tsx',s=fs.readFileSync(path,'utf8').replaceAll('\r','')
fs.writeFileSync(path,'import { '+imp+' } from "@/components/Film";\n'+fn(s))}
for(let [page,clip,label] of [
['catalog','solutions','Material index'],['solutions','about','Sector supply'],['services','editorial','Fabrication'],['about','about','Company profile'],['contact','about','Sales'],['faq','solutions','Buyer guide'],['checkout','about','Dispatch'],['pages/[slug]','editorial','Steel King']]){
edit(page+'/',s=>{
s=s.replace(/<section className="bg-obsidian[^"]+">\n +<div [^>]+>([\s\S]*?)\n +<\/div>\n +<\/section>/,'<FilmHeader src="/videos/'+clip+'-steel.mp4" label="'+label+'">$1\n      </FilmHeader>')
.replace('image: cat.darkImage,','image: cat.darkImage,\n      videoUrl: `/videos/divisions/${cat.slug}.mp4`,')
.replace('meta: "Stockyard",','meta: "Stockyard",\n      videoUrl: "/videos/about-steel.mp4",')
for(const [id,film] of Object.entries({'sol-highrise':'divisions/tmt-bars','sol-peb':'divisions/beams-structural','sol-mep':'divisions/pipes-hollow-sections','srv-bbs':'bending','srv-plates':'editorial-steel','srv-fasteners':'divisions/hardware-fasteners'}))s=s.replace('id: "'+id+'",','id: "'+id+'",\n      videoUrl: "/videos/'+film+'.mp4",')
return s.replace('<article className','<article data-aos="fade-up" className').replace('<div key={h.label}', '<div data-aos="fade-up" key={h.label}')})}
edit('catalog/[category]/',s=>s.replace('image: c.darkImage,','image: c.darkImage,\n      videoUrl: `/videos/divisions/${c.slug}.mp4`,')
.replace(/<section className="bg-obsidian[\s\S]*?(?=<nav)/,'<FilmHeader src={`/videos/divisions/${category.slug}.mp4`} label={`Division ${String(data.categories.indexOf(category) + 1).padStart(2, "0")} / ${data.categories.length}`}>\n            ')
.replace(/          <\/div>\n          <div className="lg:col-span-4[\s\S]*?<\/section>/,'      </FilmHeader>')
.replace('text-base text-on-dark-2','mt-5 text-base text-on-dark-2').replace('gap-3 pt-1','gap-3 pt-6').replace('<p className="text-base text-obsidian','<p data-aos="fade-up" className="text-base text-obsidian'))
edit('products/[slug]/',s=>s.replace('            <img','            <div className="relative aspect-video bg-obsidian">\n              <Film src={`/videos/divisions/${product.categorySlug}.mp4`} controls />\n            </div>\n            <img').replace('w-full aspect-square object-cover','w-full aspect-[3/1] object-contain'),'Film')
edit('',s=>s.replace('w-28 sm:w-36','relative w-28 sm:w-36').replace(/<img\s+src=\{cat.darkImage\}[\s\S]*?\/>/,'<Film src={`/videos/divisions/${cat.slug}.mp4`} />')
.replace('<div className="mt-6">\n                    <h3','<div className="relative mt-5 aspect-[2.4] overflow-hidden bg-obsidian">\n                    <Film src={`/videos/divisions/${cat.slug}.mp4`} />\n                  </div>\n                  <div className="mt-6">\n                    <h3')
.replace('bg-obsidian text-on-dark py-16 md:py-24">','relative isolate overflow-hidden bg-obsidian text-on-dark py-16 md:py-24">\n        <div className="absolute inset-0 -z-10 opacity-25"><Film src="/videos/about-steel.mp4" poster="/videos/about-steel.jpg" /></div>'),'Film')
let path='src/components/SectionSlider.tsx',s=fs.readFileSync(path,'utf8').replaceAll('\r','')
s=s.replace('import Link','import { Film } from "./Film";\nimport gsap from "gsap";\nimport Link').replace('  const dragStartX',`  const track = useRef<HTMLDivElement>(null);
  const dragStartX`).replace('  if (total === 0) return null;',`  useEffect(() => {
    const active = track.current?.children[index];
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = gsap.from(active.querySelectorAll("h3, p"), {
      y: 16, opacity: 0, stagger: .08, delay: .15, duration: .52,
      ease: "power3.out", clearProps: "opacity,transform",
    });
    return () => animation.revert();
  }, [index]);

  if (total === 0) return null;`).replace(/      onMouseEnter[\s\S]*?      onKeyDown/,'      onKeyDown').replace('className="flex transition-transform','ref={track}\n          className="flex transition-transform').replace('slides.map((slide) =>','slides.map((slide, i) =>').replace('key={slide.id} className','key={slide.id} inert={i !== index} className').replace(/<video[\s\S]*?\/>/,'<Film src={slide.videoUrl} poster={slide.image} paused={paused || index !== i} />').replace('slides.slice(0, 6).map','slides.map').replace('Math.min(total, 6)','total')
fs.writeFileSync(path,s)
