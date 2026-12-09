
// This file defines our Task model and Task factory.
// The Task struct represents a task stored in our PostgreSQL database.

// Import the tools we need to create database models and factories.
// Faker generates fake data for testing.
// IntoCreate allows us to describe the data needed to create a Task.
// create! is a macro for creating model data.
// factory and model are used to define our model and factory.
use laravel::model::{Faker, IntoCreate, create, factory, model};

// Import Timestamp to store the date and time of task creation and updates.
use laravel::time::Timestamp;


// This macro tells Laravel Rust that Task is a database model.
// It connects this Rust struct with our database table.
#[model]
pub struct Task {

    // Unique ID of each task.
    pub id: u64,

    // The title or name of the task.
    pub title: String,

    // A task description.
    // Option<String> means this field can contain text or be empty (None).
    pub description: Option<String>,

    // The task priority, such as low, medium, or high.
    pub priority: String,

    // The current status of the task, such as pending or completed.
    pub status: String,

    // The date and time when the task was created.
    pub created_at: Timestamp,

    // The date and time when the task was last updated.
    pub updated_at: Timestamp,
}


// This macro creates a factory for the Task model.
// A factory helps us generate sample tasks for testing.
#[factory(Task)]
pub struct TaskFactory;


// Define how fake task data should be generated.
impl TaskFactory {

    // Generate the data needed to create one sample task.
    // Faker provides methods for generating realistic-looking fake data.
    fn definition(fake: &mut Faker) -> impl IntoCreate<Task> {

        // Create a Task with automatically generated sample values.
        create!(Task {

            // Generate a random sentence for the task title.
            title: fake.sentence(),

            // Generate a random paragraph for the task description.
            description: Some(fake.paragraph()),

            // Give the sample task a medium priority.
            priority: "medium",

            // Set the initial status to pending.
            status: "pending",
        })
    }
}
