'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { PortfolioProject } from '@/v0-cms.config'
import { FadeIn } from './fade-in'

function WorkCard({ item, index, total }: { item: PortfolioProject; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - 1 - index) * 0.03])
  return (
    <div className="project-card-wrap h-[85vh]" style={{ top: `calc(6rem + ${index * 28}px)` }}>
      <motion.article ref={ref} style={{ scale }} className="relative flex h-[85vh] flex-col overflow-hidden rounded-[40px] border-2 border-foreground bg-background p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3 sm:gap-6">
            <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none">{item.number}</span>
            <div className="pt-1 sm:pt-4"><p className="mb-1 text-[0.62rem] uppercase tracking-[0.15em] text-foreground/65 sm:text-xs">{item.category}</p><h3 className="text-xl font-semibold uppercase leading-tight tracking-tight sm:text-3xl md:text-4xl">{item.name}</h3><p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-foreground/70 sm:block md:text-base">{item.text}</p></div>
          </div>
          <a href={item.href} target="_blank" rel="noreferrer" className="mt-1 inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-foreground px-4 py-2 text-[0.62rem] font-medium uppercase tracking-widest transition-colors hover:bg-foreground/10 sm:px-6 sm:py-3 sm:text-sm">Live Project <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-foreground/70 sm:hidden">{item.text}</p>
        <div className="mt-auto grid min-h-0 flex-1 grid-cols-[0.4fr_0.6fr] gap-3 pt-4">
          <div className="flex min-h-0 flex-col gap-3">
            <div className="relative h-[clamp(130px,16vw,230px)] overflow-hidden rounded-[24px] bg-white/5 sm:rounded-[40px] md:rounded-[50px]"><Image src={item.images[0]} alt="" aria-hidden="true" fill unoptimized className="object-cover" sizes="40vw" /></div>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[24px] bg-white/5 sm:rounded-[40px] md:rounded-[50px]"><Image src={item.images[1]} alt="" aria-hidden="true" fill unoptimized className="object-cover" sizes="40vw" /></div>
          </div>
          <div className="relative min-h-0 overflow-hidden rounded-[24px] bg-white/5 sm:rounded-[40px] md:rounded-[50px]"><Image src={item.images[2]} alt="" aria-hidden="true" fill unoptimized className="object-cover" sizes="60vw" /></div>
        </div>
      </motion.article>
    </div>
  )
}

export function Projects({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-background px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn><h2 className="hero-heading mb-12 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20">Project</h2></FadeIn>
        <div>{projects.map((item, index) => <WorkCard key={item.number} item={item} index={index} total={projects.length} />)}</div>
      </div>
    </section>
  )
}
