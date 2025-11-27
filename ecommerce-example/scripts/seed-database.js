import sqlite3 from "sqlite3"
import fetch from "node-fetch"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { faker } from "@faker-js/faker"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, "..", "data", "products.db")
const imageDir = path.join(__dirname, "..", "data", "images")

// Ensure directories exist
if (!fs.existsSync(path.dirname(dbPath))) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true })
}
if (!fs.existsSync(imageDir)) {
  fs.mkdirSync(imageDir, { recursive: true })
}

const db = new sqlite3.Database(dbPath)

const categoryImages = {
  Electronics: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?",
  ],
  Accessories: [
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?",
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?",
  ],
  Clothing: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?",
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?",
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?",
  ],
  "Home & Garden": [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?",
    "https://images.unsplash.com/photo-1556228578-8c89e6adf883?",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?",
  ],
  Sports: [
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?",
    "https://images.unsplash.com/photo-1576678927484-cc907957088c?",
    "https://images.unsplash.com/photo-1576678927484-cc907957088c?",
  ],
  Books: [
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?",
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?",
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?",
  ],
  Toys: [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?",
    "https://images.unsplash.com/photo-1530549387789-4c1017266635?",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?",
    "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?",
  ],
  Beauty: [
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?",
    "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?",
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?",
    "https://images.unsplash.com/photo-1571875257727-256c39da42af?",
  ],
}

