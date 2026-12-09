// This file contains the main logic for managing tasks.


use laravel::inertia;
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

use crate::models::Task;

// --------------------------------------------------
// Task input types
// These types define the data we receive from the frontend.
// --------------------------------------------------

// Available priority options for a task.
#[derive(Clone, Copy, Debug, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum TaskPriority {
    Low,
    Medium,
    High,
}

// Available status options for a task.
#[derive(Clone, Copy, Debug, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum TaskStatus {
    Pending,
    Completed,
}

// Input data required when creating a new task.
#[laravel::input]
#[validate(anyone)]
pub struct NewTask {
    // The title is required and can contain up to 255 characters.
    #[validate(required, max_length(255))]
    pub title: String,

    // The description is optional and can contain up to 5000 characters.
    #[validate(max_length(5000))]
    pub description: Option<String>,

    // Priority is optional. We will use medium if it is not provided.
    pub priority: Option<TaskPriority>,
}

// Input data required when editing an existing task.
#[laravel::input]
#[validate(anyone)]
pub struct EditTask {
    // The title is required and can contain up to 255 characters.
    #[validate(required, max_length(255))]
    pub title: String,

    // The description is optional.
    #[validate(max_length(5000))]
    pub description: Option<String>,

    // Priority is required when editing a task.
    pub priority: TaskPriority,
}

// Input data used to update a task's status.
#[laravel::input]
#[validate(anyone)]
pub struct UpdateTaskStatus {
    pub status: TaskStatus,
}

// --------------------------------------------------
// Helper functions
// These functions convert enum values into strings.
// --------------------------------------------------

// Convert task priority into a string for the database.
fn priority_value(priority: TaskPriority) -> &'static str {
    match priority {
        TaskPriority::Low => "low",
        TaskPriority::Medium => "medium",
        TaskPriority::High => "high",
    }
}

// Convert task status into a string for the database.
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
    // Get all tasks and show the newest tasks first.
    let tasks = Task::query().order_by(Task::created_at.desc()).get().await?;

    // Send the tasks to the React page using Inertia.
    Ok(inertia::render("Tasks/Index", inertia::props! { tasks }))
}

// --------------------------------------------------
// POST /tasks
// Create a task
// --------------------------------------------------

pub async fn store(Valid(input): Valid<NewTask>) -> laravel::Result<Redirect> {
    // Use medium priority if the user does not select one.
    let priority = input.priority.map(priority_value).unwrap_or("medium");

    // Create a new task in the database.
    create!(Task {
        title: input.title,
        description: input.description,
        priority,
        status: "pending",
    })
    .await?;

    // Show a success message on the frontend.
    inertia::flash("toast", "Task created successfully.")?;

    // Return the user to the previous page.
    Ok(Redirect::back())
}

// --------------------------------------------------
// PUT /tasks/{task}
// Update a task
// --------------------------------------------------

pub async fn update(mut task: Task, Valid(input): Valid<EditTask>) -> laravel::Result<Redirect> {
    // Convert the selected priority into a string.
    let priority = priority_value(input.priority);

    // Update the task in the database.
    update!(task {
        title: input.title,
        description: input.description,
        priority: priority.to_string(),
    })
    .await?;

    // Show a success message on the frontend.
    inertia::flash("toast", "Task updated successfully.")?;

    // Return the user to the previous page.
    Ok(Redirect::back())
}

// --------------------------------------------------
// DELETE /tasks/{task}
// Delete a task
// --------------------------------------------------

pub async fn destroy(task: Task) -> laravel::Result<Redirect> {
    // Delete the selected task from the database.
    task.delete().await?;

    // Show a success message on the frontend.
    inertia::flash("toast", "Task deleted successfully.")?;

    // Return the user to the previous page.
    Ok(Redirect::back())
}

// --------------------------------------------------
// PATCH /tasks/{task}/status
// Complete or reopen a task
// --------------------------------------------------

pub async fn update_status(mut task: Task, Valid(input): Valid<UpdateTaskStatus>) -> laravel::Result<Redirect> {
    // Convert the selected status into a string.
    let status = status_value(input.status);

    // Update the task status in the database.
    update!(task {
        status: status.to_string(),
    })
    .await?;

    // Show a success message on the frontend.
    inertia::flash("toast", "Task status updated successfully.")?;

    // Return the user to the previous page.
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
