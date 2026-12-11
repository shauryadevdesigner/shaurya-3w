'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { FadeIn } from './fade-in'
import { ContactButton } from './contact-button'

const story = 'Across the ventures documented so far, a consistent pattern emerges: identify a friction point, imagine a software-led solution, build the product or business around it, and communicate its value to a real audience. Volviq represents the AI-and-creative-technology direction; Sarwagya represents the agency and client-services direction; and XRGO adds a cybersecurity and go-to-market leadership chapter.'
const decorativeImages = [
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png', alt: 'Moon icon', className: 'left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]', delay: 0.1, x: -80 },
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png', alt: 'Abstract 3D object', className: 'bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]', delay: 0.25, x: -80 },
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png', alt: 'Lego icon', className: 'right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]', delay: 0.15, x: 80 },
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png', alt: '3D object group', className: 'bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]', delay: 0.3, x: 80 },
]

function ScrollWord({ word, index, total, progress }: { word: string; index: number; total: number; progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const start = index / total
  const opacity = useTransform(progress, [start, Math.min(start + 1 / total, 1)], [0.2, 1])
  return <span className="relative"><span aria-hidden="true" className="text-foreground/20">{word}</span><motion.span aria-hidden="true" className="absolute inset-0 text-foreground" style={{ opacity }}>{word}</motion.span></span>
}

function ScrollStory() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  const words = story.split(' ')
  return <p ref={ref} className="mx-auto flex max-w-[560px] flex-wrap justify-center gap-x-[0.28em] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed">{words.map((word, index) => <ScrollWord key={`${word}-${index}`} word={word} index={index} total={words.length} progress={scrollYProgress} />)}<span className="sr-only">{story}</span></p>
}

export function About() {
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center gap-10 overflow-hidden px-5 py-20 sm:gap-14 sm:px-8 md:gap-16 md:px-10">
      {decorativeImages.map((image) => <FadeIn key={image.src} delay={image.delay} x={image.x} y={0} className={`pointer-events-none absolute ${image.className}`}><Image src={image.src} alt={image.alt} aria-hidden="true" width={440} height={440} unoptimized className="h-auto w-full object-contain" /></FadeIn>)}
      <FadeIn y={40}><h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">About me</h2></FadeIn>
      <ScrollStory />
      <FadeIn delay={0.2}><ContactButton /></FadeIn>
    </section>
  )
}
