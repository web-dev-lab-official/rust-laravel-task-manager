use laravel::prelude::*;

use crate::http::handlers::tasks;

pub fn routes(route: &mut Router) {
    // Display tasks
    route.get("/", tasks::page);

    // Task operations
    route.post("/tasks", tasks::store);
    route.put("/tasks/{task}", tasks::update);
    route.patch("/tasks/{task}/status", tasks::update_status);
    route.delete("/tasks/{task}", tasks::destroy);

    // Inertia error page fallback
    route.fallback(async || laravel::abort(404));
}
