export interface Product {
  id: number
  name: string
  description: string
  price: number
  originalPrice: number
  category: string
  rating: number
  reviews: number
  stock: number
  sku: string
  createdAt: string
  imageUrl: string
  images?: string[] // Array of image URLs for gallery
  weight: number // in kg
  dimensions: {
    width: number // cm
    height: number // cm
    depth: number // cm
  }
  color: string
  material: string
  brand: string
  warranty: number // in months
  shippingTime: number // in days
  returnable: boolean
  exchange: boolean
  inStock: boolean
  bestseller: boolean
  eco_friendly: boolean
  handmade: boolean
  productionYear: number
  origin: string
  tags: string[]
  ingredients?: string[] // for beauty/food products
  productReviews?: Review[] // Add reviews array
}

export interface Review {
  id: number
  productId: number
  author: string
  rating: number
  title: string
  content: string
  date: string
  helpful: number
  verified: boolean
}
