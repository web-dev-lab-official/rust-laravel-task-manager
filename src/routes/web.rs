
use laravel::prelude::*;

use crate::http::handlers::tasks;

pub fn routes(route: &mut Router) {
    route.get("/", tasks::page);

    route.fallback(async || laravel::abort(404));
}
