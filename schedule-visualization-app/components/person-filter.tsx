"use client"

import { useScheduleStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function PersonFilter() {
  const personFilter = useScheduleStore((state) => state.personFilter)
  const setPersonFilter = useScheduleStore((state) => state.setPersonFilter)

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="person-filter">Filter by person name</Label>
      <Input
        id="person-filter"
        type="text"
        placeholder="Search people..."
        value={personFilter}
        onChange={(e) => setPersonFilter(e.target.value)}
        className="max-w-sm"
      />
    </div>
  )
}