function generateProductDescription(category, productName) {
  const sections = [
    `Introducing the ${productName}, a premium ${category.toLowerCase()} product designed to exceed your expectations. `,
    `This exceptional product combines cutting-edge technology with elegant design, making it the perfect choice for discerning customers who demand the very best. `,
    `Crafted with meticulous attention to detail, the ${productName} features ${faker.commerce.productAdjective()} materials and ${faker.commerce.productAdjective()} construction that ensures durability and longevity. `,
    `The innovative design incorporates ${faker.commerce.productAdjective()} elements that set it apart from ordinary ${category.toLowerCase()} products. `,
    `Whether you're looking for ${faker.commerce.productAdjective()} performance or ${faker.commerce.productAdjective()} aesthetics, this product delivers on all fronts. `,
    `Key features include ${faker.commerce.productAdjective()} functionality, ${faker.commerce.productAdjective()} operation, and ${faker.commerce.productAdjective()} maintenance requirements. `,
    `The ${productName} is engineered to provide ${faker.commerce.productAdjective()} results with minimal effort. `,
    `Users will appreciate the ${faker.commerce.productAdjective()} interface that makes operation intuitive and straightforward. `,
    `Built to last, this product features ${faker.commerce.productAdjective()} components that withstand the test of time. `,
    `The ${productName} comes with comprehensive documentation and ${faker.commerce.productAdjective()} support to ensure you get the most out of your purchase. `,
    `Experience the difference that quality makes with this ${faker.commerce.productAdjective()} ${category.toLowerCase()} solution. `,
    `The design philosophy behind the ${productName} focuses on ${faker.commerce.productAdjective()} user experience and ${faker.commerce.productAdjective()} performance. `,
    `Each unit undergoes rigorous quality control to ensure ${faker.commerce.productAdjective()} standards are met before reaching customers. `,
    `The ${productName} is compatible with a wide range of ${faker.commerce.productAdjective()} systems and ${faker.commerce.productAdjective()} configurations. `,
    `Customers consistently praise the ${faker.commerce.productAdjective()} value and ${faker.commerce.productAdjective()} reliability of this product. `,
    `The ${productName} represents the pinnacle of ${category.toLowerCase()} innovation, combining ${faker.commerce.productAdjective()} features with ${faker.commerce.productAdjective()} design. `,
    `With its ${faker.commerce.productAdjective()} capabilities, this product is suitable for both ${faker.commerce.productAdjective()} professionals and ${faker.commerce.productAdjective()} enthusiasts. `,
    `The manufacturing process utilizes ${faker.commerce.productAdjective()} techniques and ${faker.commerce.productAdjective()} quality assurance measures. `,
    `The ${productName} is backed by a comprehensive warranty and ${faker.commerce.productAdjective()} customer service. `,
    `Invest in quality with the ${productName} - a ${faker.commerce.productAdjective()} choice for anyone seeking ${faker.commerce.productAdjective()} ${category.toLowerCase()} products. `,
    `The product's ${faker.commerce.productAdjective()} construction ensures it can handle ${faker.commerce.productAdjective()} conditions while maintaining ${faker.commerce.productAdjective()} performance. `,
    `Users will find the ${productName} to be ${faker.commerce.productAdjective()} versatile and ${faker.commerce.productAdjective()} adaptable to various needs. `,
    `The ${productName} features ${faker.commerce.productAdjective()} ergonomics that prioritize comfort and ease of use. `,
    `This product stands out in the ${category.toLowerCase()} market with its ${faker.commerce.productAdjective()} innovation and ${faker.commerce.productAdjective()} attention to detail. `,
    `The ${productName} is designed with ${faker.commerce.productAdjective()} sustainability in mind, using ${faker.commerce.productAdjective()} materials and ${faker.commerce.productAdjective()} production methods. `,
    `Experience ${faker.commerce.productAdjective()} results with the ${productName}, a product that truly delivers on its promises. `,
    `The ${productName} combines ${faker.commerce.productAdjective()} aesthetics with ${faker.commerce.productAdjective()} functionality for an unparalleled user experience. `,
    `With ${faker.commerce.productAdjective()} precision and ${faker.commerce.productAdjective()} craftsmanship, this product represents the best in ${category.toLowerCase()} design. `,
    `The ${productName} is the result of ${faker.commerce.productAdjective()} research and ${faker.commerce.productAdjective()} development efforts. `,
    `Customers choose the ${productName} for its ${faker.commerce.productAdjective()} reputation and ${faker.commerce.productAdjective()} track record of excellence. `,
    `The product's ${faker.commerce.productAdjective()} features make it suitable for ${faker.commerce.productAdjective()} applications across various industries. `,
    `The ${productName} offers ${faker.commerce.productAdjective()} customization options to meet your specific requirements. `,
    `Built with ${faker.commerce.productAdjective()} materials sourced from ${faker.commerce.productAdjective()} suppliers, quality is guaranteed. `,
    `The ${productName} is designed to integrate seamlessly with ${faker.commerce.productAdjective()} workflows and ${faker.commerce.productAdjective()} processes. `,
    `Experience the ${faker.commerce.productAdjective()} difference with the ${productName} - where innovation meets excellence. `,
    `The product's ${faker.commerce.productAdjective()} design philosophy ensures it remains ${faker.commerce.productAdjective()} relevant for years to come. `,
    `The ${productName} is tested under ${faker.commerce.productAdjective()} conditions to ensure ${faker.commerce.productAdjective()} reliability. `,
    `With its ${faker.commerce.productAdjective()} performance metrics, the ${productName} sets new standards in the ${category.toLowerCase()} category. `,
    `The ${productName} is the perfect choice for those who refuse to compromise on quality and ${faker.commerce.productAdjective()} excellence. `,
    `Join thousands of satisfied customers who have made the ${productName} their ${faker.commerce.productAdjective()} choice for ${category.toLowerCase()} needs. `,
  ]

  let description = sections.join('')
  
  // Ensure minimum 400 words by adding more content if needed
  while (description.split(/\s+/).length < 400) {
    description += `${faker.commerce.productDescription()}. ${faker.commerce.productDescription()}. ${faker.commerce.productDescription()}. `
  }

  return description.trim()
}

async function downloadImage(url, filename) {
  try {
    const response = await fetch(url)
    if (!response.ok) {
      console.log(`[v0] Failed to download ${url}`)
      return null
    }
    const arrayBuffer = await response.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const filepath = path.join(imageDir, filename)
    fs.writeFileSync(filepath, buffer)
    console.log(`[v0] Downloaded: ${filename}`)
    return buffer
  } catch (error) {
    console.error(`[v0] Error downloading ${url}:`, error.message)
    return null
  }
}

