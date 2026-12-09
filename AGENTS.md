# Tiny Task Management Application

This is a full-stack Laravel for Rust application for managing tasks. The application provides a simple task management interface with a REST API.

The main goal is to keep the application small, maintainable, and easy to understand. Avoid unnecessary abstractions and dependencies.

## Core Features

The application must support the following features:

- **Create Task** — Add a new task with a title and optional description.
- **Edit Task** — Update task information.
- **Delete Task** — Permanently remove a task.
- **Complete Task** — Mark a pending task as completed.
- **Reopen Task** — Move a completed task back to pending.
- **Task Priority** — Assign `low`, `medium`, or `high` priority to each task.

## Task Model

The primary model is `Task`.

Expected fields:

- `id` — Unique task identifier.
- `title` — Task title (required).
- `description` — Optional task description.
- `priority` — Task priority: `low`, `medium`, or `high`.
- `status` — Task status: `pending` or `completed`.
- `created_at` — Task creation timestamp.
- `updated_at` — Last update timestamp.

### Model Conventions

- Keep task-related model logic and factory definitions together.
- Use typed fields wherever practical.
- Use enums for priority and status if supported by the installed framework and serialization conventions.
- New tasks must default to `medium` priority and `pending` status.
- Do not allow invalid priority or status values.
- Task descriptions must be optional.
- Never allow clients to modify task IDs or timestamps directly.

## API Design

All task API endpoints should use the `/api/v1` prefix.

### Task Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/tasks` | Retrieve all tasks |
| GET | `/api/v1/tasks/:id` | Retrieve a single task |
| POST | `/api/v1/tasks` | Create a task |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |
| PATCH | `/api/v1/tasks/:id/status` | Complete or reopen a task |

### API Conventions

- Use RESTful resource-oriented handlers.
- Keep handlers lean and delegate framework-supported model operations appropriately.
- Validate all incoming request data.
- Validate priority against `low`, `medium`, and `high`.
- Validate status against `pending` and `completed`.
- Require a non-empty title.
- Return consistent JSON responses.
- Use appropriate HTTP status codes.
- Return `404` when a requested task does not exist.
- Return `201` when a task is successfully created.
- Return `204` when a task is successfully deleted.
- Do not expose internal errors or stack traces in API responses.

### API Response Structure

Use a consistent response structure for successful requests:

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {}
}
```

For errors:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {}
}
```

For task listing, return the tasks inside the `data` field.

## Project Layout

- `src/app.rs` — Application configuration, migrations, routing, and middleware.
- `src/routes/` — Route definitions (`web.rs`, `api.rs`, `channels.rs`).
- `src/http/handlers/` — HTTP handlers organized by resource.
- `src/http/middleware/` — Application middleware.
- `src/models/` — Database models and factories.
- `src/config/` — Application configuration structs.
- `src/console/` — Console commands.
- `src/events/` & `src/listeners/` — Application events and listeners when needed.
- `database/migrations/` — SQL migrations.
- `resources/js/pages/` — Inertia React page components.
- `tests/` — Feature and direct component tests.

Avoid introducing folders or abstractions that are unnecessary for this small application.

## Frontend Conventions

The frontend uses:

- Inertia
- React
- TypeScript
- Tailwind CSS

The application should have a simple, responsive, single-page task management interface.

### Main Interface

The main page should provide:

- A form to create tasks.
- A list of existing tasks.
- Task title and description.
- Priority indicators.
- Completion status.
- Edit task functionality.
- Delete task functionality.
- Complete/reopen functionality.

### UI Guidelines

- Keep the interface clean and minimal.
- Make task creation and editing straightforward.
- Clearly distinguish pending and completed tasks.
- Use visual indicators for low, medium, and high priorities.
- Provide appropriate loading, empty, success, and error states.
- Keep the interface responsive on mobile and desktop.
- Avoid unnecessary pages, components, and interactions.

## Commands

- Run tests: `cargo test`
- Run a specific test: `cargo test <test_name>`
- Run app commands: `laravel <command>` or `cargo run -- <command>`
- List routes: `laravel route:list`
- Run migrations: `laravel migrate`
- Lint Rust: `cargo clippy --all-targets`
- Format Rust: `cargo fmt`
- Typecheck frontend: `npm run types:check`
- Lint/format frontend: `npm run check` / `npm run check:fix`
- Build frontend assets: `npm run build`

## Conventions

- Check the installed framework documentation first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks.
- Use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown documentation for the installed `laravel-rust` version.
- Check sibling files before adding new code and follow existing application patterns.
- Keep handlers lean and resource-oriented.
- Use standard CRUD actions: `index`, `show`, `create`, `store`, `edit`, `update`, and `destroy`.
- For task completion and reopening, use a focused status sub-resource handler.
- Write expressive, direct, idiomatic Rust.
- Prefer clear domain names and short cohesive functions.
- Avoid speculative repositories, unnecessary service layers, and abstract wrappers.
- Do not introduce additional dependencies without a clear requirement.
- Keep comments minimal and explain only non-obvious decisions.

## Database Conventions

- Use the installed Laravel for Rust schema builder and migration APIs.
- Keep migrations small and focused.
- Use appropriate database types and constraints.
- Ensure title is required.
- Allow description to be nullable.
- Enforce valid priority and status values.
- Add timestamps.
- Use indexes only when they provide a practical benefit.
- Never modify existing migrations that have already been applied. Create new forward-only migrations instead.

## Testing

Keep tests straightforward and focused on application behavior.

Cover the following scenarios:

- Successfully create a task.
- Reject task creation without a title.
- Successfully retrieve all tasks.
- Successfully retrieve a single task.
- Return `404` for a nonexistent task.
- Successfully update a task.
- Successfully delete a task.
- Successfully complete a pending task.
- Successfully reopen a completed task.
- Reject invalid priority values.
- Reject invalid status values.
- Verify default priority and status values.

Use HTTP feature tests (`app.get`, `app.post`, etc.) and the framework's supported database and factory testing utilities.

Verify changes with real tests rather than throwaway scripts. Do not test framework behavior itself.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Framework documentation, application structure, resource handlers, and Rust conventions.
- `database-and-models` — Task model, migrations, factories, typed queries, and relationships.
- `validation-and-input` — Request validation, typed request bodies, query parameters, and custom validation rules.
- `testing-laravel-rust-apps` — Feature tests, database setup, factories, and testing HTTP endpoints.
- `inertia-frontend` — Inertia, React, TypeScript, forms, and frontend assets.

Load other skills only when their functionality becomes necessary.

## Development Guidelines

1. Keep the project focused on task management.
2. Implement only the features described in this document unless explicitly requested.
3. Prefer simple solutions over complicated architectures.
4. Reuse existing components and framework features.
5. Do not add authentication, user management, teams, projects, due dates, notifications, or other features unless explicitly requested.
6. Before finishing a task, run relevant tests and formatting checks.
7. Report what was changed and any checks that were performed.