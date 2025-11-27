import { getCartItems, addToCart } from "@/lib/models/cart.model"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const cartItems = await getCartItems()
    return NextResponse.json(cartItems)
  } catch (error) {
    console.error("[v0] Error fetching cart:", error)
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { productId, quantity } = await request.json()

    const cartItems = await addToCart(productId, quantity || 1)
    return NextResponse.json(cartItems)
  } catch (error) {
    console.error("[v0] Error adding to cart:", error)
    return NextResponse.json({ error: "Failed to add to cart" }, { status: 500 })
  }
}
