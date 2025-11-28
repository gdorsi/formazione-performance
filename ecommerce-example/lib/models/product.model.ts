import { allQuery, getQuery } from "@/lib/db"
import { Product, Review } from "@/lib/types"

export async function getProducts(category?: string, skip: number = 0, limit: number = 20): Promise<Product[]> {
  let query = "SELECT * FROM products"
  const params: any[] = []

  if (category) {
    query += " WHERE category = ?"
    params.push(category)
  }

  query += ` ORDER BY createdAt DESC LIMIT ? OFFSET ?`
  params.push(limit, skip)

  return await allQuery<Product>(query, params)
}

export async function getProductById(id: string): Promise<Product | null> {
  const product = await getQuery<Product>("SELECT * FROM products WHERE id = ?", [id])

  if (!product) {
    return null
  }

  const reviews = await allQuery<Review>("SELECT * FROM product_reviews WHERE productId = ? ORDER BY date DESC", [id])
  const images = await allQuery<{ imageUrl: string }>(
    "SELECT imageUrl FROM product_images WHERE productId = ? ORDER BY position ASC",
    [id]
  )

  product.productReviews = reviews
  product.images = images.map((img) => img.imageUrl)
  
  // Ensure imageUrl is included in images array if not already there
  if (product.imageUrl && !product.images.includes(product.imageUrl)) {
    product.images.unshift(product.imageUrl)
  }

  return product
}


