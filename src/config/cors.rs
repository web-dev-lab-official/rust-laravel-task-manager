// This file manages CORS settings.


use laravel::config;
use laravel::config::cors::{Allowed, Cors};
use laravel::time::ToSpan;

// Register the CORS configuration section.
#[config::section]
fn cors() -> Cors {
    // Return the CORS settings for our application.
    Cors {
        // Apply these CORS rules to API routes.
        paths: vec!["api/*".to_owned()],

        // Allow requests using any HTTP method.
        methods: Allowed::Any,

        // Allow requests from any origin (website).
        origins: Allowed::Any,

        // No specific origin patterns are configured.
        origin_patterns: Vec::new(),

        // Allow all request headers.
        headers: Allowed::Any,

        // No additional response headers are exposed to the frontend.
        exposed_headers: Vec::new(),

        // Set the preflight cache duration to zero seconds.
        max_age: Some(0.seconds().into()),

        // Do not allow cookies or credentials in cross-origin requests.
        credentials: false,
    }
}
