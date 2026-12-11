import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from './fade-in'

const ventures = [
  {
    number: '01', name: 'XRGO Securities', type: 'Current role · CMO — Marketing Specialist',
    description: 'XRGO focuses on pragmatic enterprise cybersecurity, including threat detection, AI-powered threat hunting, vulnerability scanning, network and endpoint security, and security operations. My role-relevant focus includes brand positioning, marketing strategy, growth communications, go-to-market execution, and translating complex capabilities into clear business value.',
    href: 'https://xrgosecurities.com', label: 'Company story',
  },
  {
    number: '02', name: 'Volviq AI', type: 'AI-powered creative platform',
    description: 'A product vision for turning prompts and product imagery into motion-graphic ads, marketing videos, and reusable motion assets. Documented work includes product iterations, team-building, launch communications, and early user validation.',
    href: 'https://volviq.xyz', label: 'Explore Volviq',
  },
  {
    number: '03', name: 'Sarwagya Agency', type: 'Technology & creative services',
    description: 'A service-business venture bringing together UI/UX design, web development, outreach, client projects, and digital growth services.',
    href: 'https://www.linkedin.com/in/shaurya-nischal-pandey-15170b376', label: 'Learn more',
  },
  {
    number: '04', name: 'Food intelligence', type: 'Product concept · Validation stage',
    description: 'An India-first app concept: scan packaged-food barcodes to understand health scores, ingredients, nutrition, warnings, and potentially better alternatives. This is a concept, not a launched product.',
    href: '#contact', label: 'Discuss the idea',
  },
]

export function Ventures() {
  return (
    <section id="ventures" className="rounded-t-[36px] bg-surface px-5 py-20 text-surface-foreground sm:rounded-t-[50px] sm:px-9 sm:py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end md:mb-20">
            <div><p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-accent sm:text-xs">Where the work is happening</p><h2 id="focus" className="text-[clamp(3.5rem,11vw,9rem)] font-black uppercase leading-[0.86] tracking-[-0.07em]">Ventures<br className="sm:hidden" /> & ideas</h2></div>
            <p className="max-w-xs text-sm leading-relaxed text-surface-foreground/60 sm:text-base">A portfolio of active work and ideas in progress — clearly separated, with no invented launch claims.</p>
          </div>
        </FadeIn>
        <div>
          {ventures.map((venture, index) => (
            <FadeIn key={venture.number} delay={index * 0.08}>
              <article className="venture-row grid grid-cols-[auto_1fr] items-start gap-4 border-t border-surface-foreground/15 py-7 sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-6 md:py-9">
                <span className="font-mono text-sm tracking-widest text-accent">{venture.number}</span>
                <div className="min-w-0">
                  <p className="mb-2 text-[0.62rem] uppercase tracking-[0.16em] text-surface-foreground/45 sm:text-xs">{venture.type}</p>
                  <h3 className="mb-2 text-2xl font-semibold uppercase leading-tight tracking-tight sm:text-3xl md:text-4xl">{venture.name}</h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-surface-foreground/65 sm:text-base">{venture.description}</p>
                </div>
                <a href={venture.href} target={venture.href.startsWith('http') ? '_blank' : undefined} rel={venture.href.startsWith('http') ? 'noreferrer' : undefined} className="col-start-2 mt-2 inline-flex w-fit items-center gap-2 text-xs uppercase tracking-[0.13em] transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:col-start-auto sm:mt-0 sm:text-sm">
                  {venture.label}<ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </article>
            </FadeIn>
          ))}
          <div className="border-t border-surface-foreground/15" />
        </div>
      </div>
    </section>
  )
}
