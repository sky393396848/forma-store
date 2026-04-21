import { notFound } from 'next/navigation'
import { getProductBySlug, products } from '@/data/products'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductSpecs } from '@/components/product/ProductSpecs'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Badge } from '@/components/ui/Badge'
import { ProductCard } from '@/components/product/ProductCard'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  return { title: `${product.name} — FORMA`, description: product.tagline }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3)

  return (
    <>
      <Header />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* product hero */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <ProductGallery product={product} />

            <div className="flex flex-col justify-center space-y-8">
              <ScrollReveal>
                <div className="space-y-4">
                  {product.badge && <Badge label={product.badge} />}
                  <p className="text-xs tracking-widest uppercase text-[#888888]">
                    {product.category}
                  </p>
                  <h1 className="text-5xl font-bold tracking-tight">{product.name}</h1>
                  <p className="text-xl text-[#888888] leading-relaxed">{product.tagline}</p>
                  <p className="text-[#888888] leading-relaxed">{product.description}</p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* features */}
          <ScrollReveal className="mb-24">
            <div className="border-t border-[#222222] pt-16">
              <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#e8ff00] mb-12">
                Features
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {product.features.map((f, i) => (
                  <ScrollReveal key={i} delay={i * 0.1}>
                    <div className="space-y-3">
                      <div className="w-8 h-px bg-[#e8ff00]" />
                      <h3 className="font-semibold text-[#f5f5f5]">{f.title}</h3>
                      <p className="text-sm text-[#888888] leading-relaxed">{f.description}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* specs */}
          <ScrollReveal className="mb-24 max-w-xl">
            <ProductSpecs product={product} />
          </ScrollReveal>

          {/* related */}
          {related.length > 0 && (
            <div className="border-t border-[#222222] pt-16">
              <ScrollReveal className="mb-10">
                <h2 className="text-2xl font-bold tracking-tight">You may also like</h2>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((p, i) => (
                  <ScrollReveal key={p.id} delay={i * 0.1}>
                    <ProductCard product={p} index={i} />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
