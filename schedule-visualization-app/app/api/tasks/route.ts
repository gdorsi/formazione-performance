import { NextResponse } from "next/server"
import { getDatabase, type Task } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")

    if (!startDate || !endDate) {
      return NextResponse.json({ error: "startDate and endDate are required" }, { status: 400 })
    }

    const db = getDatabase()
    const tasks = db
      .prepare(
        `SELECT id, person_id, date, name, done 
         FROM tasks 
         WHERE date >= ? AND date <= ?
         ORDER BY date, person_id`,
      )
      .all(startDate, endDate) as Task[]

    return NextResponse.json({ tasks })
  } catch (error) {
    console.error("Error fetching tasks:", error)
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 })
  }
}
