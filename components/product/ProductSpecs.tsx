import { Product } from '@/types'

export function ProductSpecs({ product }: { product: Product }) {
  return (
    <div className="border-t border-[#222222]">
      <p className="text-xs font-semibold tracking-[0.4em] uppercase text-[#888888] py-4">
        Specifications
      </p>
      <table className="w-full">
        <tbody>
          {product.specs.map((spec, i) => (
            <tr key={i} className="border-t border-[#222222]">
              <td className="py-3 pr-8 text-sm text-[#888888] w-1/2">{spec.label}</td>
              <td className="py-3 text-sm text-[#f5f5f5] font-mono">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
