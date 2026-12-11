'use client'

import Image from 'next/image'
import { motion, useMotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'

const gifUrls = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
]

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
            <Image src={src} alt="" aria-hidden="true" width={840} height={540} unoptimized loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function VentureMarquee() {
  return (
    <section aria-label="Creative work and visual inspiration" className="space-y-3 overflow-hidden bg-background pb-10 pt-24 sm:pt-32 md:pt-40">
      <MarqueeRow images={gifUrls.slice(0, 11)} reverse={false} />
      <MarqueeRow images={gifUrls.slice(11)} reverse />
    </section>
  )
}
