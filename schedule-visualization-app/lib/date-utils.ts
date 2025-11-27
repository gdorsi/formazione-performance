export function generateDateRange(startDate: Date, endDate: Date): string[] {
  const dates: string[] = []
  const current = new Date(startDate)

  while (current <= endDate) {
    dates.push(formatDate(current))
    current.setDate(current.getDate() + 1)
  }

  return dates
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0]
}

export function formatDateDisplay(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

export function getThreeMonthRange(): { startDate: string; endDate: string } {
  const today = new Date()

  // Start from previous month
  const startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1)

  // End at next month
  const endDate = new Date(today.getFullYear(), today.getMonth() + 2, 0)

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  }
}

export function addMonths(date: Date, months: number): Date {
  const newDate = new Date(date)
  newDate.setMonth(newDate.getMonth() + months)
  return newDate
}
