import Link from "next/link"
import ProductCard from "@/components/product-card"

interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  imageUrl: string
  rating: number
  reviews: number
  [key: string]: any
}

interface ProductCardWrapperProps {
  product: Product
}

export default function ProductCardWrapper({ product }: ProductCardWrapperProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <ProductCard product={product} />
    </Link>
  )
}
