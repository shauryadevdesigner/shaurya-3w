'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { FadeIn } from './fade-in'
import { ContactButton } from './contact-button'

const story = 'A technology-oriented entrepreneur and product builder working across AI-powered software, Python and full-stack development, creative technology, and business growth. As CMO — Marketing Specialist at XRGO Securities, I bring the technical work of building digital products together with the positioning, marketing, and execution needed to take ideas to market.'

function ScrollWord({ word, index, total, progress }: { word: string; index: number; total: number; progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const start = index / total
  const end = Math.min(start + 1 / total, 1)
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <span className="relative">
      <span aria-hidden="true" className="text-foreground/20">{word}</span>
      <motion.span className="absolute inset-0 text-foreground" aria-hidden="true" style={{ opacity }}>{word}</motion.span>
    </span>
  )
}

function ScrollStory() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  const words = story.split(' ')

  return (
    <p ref={ref} className="mx-auto flex max-w-3xl flex-wrap justify-center gap-x-[0.28em] text-center text-lg font-medium leading-relaxed sm:text-xl md:text-2xl">
      {words.map((word, index) => <ScrollWord key={`${word}-${index}`} word={word} index={index} total={words.length} progress={scrollYProgress} />)}
      <span className="sr-only">{story}</span>
    </p>
  )
}

export function About() {
  return (
    <section id="about" className="relative flex min-h-[85svh] flex-col items-center justify-center gap-10 overflow-hidden px-5 py-24 sm:px-8 md:gap-14 md:py-32">
      <div aria-hidden="true" className="absolute left-[8%] top-[20%] hidden size-28 rounded-full border border-accent/30 sm:block md:size-44" />
      <div aria-hidden="true" className="absolute bottom-[17%] right-[9%] hidden size-16 rotate-45 border border-foreground/20 sm:block md:size-24" />
      <FadeIn y={40}>
        <p className="mb-4 text-center font-mono text-[0.65rem] uppercase tracking-[0.24em] text-accent sm:text-xs">A builder at the intersection</p>
        <h2 className="hero-heading text-center text-[clamp(3.5rem,11vw,9rem)] font-black uppercase leading-[0.88] tracking-[-0.07em]">Founder<br className="sm:hidden" /> mindset</h2>
      </FadeIn>
      <ScrollStory />
      <FadeIn delay={0.2}><ContactButton /></FadeIn>
    </section>
  )
}
