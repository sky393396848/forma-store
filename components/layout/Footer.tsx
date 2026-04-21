import Link from 'next/link'
import { brand } from '@/data/brand'

export function Footer() {
  return (
    <footer className="border-t border-[#222222] mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <p className="text-lg font-bold tracking-[0.2em] text-[#f5f5f5] mb-3">{brand.name}</p>
          <p className="text-sm text-[#888888] leading-relaxed max-w-xs">{brand.description}</p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#888888] mb-4">Navigation</p>
          <ul className="space-y-2">
            {brand.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-[#888888] hover:text-[#f5f5f5] transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#888888] mb-4">Follow</p>
          <ul className="space-y-2">
            {brand.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#888888] hover:text-[#f5f5f5] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#222222]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#888888]">{brand.footer.copyright}</p>
          <div className="flex gap-6">
            {brand.footer.links.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-[#888888] hover:text-[#f5f5f5] transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
