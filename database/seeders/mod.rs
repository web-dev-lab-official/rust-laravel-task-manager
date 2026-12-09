use laravel::db::seeder;
use laravel::model::create;

use crate::models::Task;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    // Create 10 fake tasks
    Task::factory().count(10).create().await?;

    // Create a custom task
    create!(Task::factory() {
        title: "Test Task",
        description: Some("This is a test task"),
        priority: "high",
        status: "pending",
    })
    .await?;

    Ok(())
}
