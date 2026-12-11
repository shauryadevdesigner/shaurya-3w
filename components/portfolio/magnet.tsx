'use client'

import { useRef, useState, type ReactNode, type PointerEvent } from 'react'

export function Magnet({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const bounds = ref.current?.getBoundingClientRect()
    if (!bounds) return
    const withinPadding = event.clientX >= bounds.left - 150 && event.clientX <= bounds.right + 150 && event.clientY >= bounds.top - 150 && event.clientY <= bounds.bottom + 150
    setActive(withinPadding)
    setPosition(withinPadding ? { x: (event.clientX - bounds.left - bounds.width / 2) / 3, y: (event.clientY - bounds.top - bounds.height / 2) / 3 } : { x: 0, y: 0 })
  }

  return (
    <div ref={ref} onPointerMove={handlePointerMove} onPointerLeave={() => { setActive(false); setPosition({ x: 0, y: 0 }) }} className={className} style={{ transform: `translate3d(calc(-50% + ${position.x}px), ${position.y}px, 0)`, transition: active ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out', willChange: 'transform' }}>
      {children}
    </div>
  )
}