async function seedDatabase() {
  console.log("[v0] Starting database seed...")

  // Create tables
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        originalPrice REAL,
        category TEXT,
        rating REAL DEFAULT 0,
        reviews INTEGER DEFAULT 0,
        stock INTEGER DEFAULT 0,
        sku TEXT UNIQUE,
        createdAt TEXT,
        imageUrl TEXT,
        weight REAL,
        dimensionWidth INTEGER,
        dimensionHeight INTEGER,
        dimensionDepth INTEGER,
        color TEXT,
        material TEXT,
        brand TEXT,
        warranty INTEGER,
        shippingTime INTEGER,
        returnable BOOLEAN DEFAULT 1,
        exchange BOOLEAN DEFAULT 1,
        inStock BOOLEAN DEFAULT 1,
        bestseller BOOLEAN DEFAULT 0,
        eco_friendly BOOLEAN DEFAULT 0,
        handmade BOOLEAN DEFAULT 0,
        productionYear INTEGER,
        origin TEXT,
        tags TEXT
      )
    `)

    db.run(`
      CREATE TABLE IF NOT EXISTS product_reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        productId INTEGER NOT NULL,
        author TEXT,
        rating REAL,
        title TEXT,
        content TEXT,
        date TEXT,
        helpful INTEGER DEFAULT 0,
        verified BOOLEAN DEFAULT 0,
        FOREIGN KEY (productId) REFERENCES products(id)
      )
    `)

    db.run(`
      CREATE TABLE IF NOT EXISTS cart_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        productId INTEGER NOT NULL,
        quantity INTEGER DEFAULT 1,
        addedAt INTEGER,
        FOREIGN KEY (productId) REFERENCES products(id)
      )
    `)

    db.run(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        productId INTEGER NOT NULL UNIQUE,
        addedAt INTEGER,
        FOREIGN KEY (productId) REFERENCES products(id)
      )
    `)

    db.run(`
      CREATE TABLE IF NOT EXISTS product_images (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        productId INTEGER NOT NULL,
        imageUrl TEXT,
        position INTEGER DEFAULT 0,
        FOREIGN KEY (productId) REFERENCES products(id)
      )
    `)
  })

  // Generate and insert products
  const adjectives = ["Premium", "Professional", "Deluxe", "Ultra", "Elite", "Supreme", "Advanced", "Luxury"]
  const nouns = ["Device", "Tool", "System", "Kit", "Set", "Collection", "Bundle", "Suite"]
  const colors = ["Black", "White", "Blue", "Red", "Green", "Gray", "Silver", "Gold", "Rose Gold", "Navy"]
  const materials = ["Aluminum", "Stainless Steel", "Plastic", "Leather", "Cotton", "Polyester", "Wood", "Glass"]
  const brands = ["TechPro", "SmartLife", "EcoWare", "DualX", "VentureLux", "ProGear", "ZenZone", "Elite+"]
  const origins = ["USA", "Japan", "Germany", "Italy", "China", "South Korea", "India", "Sweden"]

  const reviewTitles = [
    "Excellent product!",
    "Great quality",
    "Highly recommended",
    "Very satisfied",
    "Worth the money",
    "Good value",
    "Impressive design",
    "Fast delivery",
    "Better than expected",
    "Love it!",
  ]
  const reviewTexts = [
    "This product exceeded my expectations. The quality is outstanding and the delivery was prompt.",
    "Amazing! I've been using this for a few weeks and it works perfectly. Highly recommend to everyone.",
    "Good product overall. Arrived on time and well-packaged.",
    "Fantastic! Exactly what I was looking for. Great customer service too.",
    "Very happy with this purchase. Will definitely buy again.",
  ]
  const firstNames = ["John", "Sarah", "Michael", "Emma", "David", "Lisa", "James", "Amanda", "Robert", "Jessica"]
  const lastNames = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Rodriguez",
    "Martinez",
  ]

  const stmt = db.prepare(`
    INSERT INTO products (
      name, description, price, originalPrice, category, rating, reviews, stock, sku,
      createdAt, imageUrl, weight, dimensionWidth, dimensionHeight, dimensionDepth,
      color, material, brand, warranty, shippingTime, returnable, exchange, inStock,
      bestseller, eco_friendly, handmade, productionYear, origin, tags
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  const categories = Object.keys(categoryImages)

  for (let i = 0; i < 100; i++) {
    const categoryIndex = Math.floor(Math.random() * categories.length)
    const category = categories[categoryIndex]
    const imageUrls = categoryImages[category]
    const imageUrl = imageUrls[i % imageUrls.length]
    const filename = `product-${i + 1}.jpg`

    // Download image
    if (!fs.existsSync(path.join(imageDir, filename))) {
      await downloadImage(imageUrl, filename)
    }

    const adjIndex = Math.floor(Math.random() * adjectives.length)
    const nounIndex = Math.floor(Math.random() * nouns.length)
    const productName = `${adjectives[adjIndex]} ${nouns[nounIndex]} ${i + 1}`

    const basePrice = Math.random() * 900 + 50
    const discount = Math.random() > 0.7 ? Math.random() * 0.3 : 0
    const price = Math.round(basePrice * (1 - discount) * 100) / 100
    const originalPrice = Math.round(basePrice * 100) / 100

    const description = generateProductDescription(category, productName)

    stmt.run(
      productName,
      description,
      price,
      originalPrice,
      category,
      Math.round((Math.random() * 2 + 3.5) * 10) / 10,
      Math.floor(Math.random() * 500) + 10,
      Math.floor(Math.random() * 100),
      `SKU-${String(i + 1).padStart(6, "0")}`,
      new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      `/api/images/${filename}`,
      Math.round((Math.random() * 5 + 0.5) * 100) / 100,
      Math.round(Math.random() * 30 + 10),
      Math.round(Math.random() * 40 + 15),
      Math.round(Math.random() * 25 + 5),
      colors[Math.floor(Math.random() * colors.length)],
      materials[Math.floor(Math.random() * materials.length)],
      brands[Math.floor(Math.random() * brands.length)],
      Math.floor(Math.random() * 48) + 6,
      Math.floor(Math.random() * 14) + 1,
      Math.random() > 0.2 ? 1 : 0,
      Math.random() > 0.3 ? 1 : 0,
      Math.random() * 100 > 20 ? 1 : 0,
      Math.random() > 0.85 ? 1 : 0,
      Math.random() > 0.7 ? 1 : 0,
      Math.random() > 0.8 ? 1 : 0,
      Math.floor(Math.random() * 5) + 2020,
      origins[Math.floor(Math.random() * origins.length)],
      JSON.stringify(
        Array.from(
          { length: Math.floor(Math.random() * 4) + 1 },
          () => ["Premium", "Eco-Friendly", "Bestseller", "New"][Math.floor(Math.random() * 4)],
        ),
      ),
    )

    if ((i + 1) % 10 === 0) {
      console.log(`[v0] Inserted ${i + 1} products...`)
    }
  }

  stmt.finalize(() => {
    console.log("[v0] All products inserted")

    // Insert reviews for each product
    const reviewStmt = db.prepare(`
      INSERT INTO product_reviews (productId, author, rating, title, content, date, helpful, verified)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)

    let reviewsCount = 0
    for (let productId = 1; productId <= 100; productId++) {
      const reviewCount = Math.floor(Math.random() * 1000) + 150
      for (let j = 0; j < reviewCount; j++) {
        reviewStmt.run(
          productId,
          `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
          Math.floor(Math.random() * 2) + 3 + Math.random(),
          reviewTitles[Math.floor(Math.random() * reviewTitles.length)],
          reviewTexts[Math.floor(Math.random() * reviewTexts.length)],
          new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString(),
          Math.floor(Math.random() * 50),
          Math.random() > 0.3 ? 1 : 0,
        )
        reviewsCount++
      }
    }

    reviewStmt.finalize(() => {
      console.log(`[v0] Inserted ${reviewsCount} reviews`)

      // Insert product images (at least 5 images per product)
      const imageStmt = db.prepare(`
        INSERT INTO product_images (productId, imageUrl, position)
        VALUES (?, ?, ?)
      `)

      let imagesCount = 0
      for (let productId = 1; productId <= 100; productId++) {
        // Each product gets 5-7 images
        const numImages = Math.floor(Math.random() * 3) + 5 // 5 to 7 images
        
        // Create a set to avoid duplicate images for the same product
        const usedImageIndices = new Set()
        
        // First image is always the product's own image (product-{productId}.jpg)
        const primaryImage = `product-${productId}.jpg`
        imageStmt.run(productId, `/api/images/${primaryImage}`, 0)
        imagesCount++
        usedImageIndices.add(productId)
        
        // Add 4-6 more random images
        for (let j = 1; j < numImages; j++) {
          let imageIndex
          do {
            imageIndex = Math.floor(Math.random() * 100) + 1
          } while (usedImageIndices.has(imageIndex))
          
          usedImageIndices.add(imageIndex)
          const imageFilename = `product-${imageIndex}.jpg`
          imageStmt.run(productId, `/api/images/${imageFilename}`, j)
          imagesCount++
        }
      }

      imageStmt.finalize(() => {
        console.log(`[v0] Inserted ${imagesCount} product images`)
        console.log("[v0] Database seeding complete!")
        db.close()
      })
    })
  })
}

seedDatabase().catch(console.error)
