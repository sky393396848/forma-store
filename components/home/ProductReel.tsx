'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { products } from '@/data/products'
import { Badge } from '@/components/ui/Badge'

export function ProductReel() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section className="py-24 border-t border-[#222222] overflow-hidden">
      <div className="px-6 mb-10 max-w-7xl mx-auto">
        <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#888888]">
          Drag to explore
        </p>
      </div>

      <motion.div
        ref={containerRef}
        className="flex gap-4 px-6 cursor-grab active:cursor-grabbing select-none"
        drag="x"
        dragConstraints={{ right: 0, left: -(products.length * 320 - (typeof window !== 'undefined' ? window.innerWidth : 1200) + 48) }}
        dragElastic={0.1}
        whileTap={{ cursor: 'grabbing' }}
      >
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="flex-shrink-0 w-72 group"
            draggable={false}
          >
            <div className="relative aspect-[3/4] bg-[#111111] border border-[#222222] overflow-hidden group-hover:border-[#444444] transition-colors duration-300">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="288px"
                draggable={false}
              />
              {product.badge && (
                <div className="absolute top-3 left-3">
                  <Badge label={product.badge} />
                </div>
              )}
            </div>
            <div className="pt-3">
              <p className="text-xs tracking-widest uppercase text-[#888888] mb-1">{product.category}</p>
              <p className="font-semibold text-[#f5f5f5] group-hover:text-[#e8ff00] transition-colors duration-200">
                {product.name}
              </p>
            </div>
          </Link>
        ))}
      </motion.div>
    </section>
  )
}
