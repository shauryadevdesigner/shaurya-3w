import { About } from '@/components/portfolio/about'
import { Hero } from '@/components/portfolio/hero'
import { Projects } from '@/components/portfolio/projects'
import { VentureMarquee } from '@/components/portfolio/venture-marquee'
import { Ventures } from '@/components/portfolio/ventures'
import { cms } from '@/lib/cms'

export default async function Page() {
  const [ventureEntries, projectEntries] = await Promise.all([
    cms.getEntries('ventures'),
    cms.getEntries('projects'),
  ])
  const focusAreas = ventureEntries.map((entry) => entry.data).sort((a, b) => a.number.localeCompare(b.number))
  const projects = projectEntries.map((entry) => entry.data).sort((a, b) => a.number.localeCompare(b.number))

  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Hero />
      <VentureMarquee />
      <About />
      <Ventures focusAreas={focusAreas} />
      <Projects projects={projects} />
      <footer id="contact" className="flex flex-col gap-8 px-5 pb-8 pt-10 sm:flex-row sm:items-end sm:justify-between sm:px-9 md:px-12">
        <div><p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">Shaurya Nischal Pandey</p><p className="mt-2 text-sm text-foreground/55">Builder across product, technology, brand, and growth.</p></div>
        <a href="https://www.linkedin.com/in/shaurya-nischal-pandey-15170b376" target="_blank" rel="noreferrer" className="w-fit text-sm uppercase tracking-[0.12em] text-foreground/80 transition-colors hover:text-accent">LinkedIn <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  )
}
