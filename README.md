# Todo App

A full-stack Todo application with authentication, built with Next.js and .NET 10.

## Tech Stack

**Frontend**

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Zustand (state management)
- React Hook Form + Zod (validation)

**Backend**

- .NET 10 (Clean Architecture)
- Entity Framework Core 10
- PostgreSQL
- JWT Authentication (access + refresh tokens)

**Infrastructure**

- Docker + Docker Compose

## Features

- Register and login with JWT auth
- Auto refresh token on expiry
- Create, edit, delete todos
- Set priority (Low, Medium, High)
- Set due date with overdue indicator
- Filter by status and priority
- Search todos
- Loading skeletons
- Toast notifications

## Getting Started

### Prerequisites

- Docker

### Run

```bash
docker compose up --build
```

Frontend: http://localhost:3000
Backend: http://localhost:8080

### Development

```bash
# Database
docker compose up db -d
```

```bash
# Backend
cd backend/src/TodoApp.Api
dotnet run
```

```bash
# Frontend
cd frontend
npm run dev
```
