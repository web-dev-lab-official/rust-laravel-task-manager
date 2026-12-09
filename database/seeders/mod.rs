// This file is responsible for seeding your database with sample tasks. It creates 10 fake tasks and one custom task whenever you run the database seeder.


use laravel::db::seeder;
use laravel::model::create;

use crate::models::Task;

// Register this function as the default database seeder.
// `without_events` prevents model events from running during seeding.
#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    // Create 10 fake tasks using the Task factory.
    Task::factory().count(10).create().await?;

    // Create one custom task with predefined values.
    create!(Task::factory() {
        title: "Test Task",
        description: Some("This is a test task"),
        priority: "high",
        status: "pending",
    })
    .await?;

    // Return successfully after creating the sample tasks.
    Ok(())
}
