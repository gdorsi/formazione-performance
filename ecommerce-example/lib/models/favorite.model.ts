import { allQuery, runQuery } from "@/lib/db"

export async function getFavorites(): Promise<number[]> {
  const favorites = await allQuery<{ productId: number }>("SELECT productId FROM favorites")
  return favorites.map((f) => f.productId)
}

export async function addFavorite(productId: number): Promise<number[]> {
  // Check if already favorited
  const existing = await allQuery<{ productId: number }>("SELECT * FROM favorites WHERE productId = ?", [productId])

  if (existing.length === 0) {
    await runQuery("INSERT INTO favorites (productId, addedAt) VALUES (?, ?)", [productId, Date.now()])
  }

  return await getFavorites()
}

export async function removeFavorite(productId: number): Promise<number[]> {
  await runQuery("DELETE FROM favorites WHERE productId = ?", [productId])
  return await getFavorites()
}


