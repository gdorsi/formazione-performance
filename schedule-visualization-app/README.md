# Schedule Viewer

A high-performance Next.js application for visualizing task schedules across thousands of people and multiple days. Built with React virtualization for optimal performance.

## Features

- **Virtualized Rendering**: Efficiently displays 5,000+ people and their tasks using @tanstack/react-virtual
- **Real-time Filtering**: Client-side person name filtering with instant results
- **Task Management**: Click tasks to toggle completion status
- **SQLite Database**: Server-side persistence with optimized queries and indexes
- **Responsive Design**: Clean, modern UI built with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS v4
- **State**: Zustand
- **Virtualization**: @tanstack/react-virtual
- **Database**: SQLite with better-sqlite3
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository and install dependencies:

\`\`\`bash
npm install
\`\`\`

2. Create the data directory and seed the database:

\`\`\`bash
mkdir -p data
npm run seed
\`\`\`

This will create 5,000 people with 8 tasks each per day for 3 months (approximately 3.6 million tasks).

3. Start the development server:

\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── people/route.ts        # GET people endpoint
│   │   └── tasks/
│   │       ├── route.ts           # GET tasks with date filtering
│   │       └── [id]/route.ts      # PATCH task done status
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Main schedule page
│   └── globals.css                # Global styles
├── components/
│   ├── person-filter.tsx          # Person name filter input
│   ├── schedule-cell.tsx          # Individual task cell
│   └── schedule-grid.tsx          # Virtualized grid component
├── lib/
│   ├── db.ts                      # Database connection and schema
│   ├── date-utils.ts              # Date helper functions
│   ├── store.ts                   # Zustand state management
│   └── types.ts                   # TypeScript interfaces
├── scripts/
│   └── seed.ts                    # Database seeding script
└── data/
    └── schedule.db                # SQLite database (created by seed)
\`\`\`

## API Endpoints

### GET /api/people

Returns all people ordered by name.

**Response:**
\`\`\`json
{
  "people": [
    { "id": 1, "name": "John Smith" },
    ...
  ]
}
\`\`\`

### GET /api/tasks?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD

Returns tasks within the specified date range.

**Query Parameters:**
- `startDate` (required): ISO date string
- `endDate` (required): ISO date string

**Response:**
\`\`\`json
{
  "tasks": [
    {
      "id": 1,
      "person_id": 1,
      "date": "2024-01-15",
      "name": "Review #123",
      "done": false
    },
    ...
  ]
}
\`\`\`

### PATCH /api/tasks/[id]

Updates a task's done status.

**Request Body:**
\`\`\`json
{
  "done": true
}
\`\`\`

**Response:**
\`\`\`json
{
  "task": {
    "id": 1,
    "person_id": 1,
    "date": "2024-01-15",
    "name": "Review #123",
    "done": true
  }
}
\`\`\`

## Performance

The application uses several optimization techniques:

- **Virtualization**: Only renders visible rows and columns
- **Database Indexes**: Optimized queries with indexes on person_id, date, and name
- **Optimistic Updates**: Instant UI feedback for task toggles
- **Memoization**: React.memo prevents unnecessary re-renders
- **Zustand Selectors**: Efficient state subscriptions

## Database Schema

### People Table
\`\`\`sql
CREATE TABLE people (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_people_name ON people(name);
\`\`\`

### Tasks Table
\`\`\`sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  name TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (person_id) REFERENCES people(id)
);
CREATE INDEX idx_tasks_person_date ON tasks(person_id, date);
CREATE INDEX idx_tasks_date ON tasks(date);
\`\`\`

## License

MIT
