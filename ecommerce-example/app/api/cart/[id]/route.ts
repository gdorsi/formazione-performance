import { removeFromCart, updateCartItem } from "@/lib/models/cart.model"
import { NextResponse } from "next/server"

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const productId = Number.parseInt(id)
    const cartItems = await removeFromCart(productId)
    return NextResponse.json(cartItems)
  } catch (error) {
    console.error("[v0] Error removing from cart:", error)
    return NextResponse.json({ error: "Failed to remove from cart" }, { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const productId = Number.parseInt(id)
    const { quantity } = await request.json()

    const cartItems = await updateCartItem(productId, quantity)
    return NextResponse.json(cartItems)
  } catch (error) {
    console.error("[v0] Error updating cart:", error)
    return NextResponse.json({ error: "Failed to update cart" }, { status: 500 })
  }
}
