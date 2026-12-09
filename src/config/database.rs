// This file is responsible for connecting our application to the database.


use laravel::config::database::{ConnectionConfig, Database};
use laravel::config::{self, Env};

// Laravel Rust database documentation:
// https://laravel.com/rust/docs/database

// Register the database configuration section.
#[config::section]
fn database(env: &Env) -> Database {
    // Load the default database configuration from environment variables.
    let mut database = Database::from_env(env);

    // Add a PostgreSQL database connection.
    database
        .add_connection(
            "postgres",
            // Provide the PostgreSQL connection URL.
            ConnectionConfig::new("postgresql://shayon:Test1234@localhost:5432/task_management"),
        )
        // Apply any additional database settings from environment variables.
        .apply_env(env);

    // Return the database configuration.
    database
}
