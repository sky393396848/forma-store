import { products } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, i) => (
        <ScrollReveal key={product.id} delay={i * 0.08}>
          <ProductCard product={product} index={i} />
        </ScrollReveal>
      ))}
    </div>
  )
}
