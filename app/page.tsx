import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/home/Hero'
import { BrandStatement } from '@/components/home/BrandStatement'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { Manifesto } from '@/components/home/Manifesto'
import { ProductReel } from '@/components/home/ProductReel'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Button } from '@/components/ui/Button'

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <BrandStatement />
        <FeaturedProducts />
        <ProductReel />
        <Manifesto />

        {/* Footer CTA */}
        <section className="py-32 px-6 border-t border-[#222222] text-center">
          <ScrollReveal>
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#e8ff00] mb-6">
              Ready?
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
              Explore the collection.
            </h2>
            <Button variant="primary" size="lg" href="/products">
              Shop Now
            </Button>
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </>
  )
}
