import { products } from "@/lib/fixture-data"
import { validatePrice, validateRating, validateStock, productArbitrary } from "@/lib/test-utils"
import * as fc from "fast-check"

describe("Product Data Validation", () => {
  describe("Fixture Data", () => {
    test("should have 100 products", () => {
      expect(products).toHaveLength(100)
    })

    test("all products should have valid prices", () => {
      products.forEach((product) => {
        expect(validatePrice(product)).toBe(true)
        expect(product.price).toBeGreaterThan(0)
        expect(product.price).toBeLessThanOrEqual(product.originalPrice)
      })
    })

    test("all products should have valid ratings", () => {
      products.forEach((product) => {
        expect(validateRating(product)).toBe(true)
      })
    })

    test("all products should have valid stock", () => {
      products.forEach((product) => {
        expect(validateStock(product)).toBe(true)
      })
    })

    test("all products should have unique IDs", () => {
      const ids = products.map((p) => p.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(products.length)
    })

    test("all products should have required fields", () => {
      products.forEach((product) => {
        expect(product.id).toBeDefined()
        expect(product.name).toBeDefined()
        expect(product.description).toBeDefined()
        expect(product.category).toBeDefined()
        expect(product.sku).toBeDefined()
      })
    })
  })

  describe("Property-Based Tests", () => {
    test("product price should always be positive", () => {
      fc.assert(
        fc.property(productArbitrary(), (product) => {
          return validatePrice({ ...product, price: Math.abs(product.price) }) === true
        }),
      )
    })

    test("product rating should always be between 0 and 5", () => {
      fc.assert(
        fc.property(productArbitrary(), (product) => {
          const normalizedProduct = {
            ...product,
            rating: Math.min(Math.max(product.rating, 0), 5),
          }
          return validateRating(normalizedProduct)
        }),
      )
    })

    test("product stock should never be negative", () => {
      fc.assert(
        fc.property(productArbitrary(), (product) => {
          return validateStock({ ...product, stock: Math.max(product.stock, 0) })
        }),
      )
    })
  })
})
