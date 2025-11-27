"use client"

import { useRef } from "react"
import { useVirtualizer } from "@tanstack/react-virtual"
import { createSelector } from "reselect"
import { ScheduleStore, useScheduleStore } from "@/lib/store"
import { ScheduleCell } from "./schedule-cell"
import { formatDateDisplay, generateDateRange } from "@/lib/date-utils"

const PERSON_NAME_WIDTH = 200
const DATE_COLUMN_WIDTH = 120
const ROW_HEIGHT = 100

const getFilteredPeople = createSelector(
  (state: ScheduleStore) => state.people,
  (state: ScheduleStore) => state.personFilter,
  (people, personFilter) => {
    if (!personFilter.trim()) {
      return people
    }
    const filter = personFilter.toLowerCase()
    return people.filter((person) => person.name.toLowerCase().includes(filter))
  },
)

export function ScheduleGrid() {
  const parentRef = useRef<HTMLDivElement>(null)

  const people = useScheduleStore(getFilteredPeople)

  const dateRange = useScheduleStore((state) => state.dateRange)

  const dates =
    dateRange.startDate && dateRange.endDate
      ? generateDateRange(new Date(dateRange.startDate), new Date(dateRange.endDate))
      : []

  // Row virtualizer for people
  const rowVirtualizer = useVirtualizer({
    count: people.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 5,
  })

  // Column virtualizer for dates
  const columnVirtualizer = useVirtualizer({
    horizontal: true,
    count: dates.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => DATE_COLUMN_WIDTH,
    overscan: 3,
  })

  console.log("people", people.length)

  if (people.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        No people found matching your filter.
      </div>
    )
  }

  return (
    <div ref={parentRef} className="relative h-[calc(100vh-200px)] overflow-auto border border-border rounded-lg">
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: `${PERSON_NAME_WIDTH + columnVirtualizer.getTotalSize()}px`,
          position: "relative",
        }}
      >
        {/* Sticky header row with dates */}
        <div
          className="sticky top-0 z-20 bg-muted border-b border-border"
          style={{
            height: `${ROW_HEIGHT}px`,
            display: "flex",
          }}
        >
          {/* Top-left corner cell */}
          <div
            className="sticky left-0 z-30 bg-muted border-r border-border flex items-center justify-center font-semibold"
            style={{ width: `${PERSON_NAME_WIDTH}px` }}
          >
            Person
          </div>

          {/* Date column headers */}
          <div style={{ position: "relative", width: `${columnVirtualizer.getTotalSize()}px` }}>
            {columnVirtualizer.getVirtualItems().map((virtualColumn) => {
              const date = dates[virtualColumn.index]
              return (
                <div
                  key={virtualColumn.key}
                  className="absolute top-0 flex items-center justify-center font-medium text-sm border-r border-border"
                  style={{
                    left: 0,
                    height: `${ROW_HEIGHT}px`,
                    width: `${virtualColumn.size}px`,
                    transform: `translateX(${virtualColumn.start}px)`,
                  }}
                >
                  {formatDateDisplay(date)}
                </div>
              )
            })}
          </div>
        </div>

        {/* Virtualized rows */}
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const person = people[virtualRow.index]

          return (
            <div
              key={virtualRow.key}
              className="absolute top-0 left-0 flex"
              style={{
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start + ROW_HEIGHT}px)`,
              }}
            >
              {/* Person name (sticky left column) */}
              <div
                className="sticky left-0 z-10 bg-background border-r border-b border-border flex items-center px-3 font-medium text-sm"
                style={{ width: `${PERSON_NAME_WIDTH}px` }}
              >
                {person.name}
              </div>

              {/* Virtualized columns for this row */}
              <div style={{ position: "relative", width: `${columnVirtualizer.getTotalSize()}px` }}>
                {columnVirtualizer.getVirtualItems().map((virtualColumn) => {
                  const date = dates[virtualColumn.index]

                  return (
                    <div
                      key={virtualColumn.key}
                      className="absolute top-0"
                      style={{
                        left: 0,
                        width: `${virtualColumn.size}px`,
                        height: `${virtualRow.size}px`,
                        transform: `translateX(${virtualColumn.start}px)`,
                      }}
                    >
                      <ScheduleCell personId={person.id} date={date} />
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
