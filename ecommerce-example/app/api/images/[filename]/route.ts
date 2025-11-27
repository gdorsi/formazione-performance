import { getImageData } from "@/lib/models/image.model"
import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ filename: string }> }) {
  try {
    const { filename } = await params
    const imageData = await getImageData(filename)

    if (!imageData) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 })
    }

    return new NextResponse(imageData.buffer as BodyInit, {
      headers: {
        "Content-Type": imageData.mimeType,
        "Cache-Control": "public, max-age=31536000",
      },
    })
  } catch (error) {
    console.error("[v0] Error serving image:", error)
    return NextResponse.json({ error: "Failed to serve image" }, { status: 500 })
  }
}
