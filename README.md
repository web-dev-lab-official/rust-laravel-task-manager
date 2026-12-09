# Task Manager

A tiny, simple task management application built with **Laravel for Rust**. It allows users to create, update, delete, and manage tasks with different priority levels.

The project focuses on simplicity, clean code, and a minimal REST API.

## Features

- **Create Task** — Add a new task with a title and optional description.
- **Edit Task** — Update existing task information.
- **Delete Task** — Permanently remove a task.
- **Complete Task** — Mark a task as completed.
- **Reopen Task** — Move completed tasks back to pending.
- **Task Priority** — Assign low, medium, or high priority to tasks.

## Tech Stack

| Technology | Purpose |
|---|---|
| Rust | Backend programming language |
| Laravel for Rust | Backend web framework |
| React | Frontend library |
| TypeScript | Frontend programming language |
| Inertia.js | Frontend and backend integration |
| Tailwind CSS | UI styling |
| PostgreSQL | Database |
| Cargo | Rust package manager |
| Node.js | Frontend tooling |

## Project Requirements

Make sure the following tools are installed:

- Rust and Cargo
- Laravel CLI
- Node.js and npm
- PostgreSQL
- Git

### Development Environment

The project was initially developed with the following environment:

| Tool | Version |
|---|---|
| Rust | 1.100.1 |
| Cargo | 1.100.1 |
| Node.js | 24.14.1 |
| Git | 2.53.0 |
| Laravel CLI | 0.5.2 |
| PostgreSQL | 18.7 |

These are the versions used during initial development, not necessarily strict minimum requirements.

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/web-dev-lab-official/rust-laravel-task-manager.git
cd rust-laravel-task-manager.git
```

### 2. Configure Environment Variables

Create your local environment configuration using the project's existing environment example or configuration conventions.

Configure your PostgreSQL connection:

```env
DATABASE_URL=postgres://shayon:YOUR_PASSWORD@localhost:5432/task_management
```

Replace `YOUR_PASSWORD` with the password configured for your PostgreSQL user.

See [DATABASE.md](DATABASE.md) for database setup instructions.

### 3. Install Dependencies

Install frontend dependencies:

```bash
npm install
```

Install or verify Rust dependencies:

```bash
cargo check
```

### 4. Run Database Migrations

```
laravel make:migration create_tasks_table
```

```bash
laravel migrate
laravel migrate:status

```

Alternatively:

```bash
cargo run -- migrate
```

Rebuild the database

```
laravel migrate:fresh
```

### 5. Start Development Server

Follow the installed Laravel for Rust project's development server conventions.

For frontend development, use:

```bash
npm run dev
```

## API Documentation

Base URL:

```text
/api/v1
```

### Task Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/tasks` | Get all tasks |
| GET | `/api/v1/tasks/:id` | Get a single task |
| POST | `/api/v1/tasks` | Create a task |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |
| PATCH | `/api/v1/tasks/:id/status` | Complete or reopen a task |

### Create Task

**POST** `/api/v1/tasks`

Request:

```json
{
  "title": "Learn TypeScript",
  "description": "Study TypeScript fundamentals",
  "priority": "high"
}
```

### Get All Tasks

**GET** `/api/v1/tasks`

Supported query parameters:

| Parameter | Example | Description |
|---|---|---|
| status | `?status=pending` | Filter by status |
| priority | `?priority=high` | Filter by priority |
| search | `?search=typescript` | Search tasks by title |
| sort | `?sort=created_at` | Sort tasks |

Example:

```text
/api/v1/tasks?status=pending&priority=high
```

### Get Single Task

**GET** `/api/v1/tasks/:id`

### Update Task

**PUT** `/api/v1/tasks/:id`

Request:

```json
{
  "title": "Learn Advanced TypeScript",
  "description": "Study generics and utility types",
  "priority": "medium"
}
```

### Delete Task

**DELETE** `/api/v1/tasks/:id`

### Complete or Reopen Task

**PATCH** `/api/v1/tasks/:id/status`

Complete:

```json
{
  "status": "completed"
}
```

Reopen:

```json
{
  "status": "pending"
}
```

## Database Structure

The application uses a single primary database table named `tasks`.

| Column | Type | Description |
|---|---|---|
| id | BIGINT / UUID | Primary key, depending on model configuration |
| title | VARCHAR(255) | Task title |
| description | TEXT | Optional task description |
| priority | VARCHAR(10) | low, medium, high |
| status | VARCHAR(15) | pending, completed |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last update timestamp |

Default values:

- Priority: `medium`
- Status: `pending`

## Development Commands

### Backend

```bash
# Check Rust code
cargo check

# Run tests
cargo test

# Format Rust code
cargo fmt

# Run Clippy
cargo clippy --all-targets

# List application routes
laravel route:list

# Run database migrations
laravel migrate
```

### Frontend

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type checking
npm run types:check

# Lint and format
npm run check

# Fix lint and formatting issues
npm run check:fix

# Production build
npm run build
```

## Project Documentation

- [Database Setup Guide](DATABASE.md)
- [Laravel for Rust Documentation](https://laravel.com/rust/docs)

## Project Goals

This project is intentionally small. The goal is to demonstrate how to build a simple full-stack application using Laravel for Rust, React, TypeScript, Tailwind CSS, and PostgreSQL without introducing unnecessary complexity.

## License

This project is open-source software. Add your preferred license before distributing it.