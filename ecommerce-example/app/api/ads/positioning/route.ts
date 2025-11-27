import { getAdPositioningConfig } from "@/lib/models/ad-positioning.model"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const config = await getAdPositioningConfig()
    return NextResponse.json(config)
  } catch (error) {
    console.error("[v0] Error fetching ad positioning config:", error)
    return NextResponse.json({ error: "Failed to fetch ad positioning config" }, { status: 500 })
  }
}

