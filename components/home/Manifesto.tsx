import Image from 'next/image'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { brand } from '@/data/brand'

export function Manifesto() {
  return (
    <section className="py-24 px-6 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto space-y-32">
        {brand.manifesto.map((item, i) => (
          <ScrollReveal key={i} delay={0.1}>
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="space-y-6">
                <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#888888]">
                  0{i + 1}
                </p>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{item.heading}</h3>
                <p className="text-[#888888] leading-relaxed text-lg max-w-md">{item.body}</p>
              </div>
              <div className="relative aspect-[4/3] bg-[#111111] border border-[#222222] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.heading}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
