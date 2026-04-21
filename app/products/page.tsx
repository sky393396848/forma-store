import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ProductGrid } from '@/components/product/ProductGrid'
import { products } from '@/data/products'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export const metadata = {
  title: 'Products — FORMA',
  description: 'Browse the full FORMA collection.',
}

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-16">
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#e8ff00] mb-3">
              Collection
            </p>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">All Products</h1>
          </ScrollReveal>
          <ProductGrid products={products} />
        </div>
      </main>
      <Footer />
    </>
  )
}
