import { getFeaturedProducts } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function FeaturedProducts() {
  const products = getFeaturedProducts()

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="mb-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#e8ff00] mb-3">
                Featured
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">The Collection</h2>
            </div>
            <a
              href="/products"
              className="hidden md:inline-flex text-sm text-[#888888] hover:text-[#f5f5f5] transition-colors tracking-wide"
            >
              View all →
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.12}>
              <ProductCard product={product} index={i} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
