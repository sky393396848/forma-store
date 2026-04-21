'use client'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { Product } from '@/types'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/products/${product.slug}`} className="group block">
        {/* image */}
        <div className="relative aspect-[4/5] bg-[#111111] overflow-hidden border border-[#222222] group-hover:border-[#444444] transition-colors duration-300">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.badge && (
            <div className="absolute top-4 left-4">
              <Badge label={product.badge} />
            </div>
          )}
          {/* hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>

        {/* info */}
        <div className="pt-4 pb-2">
          <p className="text-xs tracking-widest uppercase text-[#888888] mb-1">{product.category}</p>
          <h3 className="text-lg font-semibold text-[#f5f5f5] group-hover:text-[#e8ff00] transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-sm text-[#888888] mt-1 line-clamp-2">{product.tagline}</p>
        </div>
      </Link>
    </motion.div>
  )
}
