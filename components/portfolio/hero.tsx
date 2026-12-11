'use client'

import { FadeIn } from './fade-in'
import { ContactButton } from './contact-button'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Contact', href: '#contact' },
]

export function Hero() {
  return (
    <section className="hero relative flex min-h-[92svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-6 sm:px-9 sm:pb-10 sm:pt-8 lg:px-12" id="top">
      <FadeIn y={-20} className="relative z-20">
        <nav aria-label="Main navigation" className="flex items-center justify-between gap-3">
          <a href="#top" className="font-mono text-xs font-semibold tracking-[0.18em] text-foreground sm:text-sm">SNP<span className="text-accent">.</span></a>
          <div className="flex items-center gap-4 sm:gap-8 lg:gap-12">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="text-[0.65rem] font-medium uppercase tracking-[0.12em] text-foreground/80 transition-opacity hover:opacity-60 sm:text-sm">{link.label}</a>
            ))}
          </div>
        </nav>
      </FadeIn>

      <div className="relative z-10 flex flex-1 flex-col justify-center py-16 sm:py-20">
        <FadeIn delay={0.15} y={40}>
          <p className="mb-3 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-accent sm:text-xs">Founder · Python & Full-stack developer</p>
          <h1 className="hero-heading max-w-[1200px] text-[16vw] font-black uppercase leading-[0.82] tracking-[-0.075em] sm:text-[14vw] lg:text-[12.5vw]">
            Shaurya<br /><span className="ml-[10vw] sm:ml-[13vw]">builds.</span>
          </h1>
        </FadeIn>
      </div>

      <div className="relative z-20 flex items-end justify-between gap-4">
        <FadeIn delay={0.35} y={20} className="max-w-[255px]">
          <p className="text-sm font-light uppercase leading-relaxed tracking-[0.08em] text-foreground/75 sm:text-base">Building products, shaping brands, and turning ambitious ideas into real ventures.</p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
      <div aria-hidden="true" className="hero-orbit absolute right-[8%] top-[26%] hidden h-[min(35vw,420px)] w-[min(35vw,420px)] rounded-full border border-foreground/15 md:block" />
      <div aria-hidden="true" className="hero-orbit-inner absolute right-[13%] top-[31%] hidden h-[min(25vw,300px)] w-[min(25vw,300px)] rounded-full border border-accent/25 md:block" />
      <span aria-hidden="true" className="absolute right-[22%] top-[48%] hidden size-3 rounded-full bg-accent shadow-[0_0_32px_var(--accent)] md:block" />
    </section>
  )
}
