import sqlite3 from "sqlite3"
import path from "path"

const dbPath = path.join(process.cwd(), "data", "products.db")

let db: sqlite3.Database | null = null

export function getDb(): sqlite3.Database {
  if (!db) {
    db = new sqlite3.Database(dbPath)
  }
  return db
}

export function runQuery(query: string, params: any[] = []): Promise<void> {
  return new Promise((resolve, reject) => {
    getDb().run(query, params, (err) => {
      if (err) reject(err)
      else resolve()
    })
  })
}

export function getQuery<T>(query: string, params: any[] = []): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    getDb().get(query, params, (err, row) => {
      if (err) reject(err)
      else resolve(row as T | undefined)
    })
  })
}

export function allQuery<T>(query: string, params: any[] = []): Promise<T[]> {
  return new Promise((resolve, reject) => {
    getDb().all(query, params, (err, rows) => {
      if (err) reject(err)
      else resolve((rows || []) as T[])
    })
  })
}

export async function initializeDatabase() {
  // Products table
  await runQuery(`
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
      image BLOB,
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

  // Product reviews table
  await runQuery(`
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

  // Cart items table
  await runQuery(`
    CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER NOT NULL,
      quantity INTEGER DEFAULT 1,
      addedAt INTEGER,
      FOREIGN KEY (productId) REFERENCES products(id)
    )
  `)

  // Favorites table
  await runQuery(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER NOT NULL UNIQUE,
      addedAt INTEGER,
      FOREIGN KEY (productId) REFERENCES products(id)
    )
  `)

  // Product images table (for multiple images per product)
  await runQuery(`
    CREATE TABLE IF NOT EXISTS product_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER NOT NULL,
      image BLOB,
      imageUrl TEXT,
      position INTEGER DEFAULT 0,
      FOREIGN KEY (productId) REFERENCES products(id)
    )
  `)
}

export async function closeDatabase() {
  if (db) {
    return new Promise<void>((resolve, reject) => {
      db!.close((err) => {
        if (err) reject(err)
        else {
          db = null
          resolve()
        }
      })
    })
  }
}
