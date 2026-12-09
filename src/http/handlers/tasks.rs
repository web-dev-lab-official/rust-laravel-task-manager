
use laravel::http::{Created, NoContent};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};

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
// Web page
// --------------------------------------------------

pub async fn page() -> laravel::Result<laravel::inertia::Page> {
    let tasks = Task::query()
        .order_by(Task::created_at.desc())
        .get()
        .await?;

    Ok(laravel::inertia::render(
        "Tasks/Index",
        laravel::inertia::props! { tasks },
    ))
}

// --------------------------------------------------
// GET /api/v1/tasks
// Get all tasks
// --------------------------------------------------

pub async fn index() -> laravel::Result<Json<Value>> {
    let tasks = Task::query()
        .order_by(Task::created_at.desc())
        .get()
        .await?;

    Ok(Json(json!({
        "success": true,
        "data": tasks
    })))
}

// --------------------------------------------------
// GET /api/v1/tasks/{task}
// Get a single task
// --------------------------------------------------

pub async fn show(task: Task) -> Json<Value> {
    Json(json!({
        "success": true,
        "data": task
    }))
}

// --------------------------------------------------
// POST /api/v1/tasks
// Create a new task
// --------------------------------------------------

pub async fn store(
    Valid(input): Valid<NewTask>,
) -> laravel::Result<Created<Value>> {
    let priority = input
        .priority
        .map(priority_value)
        .unwrap_or("medium");

    let task = create!(Task {
        title: input.title,
        description: input.description,
        priority,
        status: "pending",
    })
    .await?;

    Ok(Created(json!({
        "success": true,
        "message": "Task created successfully",
        "data": task
    })))
}

// --------------------------------------------------
// PUT /api/v1/tasks/{task}
// Update an existing task
// --------------------------------------------------

pub async fn update(
    mut task: Task,
    Valid(input): Valid<EditTask>,
) -> laravel::Result<Json<Value>> {
    let priority = priority_value(input.priority);

    update!(task {
        title: input.title,
        description: input.description,
        priority: priority.to_string(),
    })
    .await?;

    Ok(Json(json!({
        "success": true,
        "message": "Task updated successfully",
        "data": task
    })))
}

// --------------------------------------------------
// DELETE /api/v1/tasks/{task}
// Delete a task
// --------------------------------------------------

pub async fn destroy(task: Task) -> laravel::Result<NoContent> {
    task.delete().await?;

    Ok(NoContent)
}

// --------------------------------------------------
// PATCH /api/v1/tasks/{task}/status
// Complete or reopen a task
// --------------------------------------------------

pub async fn update_status(
    mut task: Task,
    Valid(input): Valid<UpdateTaskStatus>,
) -> laravel::Result<Json<Value>> {
    let status = status_value(input.status);

    update!(task {
        status: status.to_string(),
    })
    .await?;

    Ok(Json(json!({
        "success": true,
        "message": "Task status updated successfully",
        "data": task
    })))
}
