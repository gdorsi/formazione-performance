"use client"

import React from "react"
import { useScheduleStore } from "@/lib/store"
import { cn } from "@/lib/utils"

interface ScheduleCellProps {
  personId: number
  date: string
}

export const ScheduleCell = React.memo(function ScheduleCell({ personId, date }: ScheduleCellProps) {
  const tasks = useScheduleStore((state) => state.tasks)
  const toggleTaskDone = useScheduleStore((state) => state.toggleTaskDone)

  const tasksForCell = tasks.filter((task) => task.person_id === personId && task.date === date)

  if (tasksForCell.length === 0) {
    return <div className="h-full min-h-[80px] border-r border-b border-border bg-background" />
  }

  return (
    <div className="h-full min-h-[80px] border-r border-b border-border bg-background p-1">
      <div className="flex flex-col gap-0.5">
        {tasksForCell.map((task) => (
          <button
            key={task.id}
            onClick={() => {
              toggleTaskDone(task.id)
              console.log("Toggled", task.id)
            }}
            className={cn(
              "text-xs text-left px-1.5 rounded hover:bg-accent transition-colors cursor-pointer",
              task.done && "line-through opacity-50 text-muted-foreground",
            )}
            style={{
              fontSize: "10px",
            }}
            title={`Click to mark as ${task.done ? "not done" : "done"}`}
          >
            {task.name}
          </button>
        ))}
      </div>
    </div>
  )
})
