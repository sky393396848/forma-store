'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function BrandStatement() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const reduced = useReducedMotion()

  const text = 'We don\'t make products. We make objects worth owning.'
  const chars = text.split('')

  return (
    <section ref={ref} className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
          {chars.map((char, i) => (
            <motion.span
              key={i}
              className={char === ' ' ? 'inline-block w-[0.3em]' : 'inline-block'}
              initial={reduced ? false : { opacity: 0.15 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.04, delay: i * 0.018 }}
            >
              {char === ' ' ? ' ' : char}
            </motion.span>
          ))}
        </p>
      </div>
    </section>
  )
}
