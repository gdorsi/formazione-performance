import { create } from "zustand"
import type { Person, Task } from "./types"

export interface ScheduleStore {
  // State
  people: Person[]
  tasks: Task[]
  personFilter: string
  dateRange: { startDate: string; endDate: string }
  isLoading: boolean
  error: string | null

  // Actions
  setPeople: (people: Person[]) => void
  setTasks: (tasks: Task[]) => void
  setPersonFilter: (filter: string) => void
  setDateRange: (range: { startDate: string; endDate: string }) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void

  // Async actions
  fetchPeople: () => Promise<void>
  fetchTasks: (startDate: string, endDate: string) => Promise<void>
  toggleTaskDone: (taskId: number) => Promise<void>
}

export const useScheduleStore = create<ScheduleStore>((set, get) => ({
  // Initial state
  people: [],
  tasks: [],
  personFilter: "",
  dateRange: { startDate: "", endDate: "" },
  isLoading: false,
  error: null,

  // Basic setters
  setPeople: (people) => set({ people }),
  setTasks: (tasks) => set({ tasks }),
  setPersonFilter: (filter) => set({ personFilter: filter }),
  setDateRange: (range) => set({ dateRange: range }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  // Fetch people from API
  fetchPeople: async () => {
    try {
      set({ isLoading: true, error: null })
      const response = await fetch("/api/people")

      if (!response.ok) {
        throw new Error("Failed to fetch people")
      }

      const data = await response.json()
      set({ people: data.people, isLoading: false })
    } catch (error) {
      console.error("Error fetching people:", error)
      set({
        error: error instanceof Error ? error.message : "Failed to fetch people",
        isLoading: false,
      })
    }
  },

  // Fetch tasks from API with date range filter
  fetchTasks: async (startDate: string, endDate: string) => {
    try {
      set({ isLoading: true, error: null })
      const url = `/api/tasks?startDate=${startDate}&endDate=${endDate}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error("Failed to fetch tasks")
      }

      const data = await response.json()
      set({
        tasks: data.tasks,
        dateRange: { startDate, endDate },
        isLoading: false,
      })
    } catch (error) {
      console.error("Error fetching tasks:", error)
      set({
        error: error instanceof Error ? error.message : "Failed to fetch tasks",
        isLoading: false,
      })
    }
  },

  // Toggle task done status with optimistic update
  toggleTaskDone: async (taskId: number) => {
    const { tasks } = get()
    const task = tasks.find((t) => t.id === taskId)

    if (!task) return

    // Optimistic update
    const newDoneStatus = !task.done
    set({
      tasks: tasks.map((t) => (t.id === taskId ? { ...t, done: newDoneStatus } : t)),
    })

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: newDoneStatus }),
      })

      if (!response.ok) {
        throw new Error("Failed to update task")
      }

      const data = await response.json()

      // Update with server response
      set({
        tasks: tasks.map((t) => (t.id === taskId ? data.task : t)),
      })
    } catch (error) {
      console.error("Error toggling task:", error)

      // Revert optimistic update on error
      set({
        tasks: tasks.map((t) => (t.id === taskId ? task : t)),
        error: "Failed to update task",
      })
    }
  },
}))
