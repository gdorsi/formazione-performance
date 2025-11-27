export interface Person {
  id: number
  name: string
}

export interface Task {
  id: number
  person_id: number
  date: string
  name: string
  done: boolean
}
