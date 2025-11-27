import { NextResponse } from "next/server"
import { getDatabase, type Task } from "@/lib/db"

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const taskId = Number.parseInt(id, 10)

    if (isNaN(taskId)) {
      return NextResponse.json({ error: "Invalid task ID" }, { status: 400 })
    }

    const body = await request.json()
    const { done } = body

    if (typeof done !== "boolean") {
      return NextResponse.json({ error: "done must be a boolean" }, { status: 400 })
    }

    const db = getDatabase()

    // Update the task
    const result = db.prepare("UPDATE tasks SET done = ? WHERE id = ?").run(done ? 1 : 0, taskId)

    if (result.changes === 0) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 })
    }

    // Return the updated task
    const task = db.prepare("SELECT id, person_id, date, name, done FROM tasks WHERE id = ?").get(taskId) as Task

    return NextResponse.json({ task })
  } catch (error) {
    console.error("Error updating task:", error)
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 })
  }
}
