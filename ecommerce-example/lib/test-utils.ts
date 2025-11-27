import * as fc from "fast-check"
import type { Product } from "./types"

export const productArbitrary = (): fc.Arbitrary<Product> =>
  fc.record({
    id: fc.integer({ min: 1, max: 10000 }),
    name: fc.string({ minLength: 1, maxLength: 100 }),
    description: fc.string({ minLength: 10, maxLength: 500 }),
    price: fc.float({ min: 0.01, max: 1000, noNaN: true }),
    originalPrice: fc.float({ min: 0.01, max: 1000, noNaN: true }),
    category: fc.constantFrom("Electronics", "Accessories", "Clothing", "Home & Garden"),
    rating: fc.float({ min: 0, max: 5, noNaN: true }),
    reviews: fc.integer({ min: 0, max: 10000 }),
    stock: fc.integer({ min: 0, max: 1000 }),
    sku: fc.string({ minLength: 5, maxLength: 20 }),
    createdAt: fc.date(),
  })

export const validatePrice = (product: Product): boolean => {
  return product.price > 0 && product.price <= product.originalPrice
}

export const validateRating = (product: Product): boolean => {
  return product.rating >= 0 && product.rating <= 5
}

export const validateStock = (product: Product): boolean => {
  return product.stock >= 0 && Number.isInteger(product.stock)
}
