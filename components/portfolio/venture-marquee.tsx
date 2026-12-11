const ventures = ['XRGO Securities', 'Volviq AI', 'Sarwagya Agency', 'Product thinking', 'Technology', 'Growth']

export function VentureMarquee() {
  return (
    <section aria-label="Areas of work" className="overflow-hidden border-y border-foreground/10 py-5 sm:py-7">
      <div className="marquee-track flex w-max items-center gap-5 sm:gap-8">
        {[...ventures, ...ventures].map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-5 whitespace-nowrap text-xs font-medium uppercase tracking-[0.17em] text-foreground/65 sm:gap-8 sm:text-sm">
            {item}<span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </section>
  )
}
