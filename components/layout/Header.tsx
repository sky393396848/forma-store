'use client'
import Link from 'next/link'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { brand } from '@/data/brand'
import { Button } from '@/components/ui/Button'

export function Header() {
  const progress = useScrollProgress()
  const scrolled = progress > 0.01

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#222222]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-[0.2em] text-[#f5f5f5] hover:text-[#e8ff00] transition-colors">
          {brand.name}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {brand.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[#888888] hover:text-[#f5f5f5] transition-colors tracking-wide"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button variant="outline" size="sm" href="/products">
          Shop Now
        </Button>
      </div>

      {/* scroll progress bar */}
      <div
        className="absolute bottom-0 left-0 h-px bg-[#e8ff00] transition-all duration-100"
        style={{ width: `${progress * 100}%` }}
      />
    </header>
  )
}
