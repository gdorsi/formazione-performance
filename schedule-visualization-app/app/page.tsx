"use client"

import { useEffect } from "react"
import { useScheduleStore } from "@/lib/store"
import { PersonFilter } from "@/components/person-filter"
import { ScheduleGrid } from "@/components/schedule-grid"
import { getThreeMonthRange } from "@/lib/date-utils"
import { Loader2 } from "lucide-react"

export default function SchedulePage() {
  const fetchPeople = useScheduleStore((state) => state.fetchPeople)
  const fetchTasks = useScheduleStore((state) => state.fetchTasks)
  const isLoading = useScheduleStore((state) => state.isLoading)
  const error = useScheduleStore((state) => state.error)
  const people = useScheduleStore((state) => state.people)

  useEffect(() => {
    // Initialize data on mount
    const initializeData = async () => {
      await fetchPeople()

      const { startDate, endDate } = getThreeMonthRange()
      await fetchTasks(startDate, endDate)
    }

    initializeData()
  }, [fetchPeople, fetchTasks])

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="max-w-[95vw] mx-auto space-y-6">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Schedule Viewer</h1>
          <p className="text-muted-foreground">
            View and manage tasks for {people.length.toLocaleString()} people across multiple days
          </p>
        </header>

        {error && (
          <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg">
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        <PersonFilter />

        {isLoading && people.length === 0 ? (
          <div className="flex items-center justify-center h-64 gap-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="text-muted-foreground">Loading schedule data...</span>
          </div>
        ) : (
          <ScheduleGrid />
        )}
      </div>
    </main>
  )
}
