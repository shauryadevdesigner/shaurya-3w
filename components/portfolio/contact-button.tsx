import { ArrowUpRight } from 'lucide-react'

export function ContactButton({ className = '' }: { className?: string }) {
  return (
    <a
      href="https://www.linkedin.com/in/shaurya-nischal-pandey-15170b376"
      target="_blank"
      rel="noreferrer"
      className={`contact-button inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-primary-foreground transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${className}`}
    >
      Let&apos;s connect <ArrowUpRight aria-hidden="true" size={17} />
    </a>
  )
}
