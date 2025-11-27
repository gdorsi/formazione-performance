import { getProducts } from "@/lib/models/product.model"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const skip = Number.parseInt(searchParams.get("skip") || "0")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    const products = await getProducts(category || undefined, skip, limit)
    return NextResponse.json(products)
  } catch (error) {
    console.error("[v0] Error fetching products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
