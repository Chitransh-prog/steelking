let fs=require('fs'),path='src/app/page.tsx',s=fs.readFileSync(path,'utf8').replaceAll('\r','')
s=s.replace(/<p\n            data-aos="fade-up"\n            className="text-lg md:text-xl[\s\S]*?<\/p>/,m=>`<div className="grid md:grid-cols-2 items-center gap-8">
            ${m}
            <div data-aos="fade-up" className="relative aspect-video overflow-hidden bg-obsidian">
              <Film src="/videos/services-steel.mp4" poster="/videos/services-steel.jpg" controls />
            </div>
          </div>`)
s=s.replace('<div data-aos="fade-up" data-aos-delay="80">\n            <FaqAccordion faqs={faqs} />','<div data-aos="fade-up" className="grid lg:grid-cols-[2fr_3fr] items-start gap-8">\n            <div className="relative aspect-video overflow-hidden bg-obsidian">\n              <Film src="/videos/divisions/stainless-steel.mp4" controls />\n            </div>\n            <FaqAccordion faqs={faqs} />')
s=s.replace('className="flex items-end justify-between gap-4 mb-10">\n            <h2','className="flex flex-wrap items-center justify-between gap-4 mb-10">\n            <div className="relative w-full sm:w-44 aspect-[3/1] sm:aspect-video overflow-hidden bg-obsidian">\n              <Film src="/videos/solutions-steel.mp4" poster="/videos/solutions-steel.jpg" />\n            </div>\n            <h2').replace('className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-obsidian">\n              {hero.featured','className="flex-1 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-obsidian">\n              {hero.featured')
fs.writeFileSync(path,s)
