export interface ProductSpec {
  label: string
  value: string
}

export interface ProductFeature {
  title: string
  description: string
  icon?: string
}

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  badge?: 'New' | 'Bestseller' | 'Limited'
  images: string[]
  specs: ProductSpec[]
  features: ProductFeature[]
  featured: boolean
  category: string
}
