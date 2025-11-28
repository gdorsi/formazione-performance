import { allQuery, runQuery } from "@/lib/db"

export interface CartItem {
  id: number
  productId: number
  quantity: number
  addedAt: number
}

export async function getCartItems(): Promise<CartItem[]> {
  return await allQuery<CartItem>("SELECT * FROM cart_items")
}

export async function addToCart(productId: number, quantity: number = 1): Promise<CartItem[]> {
  // Check if item already in cart
  const existing = await allQuery<CartItem>("SELECT * FROM cart_items WHERE productId = ?", [productId])

  if (existing.length > 0) {
    await runQuery("UPDATE cart_items SET quantity = quantity + ? WHERE productId = ?", [quantity, productId])
  } else {
    await runQuery("INSERT INTO cart_items (productId, quantity, addedAt) VALUES (?, ?, ?)", [
      productId,
      quantity,
      Date.now(),
    ])
  }

  return await getCartItems()
}

export async function removeFromCart(productId: number): Promise<CartItem[]> {
  await runQuery("DELETE FROM cart_items WHERE productId = ?", [productId])
  return await getCartItems()
}

export async function updateCartItem(productId: number, quantity: number): Promise<CartItem[]> {
  if (quantity <= 0) {
    await runQuery("DELETE FROM cart_items WHERE productId = ?", [productId])
  } else {
    await runQuery("UPDATE cart_items SET quantity = ? WHERE productId = ?", [quantity, productId])
  }

  return await getCartItems()
}


