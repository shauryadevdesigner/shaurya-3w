'use client'

import Image from 'next/image'
import { FadeIn } from './fade-in'
import { ContactButton } from './contact-button'
import { Magnet } from './magnet'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function Hero() {
  return (
    <section id="top" className="hero relative flex h-screen min-h-screen flex-col overflow-hidden px-6 pb-7 pt-6 sm:pb-8 md:px-10 md:pb-10 md:pt-8">
      <FadeIn y={-20} className="relative z-30">
        <nav aria-label="Main navigation" className="flex items-center justify-between gap-4">
          {links.map((link) => <a key={link.label} href={link.href} className="text-sm font-medium uppercase tracking-wider text-foreground transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]">{link.label}</a>)}
        </nav>
      </FadeIn>

      <div className="relative z-20 mt-6 overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-[10.5vw] font-black uppercase leading-none tracking-tight sm:text-[11vw] md:text-[12vw] lg:text-[12vw]">Hi, I&apos;m Shaurya</h1>
        </FadeIn>
      </div>

      <Magnet className="portrait absolute left-1/2 top-1/2 z-10 w-[280px] -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <Image src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png" alt="Portrait of Shaurya Nischal Pandey" width={900} height={1150} priority unoptimized className="h-auto w-full object-contain" />
        </FadeIn>
      </Magnet>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4">
        <FadeIn delay={0.35} y={20} className="max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
          <p className="text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-foreground">Building products, shaping brands, and turning ambitious ideas into real ventures.</p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
      </div>
    </section>
  )
}
