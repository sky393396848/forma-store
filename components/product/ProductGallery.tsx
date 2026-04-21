'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Product } from '@/types'

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0)

  return (
    <div className="space-y-4">
      {/* main image */}
      <div className="relative aspect-[4/5] bg-[#111111] border border-[#222222] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Image
              src={product.images[active]}
              alt={`${product.name} — image ${active + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={active === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* thumbnails */}
      {product.images.length > 1 && (
        <div className="flex gap-3">
          {product.images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative w-20 aspect-square border transition-colors duration-200 overflow-hidden ${
                i === active ? 'border-[#e8ff00]' : 'border-[#222222] hover:border-[#444444]'
              }`}
            >
              <Image src={src} alt={`Thumbnail ${i + 1}`} fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
