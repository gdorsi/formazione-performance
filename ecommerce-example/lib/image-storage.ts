import fs from "fs"
import path from "path"
import fetch from "node-fetch"

const imageDir = path.join(process.cwd(), "data", "images")

// Ensure image directory exists
export function ensureImageDir() {
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir, { recursive: true })
  }
}

export async function downloadAndStoreImage(imageUrl: string, filename: string): Promise<Buffer | null> {
  try {
    ensureImageDir()

    const response = await fetch(imageUrl)
    if (!response.ok) {
      console.error(`[v0] Failed to download image from ${imageUrl}`)
      return null
    }

    const buffer = await response.buffer()
    const filepath = path.join(imageDir, filename)

    fs.writeFileSync(filepath, buffer)
    return buffer
  } catch (error) {
    console.error(`[v0] Error downloading image from ${imageUrl}:`, error)
    return null
  }
}

export function getImageBuffer(filename: string): Buffer | null {
  try {
    const filepath = path.join(imageDir, filename)
    if (fs.existsSync(filepath)) {
      return fs.readFileSync(filepath)
    }
  } catch (error) {
    console.error(`[v0] Error reading image file ${filename}:`, error)
  }
  return null
}

export function getImagePath(filename: string): string {
  return path.join(imageDir, filename)
}
