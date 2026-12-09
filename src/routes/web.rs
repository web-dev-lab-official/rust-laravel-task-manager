// This file defines the web routes of our task management application.


// Import commonly used Laravel Rust features,
// including the Router type.
use laravel::prelude::*;

// Import the task handlers.
// These functions contain the logic for displaying and managing tasks.
use crate::http::handlers::tasks;


// This function registers all web routes for our application.
pub fn routes(route: &mut Router) {

    // Register a GET route for the homepage (/).
    // When someone visits the homepage, the tasks::page function runs.
    // It loads the tasks and displays the React page through Inertia.
    route.get("/", tasks::page);


    // Register a POST route to create a new task.
    // The submitted task data is handled by tasks::store.
    route.post("/tasks", tasks::store);

    // Register a PUT route to update an existing task.
    // The {task} part represents the ID of the task we want to update.
    route.put("/tasks/{task}", tasks::update);

    // Register a PATCH route to update a task's status.
    // For example, we can mark a pending task as completed.
    route.patch("/tasks/{task}/status", tasks::update_status);

    // Register a DELETE route to remove a task.
    // The {task} part identifies which task should be deleted.
    route.delete("/tasks/{task}", tasks::destroy);


    // Handle requests that do not match any registered route.
    // Return a 404 Not Found error for those requests.
    // This also allows the application to display its Inertia error page.
    route.fallback(async || laravel::abort(404));
}
