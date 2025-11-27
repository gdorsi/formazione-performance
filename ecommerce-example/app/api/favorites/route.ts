import { getFavorites, addFavorite } from "@/lib/models/favorite.model"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const favorites = await getFavorites()
    return NextResponse.json(favorites)
  } catch (error) {
    console.error("[v0] Error fetching favorites:", error)
    return NextResponse.json({ error: "Failed to fetch favorites" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { productId } = await request.json()

    const favorites = await addFavorite(productId)
    return NextResponse.json(favorites)
  } catch (error) {
    console.error("[v0] Error adding favorite:", error)
    return NextResponse.json({ error: "Failed to add favorite" }, { status: 500 })
  }
}
