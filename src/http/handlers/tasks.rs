use laravel::inertia;
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

use crate::models::Task;

// --------------------------------------------------
// Task input types
// --------------------------------------------------

#[derive(Clone, Copy, Debug, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum TaskPriority {
    Low,
    Medium,
    High,
}

#[derive(Clone, Copy, Debug, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum TaskStatus {
    Pending,
    Completed,
}

#[laravel::input]
#[validate(anyone)]
pub struct NewTask {
    #[validate(required, max_length(255))]
    pub title: String,

    #[validate(max_length(5000))]
    pub description: Option<String>,

    pub priority: Option<TaskPriority>,
}

#[laravel::input]
#[validate(anyone)]
pub struct EditTask {
    #[validate(required, max_length(255))]
    pub title: String,

    #[validate(max_length(5000))]
    pub description: Option<String>,

    pub priority: TaskPriority,
}

#[laravel::input]
#[validate(anyone)]
pub struct UpdateTaskStatus {
    pub status: TaskStatus,
}

// --------------------------------------------------
// Helper functions
// --------------------------------------------------

fn priority_value(priority: TaskPriority) -> &'static str {
    match priority {
        TaskPriority::Low => "low",
        TaskPriority::Medium => "medium",
        TaskPriority::High => "high",
    }
}

fn status_value(status: TaskStatus) -> &'static str {
    match status {
        TaskStatus::Pending => "pending",
        TaskStatus::Completed => "completed",
    }
}

// --------------------------------------------------
// GET /
// Display all tasks
// --------------------------------------------------

pub async fn page() -> laravel::Result<laravel::inertia::Page> {
    let tasks = Task::query().order_by(Task::created_at.desc()).get().await?;

    Ok(inertia::render("Tasks/Index", inertia::props! { tasks }))
}

// --------------------------------------------------
// POST /tasks
// Create a task
// --------------------------------------------------

pub async fn store(Valid(input): Valid<NewTask>) -> laravel::Result<Redirect> {
    let priority = input.priority.map(priority_value).unwrap_or("medium");

    create!(Task {
        title: input.title,
        description: input.description,
        priority,
        status: "pending",
    })
    .await?;

    inertia::flash("toast", "Task created successfully.")?;

    Ok(Redirect::back())
}

// --------------------------------------------------
// PUT /tasks/{task}
// Update a task
// --------------------------------------------------

pub async fn update(mut task: Task, Valid(input): Valid<EditTask>) -> laravel::Result<Redirect> {
    let priority = priority_value(input.priority);

    update!(task {
        title: input.title,
        description: input.description,
        priority: priority.to_string(),
    })
    .await?;

    inertia::flash("toast", "Task updated successfully.")?;

    Ok(Redirect::back())
}

// --------------------------------------------------
// DELETE /tasks/{task}
// Delete a task
// --------------------------------------------------

pub async fn destroy(task: Task) -> laravel::Result<Redirect> {
    task.delete().await?;

    inertia::flash("toast", "Task deleted successfully.")?;

    Ok(Redirect::back())
}

// --------------------------------------------------
// PATCH /tasks/{task}/status
// Complete or reopen a task
// --------------------------------------------------

pub async fn update_status(mut task: Task, Valid(input): Valid<UpdateTaskStatus>) -> laravel::Result<Redirect> {
    let status = status_value(input.status);

    update!(task {
        status: status.to_string(),
    })
    .await?;

    inertia::flash("toast", "Task status updated successfully.")?;

    Ok(Redirect::back())
}

/*
What changed?
- Removed JSON response types (Json, Value, Created, NoContent).
- Removed the JSON API index() and show() handlers.
- Kept your existing validation structs.
- Every mutation now returns Redirect::back().
- Added Inertia flash messages for successful operations.

*/
