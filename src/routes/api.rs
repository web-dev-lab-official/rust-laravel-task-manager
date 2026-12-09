
use laravel::prelude::*;

use crate::http::handlers::tasks;
use serde_json::json;

pub fn routes(route: &mut Router) {
    // API version information
    route.get(
        "/version",
        async || Json(json!({
            "laravel": laravel::VERSION
        })),
    );

    // Task API routes: /api/v1/tasks
    route.prefix("/v1").group(|route| {
        route.get("/tasks", tasks::index);
        route.get("/tasks/{task}", tasks::show);
        route.post("/tasks", tasks::store);
        route.put("/tasks/{task}", tasks::update);
        route.delete("/tasks/{task}", tasks::destroy);
        route.patch("/tasks/{task}/status", tasks::update_status);
    });
}
