'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from './fade-in'

const chapters = [
  { number: '01', name: 'AI & creative technology', category: 'Product building', text: 'Volviq AI explores how generative tools can make polished motion content more accessible to creators, startups, marketers, and agencies.', link: 'https://volviq.xyz', label: 'Visit Volviq' },
  { number: '02', name: 'Digital services', category: 'Venture building', text: 'Sarwagya Agency reflects a services-led path: shaping a distinctive identity, assembling collaborators, and delivering digital work for businesses.', link: 'https://www.linkedin.com/in/shaurya-nischal-pandey-15170b376', label: 'LinkedIn' },
  { number: '03', name: 'Cybersecurity & growth', category: 'Professional chapter', text: 'At XRGO Securities, the work centers on communicating practical cybersecurity capabilities with clarity, resilience, and a business-first point of view.', link: 'https://xrgosecurities.com', label: 'XRGO Securities' },
]

function ChapterCard({ chapter, index }: { chapter: (typeof chapters)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (chapters.length - 1 - index) * 0.035])

  return (
    <div className="chapter-wrap h-[76vh] min-h-[560px] sm:h-[82vh]" style={{ top: `calc(5rem + ${index * 20}px)` }}>
      <motion.article ref={ref} style={{ scale }} className="chapter-card relative flex h-[min(680px,76vh)] min-h-[520px] flex-col justify-between overflow-hidden rounded-[30px] border border-foreground/30 bg-background p-6 sm:rounded-[42px] sm:p-9 md:rounded-[52px] md:p-12">
        <div aria-hidden="true" className="chapter-mark absolute -right-8 -top-20 select-none font-black uppercase leading-none tracking-[-0.1em]">{chapter.number}</div>
        <div className="relative z-10 flex items-start justify-between gap-5">
          <div><p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.19em] text-accent sm:text-xs">{chapter.category}</p><h3 className="max-w-3xl text-3xl font-semibold uppercase leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-6xl">{chapter.name}</h3></div>
          <span className="font-mono text-xs tracking-widest text-foreground/55">0{index + 1} / 03</span>
        </div>
        <div className="relative z-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <p className="max-w-xl text-base leading-relaxed text-foreground/70 sm:text-lg">{chapter.text}</p>
          <a href={chapter.link} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-3 rounded-full border border-foreground/50 px-5 py-3 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-foreground hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:text-sm">{chapter.label}<ArrowUpRight aria-hidden="true" size={16} /></a>
        </div>
        <div aria-hidden="true" className="absolute bottom-[22%] right-[8%] hidden aspect-square w-[38%] rounded-full border border-accent/25 sm:block" />
        <div aria-hidden="true" className="absolute bottom-[29%] right-[15%] hidden aspect-square w-[24%] rounded-full border border-foreground/15 sm:block" />
        <span aria-hidden="true" className="absolute bottom-[41%] right-[26%] hidden size-4 rounded-full bg-accent shadow-[0_0_36px_var(--accent)] sm:block" />
      </motion.article>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="relative z-10 -mt-8 rounded-t-[36px] bg-background px-5 pb-24 pt-20 sm:-mt-10 sm:rounded-t-[50px] sm:px-9 sm:pt-24 md:-mt-12 md:rounded-t-[60px] md:px-12 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-12 flex items-end justify-between gap-4 sm:mb-16 md:mb-20">
            <div><p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-accent sm:text-xs">The through-line</p><h2 className="hero-heading text-[clamp(3.8rem,12vw,10rem)] font-black uppercase leading-[0.85] tracking-[-0.07em]">The work</h2></div>
            <p className="hidden max-w-[220px] pb-2 text-sm leading-relaxed text-foreground/55 sm:block">Product, technology, brand, and growth — one builder&apos;s evolving practice.</p>
          </div>
        </FadeIn>
        <div className="relative">
          {chapters.map((chapter, index) => <ChapterCard key={chapter.number} chapter={chapter} index={index} />)}
        </div>
      </div>
    </section>
  )
}
