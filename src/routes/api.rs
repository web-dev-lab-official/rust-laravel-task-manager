// This file is responsible for registering our API routes.


// Import commonly used Laravel Rust types and features,
// including Router and Json.
use laravel::prelude::*;

// Import the json! macro to create JSON responses.
use serde_json::json;


// This function registers all API routes for our application.
// The Router allows us to define URLs and what should happen when they are requested.
pub fn routes(route: &mut Router) {

    // Register a GET route at /version.
    // When someone visits this URL, the function below will run.
    route.get("/version", async || {

        // Return the Laravel Rust framework version as a JSON response.
        Json(json!({
            "laravel": laravel::VERSION
        }))
    });
}
