import Database from "better-sqlite3"
import path from "path"

const dbPath = path.join(process.cwd(), "data", "schedule.db")

let db: Database.Database | null = null

export function getDatabase() {
  if (!db) {
    db = new Database(dbPath)
    db.pragma("journal_mode = WAL")
    initializeDatabase()
  }
  return db
}

function initializeDatabase() {
  if (!db) return

  // Create people table
  db.exec(`
    CREATE TABLE IF NOT EXISTS people (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  // Create tasks table
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      person_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      name TEXT NOT NULL,
      done BOOLEAN NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (person_id) REFERENCES people(id)
    );
  `)

  // Create indexes
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_people_name ON people(name);
    CREATE INDEX IF NOT EXISTS idx_tasks_person_date ON tasks(person_id, date);
    CREATE INDEX IF NOT EXISTS idx_tasks_date ON tasks(date);
  `)
}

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
