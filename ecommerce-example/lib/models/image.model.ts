import fs from "fs"
import path from "path"

const imageDir = path.join(process.cwd(), "data", "images")

export interface ImageData {
  buffer: Buffer
  mimeType: string
}

export async function getImageData(filename: string): Promise<ImageData | null>  {
  const filepath = path.join(imageDir, filename)

  // Prevent directory traversal
  if (!filepath.startsWith(imageDir)) {
    return null
  }

  if (!fs.existsSync(filepath)) {
    return null
  }

  const buffer = await fs.promises.readFile(filepath)
  const ext = path.extname(filename).toLowerCase()
  const mimeTypes: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
  }

  // Simulate a slow database query
  await new Promise((resolve) => setTimeout(resolve, 200))

  return {
    buffer,
    mimeType: mimeTypes[ext] || "application/octet-stream",
  }
}

