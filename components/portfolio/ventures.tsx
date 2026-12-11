import type { Venture } from '@/v0-cms.config'
import { FadeIn } from './fade-in'

export function Ventures({ focusAreas }: { focusAreas: Venture[] }) {
  return (
    <section id="ventures" className="rounded-t-[40px] bg-surface px-5 py-20 text-surface-foreground sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <div className="mx-auto max-w-5xl">
        <FadeIn><h2 className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">Services</h2></FadeIn>
        <div>
          {focusAreas.map((item, index) => (
            <FadeIn key={item.number} delay={index * 0.1}>
              <article className="grid grid-cols-[auto_1fr] items-center gap-5 border-t border-surface-foreground/15 py-8 sm:grid-cols-[minmax(140px,0.7fr)_2fr] sm:gap-8 sm:py-10 md:py-12">
                <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none tracking-tight">{item.number}</span>
                <div><p className="mb-2 text-xs uppercase tracking-[0.15em] text-surface-foreground/50">{item.type}</p><h3 className="mb-2 text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase">{item.name}</h3><p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed text-surface-foreground/60">{item.description}</p></div>
              </article>
            </FadeIn>
          ))}
          <div className="border-t border-surface-foreground/15" />
        </div>
      </div>
    </section>
  )
}
