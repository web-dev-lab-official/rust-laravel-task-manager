use laravel::config::database::{ConnectionConfig, Database};
use laravel::config::{self, Env};

// https://laravel.com/rust/docs/database

#[config::section]
fn database(env: &Env) -> Database {
    let mut database = Database::from_env(env);

    database
        .add_connection(
            "postgres",
            ConnectionConfig::new("postgresql://shayon:Test1234@localhost:5432/task_management"),
        )
        .apply_env(env);

    database
}
