// This migration file creates the tasks table in your PostgreSQL database. It defines the columns and their default values.



use laravel::db::Transaction;

// Run this migration to create the tasks table.
pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    // Start creating a new table named "tasks".
    tx.schema()
        .create("tasks", |table| {
            // Create an auto-incrementing primary key.
            table.id();

            // Store the task title.
            table.string("title");

            // Store the task description.
            // This field can be NULL if no description is provided.
            table.text("description").nullable();

            // Set the default priority to "medium".
            table.string("priority").default("medium");

            // Set the default status to "pending".
            table.string("status").default("pending");

            // Automatically create created_at and updated_at columns.
            table.timestamps();
        })
        .await
}

