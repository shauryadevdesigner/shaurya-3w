'use client'

import Image from 'next/image'
import { motion, useMotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'

const previewImages = Array.from(
  { length: 21 },
  (_, index) => `/portfolio-previews/preview-${String(index + 1).padStart(2, '0')}.webp`,
)

function MarqueeRow({ images, reverse }: { images: string[]; reverse: boolean }) {
  const offset = useMotionValue(0)
  const row = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      if (!row.current) return
      const sectionTop = row.current.getBoundingClientRect().top + window.scrollY
      const scrollOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      offset.set(reverse ? -(scrollOffset - 200) : scrollOffset - 200)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [offset, reverse])

  return (
    <div ref={row} className="overflow-hidden">
      <motion.div style={{ x: offset, willChange: 'transform' }} className="flex w-max gap-3">
        {[...images, ...images, ...images].map((src, index) => (
          <div key={`${src}-${index}`} className="h-[270px] w-[420px] shrink-0 overflow-hidden rounded-2xl bg-white/5">
            <Image src={src} alt="" aria-hidden="true" width={341} height={341} unoptimized loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function VentureMarquee() {
  return (
    <section aria-label="Creative work and visual inspiration" className="space-y-3 overflow-hidden bg-background pb-10 pt-24 sm:pt-32 md:pt-40">
      <MarqueeRow images={previewImages.slice(0, 11)} reverse={false} />
      <MarqueeRow images={previewImages.slice(11)} reverse />
    </section>
  )
}
