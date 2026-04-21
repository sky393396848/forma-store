import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { brand } from '@/data/brand'
import { Button } from '@/components/ui/Button'

export const metadata = {
  title: 'About — FORMA',
  description: brand.description,
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          {/* hero */}
          <ScrollReveal className="mb-24">
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#e8ff00] mb-6">
              Our Story
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-8">
              We make things<br />worth keeping.
            </h1>
            <p className="text-xl text-[#888888] leading-relaxed max-w-2xl">
              {brand.description}
            </p>
          </ScrollReveal>

          {/* values */}
          <div className="space-y-px border-t border-[#222222]">
            {[
              {
                number: '01',
                title: 'Obsessive craft',
                body: 'Every product goes through dozens of prototypes before it ships. We don\'t release until we\'d be proud to own it ourselves.',
              },
              {
                number: '02',
                title: 'Honest pricing',
                body: 'We charge what things cost to make well. No artificial markups, no race to the bottom. Fair to us, fair to you.',
              },
              {
                number: '03',
                title: 'Long-term thinking',
                body: 'We design for decades, not seasons. Every product is repairable, every material is chosen to age gracefully.',
              },
            ].map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="grid grid-cols-[80px_1fr] gap-8 py-10 border-b border-[#222222]">
                  <span className="text-xs font-mono text-[#888888] pt-1">{v.number}</span>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{v.title}</h3>
                    <p className="text-[#888888] leading-relaxed">{v.body}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <ScrollReveal className="mt-24 text-center">
            <h2 className="text-3xl font-bold mb-6">See what we've made.</h2>
            <Button variant="primary" size="lg" href="/products">
              View Collection
            </Button>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </>
  )
}
