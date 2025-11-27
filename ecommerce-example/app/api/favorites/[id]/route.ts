import { removeFavorite } from "@/lib/models/favorite.model"
import { NextResponse } from "next/server"

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const productId = Number.parseInt(id)
    const favorites = await removeFavorite(productId)
    return NextResponse.json(favorites)
  } catch (error) {
    console.error("[v0] Error removing favorite:", error)
    return NextResponse.json({ error: "Failed to remove favorite" }, { status: 500 })
  }
}
