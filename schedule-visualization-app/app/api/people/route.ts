import { NextResponse } from "next/server"
import { getDatabase, type Person } from "@/lib/db"

export async function GET() {
  try {
    const db = getDatabase()
    const people = db.prepare("SELECT id, name FROM people ORDER BY name").all() as Person[]

    return NextResponse.json({ people })
  } catch (error) {
    console.error("Error fetching people:", error)
    return NextResponse.json({ error: "Failed to fetch people" }, { status: 500 })
  }
}
