# Factory Task Control Panel

A production task management system for factory supervisors handling 100–500 tasks/day.

## Tech Stack

- **Frontend:** SvelteKit + Tailwind CSS + ShadCN + Lucide Icons + Chart.js
- **Backend:** Directus (headless CMS) + SQLite
- **Infrastructure:** Docker

## Setup Instructions

### Prerequisites

- Node.js 18+
- Docker Desktop

### Backend (Directus)

```bash
cd backend
docker-compose up -d
```

Directus runs at http://localhost:8055

- Email: admin@factory.com
- Password: admin123

### Frontend (Svelte)

```bash
cd frontend
npm install
npm run dev
```

App runs at http://localhost:5173

## Features

- Dashboard with real-time stats
- High-density task table (50-100 tasks)
- Inline status updates
- Bulk actions
- Filters & search
- Create/Edit task drawer
- Charts: status, priority, timeline

## Demo Video

[Watch Demo](https://www.loom.com/share/e7b3dffb523d4f6bb386d84454fcaa26)
