
// Import ApplicationBuilder to configure our application.
use laravel::foundation::ApplicationBuilder;

// Import the main Application type and Inertia support.
use laravel::{Application, inertia, model};

// Import our custom middleware.
// HandleInertiaRequests helps Laravel Rust work with Inertia pages.
// example_middleware is another middleware used by our application.
use crate::http::middleware::{HandleInertiaRequests, example_middleware};

// Import our Task model.
use crate::models::Task;

// Import the routes module, which contains our application routes.
use crate::routes;


// Load all database migration files from the database/migrations folder.
// These migrations are used to create and update database tables.
laravel::db::migrations!(fn migrations = "database/migrations");


// This function configures our Laravel Rust application.
// It returns an ApplicationBuilder, which lets us configure different parts of the application.
pub fn configure() -> ApplicationBuilder {

    // Start configuring the application.
    Application::configure()

        // Register the database migrations.
        .with_migrations(migrations())

        // Load the database schema from the database/schema folder.
        .with_schema(laravel::db::schema!("database/schema"))

        // Register all application routes.
        .with_routing(|routing, _| {

            // Register routes for normal web pages.
            routing

                // Register web routes, including our Inertia pages.
                .web(routes::web::routes)

                // Register API routes.
                .api(routes::api::routes)

                // Register channel routes for real-time communication.
                .channels(routes::channels::routes)

                // Register a health-check URL.
                // We can visit /up to check whether the application is running.
                .health("/up");
        })

        // Register middleware for our application.
        .with_middleware(|middleware, _| {

            // Apply these middleware to web requests.
            middleware.web(|web| {

                // Add Inertia middleware to handle Inertia requests and responses.
                web.append(inertia::middleware(HandleInertiaRequests))

                    // Add our custom example middleware.
                    .append(example_middleware);
            });
        })
}


// This function creates and returns the configured application.
// First, it calls configure() and then creates the application.
pub fn create() -> Application {
    configure().create()
}
