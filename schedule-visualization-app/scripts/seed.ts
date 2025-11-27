import { getDatabase } from "../lib/db"
import { formatDate } from "../lib/date-utils"
import fs from "fs"
import path from "path"

const PEOPLE_COUNT = 500

const FIRST_NAMES = [
  "James",
  "Mary",
  "John",
  "Patricia",
  "Robert",
  "Jennifer",
  "Michael",
  "Linda",
  "William",
  "Barbara",
  "David",
  "Elizabeth",
  "Richard",
  "Susan",
  "Joseph",
  "Jessica",
  "Thomas",
  "Sarah",
  "Charles",
  "Karen",
  "Christopher",
  "Nancy",
  "Daniel",
  "Lisa",
  "Matthew",
  "Betty",
  "Anthony",
  "Margaret",
  "Mark",
  "Sandra",
  "Donald",
  "Ashley",
  "Steven",
  "Kimberly",
  "Paul",
  "Emily",
  "Andrew",
  "Donna",
  "Joshua",
  "Michelle",
  "Kenneth",
  "Dorothy",
  "Kevin",
  "Carol",
  "Brian",
  "Amanda",
  "George",
  "Melissa",
  "Edward",
  "Deborah",
  "Ronald",
  "Stephanie",
  "Timothy",
  "Rebecca",
  "Jason",
  "Sharon",
  "Jeffrey",
  "Laura",
  "Ryan",
  "Cynthia",
  "Jacob",
  "Kathleen",
  "Gary",
  "Amy",
  "Nicholas",
  "Shirley",
  "Eric",
  "Angela",
  "Jonathan",
  "Helen",
  "Stephen",
  "Anna",
  "Larry",
  "Brenda",
  "Justin",
  "Pamela",
  "Scott",
  "Nicole",
  "Brandon",
  "Emma",
]

const LAST_NAMES = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Perez",
  "Thompson",
  "White",
  "Harris",
  "Sanchez",
  "Clark",
  "Ramirez",
  "Lewis",
  "Robinson",
  "Walker",
  "Young",
  "Allen",
  "King",
  "Wright",
  "Scott",
  "Torres",
  "Nguyen",
  "Hill",
  "Flores",
  "Green",
  "Adams",
  "Nelson",
  "Baker",
  "Hall",
  "Rivera",
  "Campbell",
  "Mitchell",
  "Carter",
  "Roberts",
  "Gomez",
  "Phillips",
  "Evans",
  "Turner",
  "Diaz",
  "Parker",
  "Cruz",
  "Edwards",
  "Collins",
  "Reyes",
  "Stewart",
  "Morris",
  "Morales",
  "Murphy",
  "Cook",
  "Rogers",
  "Gutierrez",
  "Ortiz",
  "Morgan",
  "Cooper",
  "Peterson",
  "Bailey",
  "Reed",
  "Kelly",
  "Howard",
  "Ramos",
  "Kim",
  "Cox",
  "Ward",
  "Richardson",
]

const TASK_TYPES = [
  "Review",
  "Meeting",
  "Documentation",
  "Development",
  "Testing",
  "Planning",
  "Analysis",
  "Design",
  "Implementation",
  "Deployment",
  "Research",
  "Training",
]

function generateRandomName(): string {
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)]
  return `${firstName} ${lastName}`
}

function generateTaskName(): string {
  const type = TASK_TYPES[Math.floor(Math.random() * TASK_TYPES.length)]
  const number = Math.floor(Math.random() * 1000) + 1
  return `${type} #${number}`
}

async function seed() {
  console.log("Starting database seed...")

  // Ensure data directory exists
  const dataDir = path.join(process.cwd(), "data")
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  const db = getDatabase()

  // Clear existing data
  console.log("Clearing existing data...")
  db.exec("DELETE FROM tasks")
  db.exec("DELETE FROM people")

  // Generate 5,000 people
  console.log("Generating 5,000 people...")
  const insertPerson = db.prepare("INSERT INTO people (name) VALUES (?)")
  const insertMany = db.transaction((people: string[]) => {
    for (const name of people) {
      insertPerson.run(name)
    }
  })

  const peopleNames: string[] = []
  for (let i = 0; i < PEOPLE_COUNT; i++) {
    peopleNames.push(generateRandomName())
  }
  insertMany(peopleNames)

  console.log(`Created ${peopleNames.length} people`)

  // Get all person IDs
  const people = db.prepare("SELECT id FROM people").all() as { id: number }[]

  // Generate date range for 3 months (previous, current, next)
  const today = new Date()
  const startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1)
  const endDate = new Date(today.getFullYear(), today.getMonth() + 2, 0)

  const dates: string[] = []
  const current = new Date(startDate)
  while (current <= endDate) {
    dates.push(formatDate(current))
    current.setDate(current.getDate() + 1)
  }

  console.log(`Generating tasks for ${dates.length} days...`)

  // Generate 8 tasks per person per day
  const insertTask = db.prepare("INSERT INTO tasks (person_id, date, name, done) VALUES (?, ?, ?, ?)")

  const insertTasksBatch = db.transaction((tasks: Array<[number, string, string, number]>) => {
    for (const task of tasks) {
      insertTask.run(...task)
    }
  })

  let totalTasks = 0
  const batchSize = 10000
  let batch: Array<[number, string, string, number]> = []

  for (const person of people) {
    for (const date of dates) {
      for (let i = 0; i < 6; i++) {
        const done = Math.random() < 0.3 ? 1 : 0 // 30% chance of being done
        batch.push([person.id, date, generateTaskName(), done])

        if (batch.length >= batchSize) {
          insertTasksBatch(batch)
          totalTasks += batch.length
          console.log(`Inserted ${totalTasks.toLocaleString()} tasks...`)
          batch = []
        }
      }
    }
  }

  // Insert remaining tasks
  if (batch.length > 0) {
    insertTasksBatch(batch)
    totalTasks += batch.length
  }

  console.log(`\n✅ Seed completed successfully!`)
  console.log(`   - Created ${people.length.toLocaleString()} people`)
  console.log(`   - Created ${totalTasks.toLocaleString()} tasks`)
  console.log(`   - Date range: ${dates[0]} to ${dates[dates.length - 1]}`)

  db.close()
}

seed().catch(console.error)
