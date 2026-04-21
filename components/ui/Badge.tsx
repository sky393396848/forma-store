import { cn } from '@/lib/utils'

interface BadgeProps {
  label: string
  className?: string
}

const badgeStyles: Record<string, string> = {
  New: 'bg-[#e8ff00] text-black',
  Bestseller: 'bg-white text-black',
  Limited: 'bg-[#1a1a1a] text-[#e8ff00] border border-[#e8ff00]',
}

export function Badge({ label, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-0.5 text-xs font-semibold tracking-widest uppercase',
        badgeStyles[label] ?? 'bg-[#222] text-[#f5f5f5]',
        className
      )}
    >
      {label}
    </span>
  )
}
