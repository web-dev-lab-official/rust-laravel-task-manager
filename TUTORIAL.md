# **Project folder and file explanations**

This is a Laravel Rust + React + TypeScript task management project. I'll explain each item in simple language, focusing on what it does and why it exists.


In Rust, mod.rs is used to organize and expose modules inside a folder.

## **1. Root directory**

| File / Folder       | Explanation                                                                               |
| ------------------- | ----------------------------------------------------------------------------------------- |
| `.agents/`          | Contains instructions or configuration used by AI coding agents.                          |
| `.cargo/`           | Contains project-specific Cargo configuration for Rust.                                   |
| `.env`              | Stores local environment variables, such as database credentials. Keep this file private. |
| `.env.example`      | Provides an example of the environment variables needed to run the project.               |
| `.git/`             | Stores Git history, commits, branches, and version-control information.                   |
| `.github/`          | Contains GitHub-related configuration, such as workflows and issue templates.             |
| `.gitattributes`    | Defines how Git handles certain files, such as line endings.                              |
| `.gitignore`        | Tells Git which files and folders should not be tracked.                                  |
| `AGENTS.md`         | Contains instructions for AI coding agents working on this project.                       |
| `CLAUDE.md`         | Contains project instructions or a reference for Claude Code.                             |
| `Cargo.lock`        | Locks the exact versions of Rust dependencies used by the project.                        |
| `Cargo.toml`        | Defines the Rust project, its dependencies, and build configuration.                      |
| `DATABASE.md`       | Documents database setup, configuration, and related information.                         |
| `LICENSE.md`        | Describes the license and rules for using the project.                                    |
| `README.md`         | Introduces the project and explains how to install and run it.                            |
| `build.rs`          | Runs a small Rust build script before compiling the application.                          |
| `database/`         | Contains database migrations, schema files, and seeders.                                  |
| `node_modules/`     | Contains installed JavaScript and frontend dependencies.                                  |
| `package-lock.json` | Locks the exact versions of npm dependencies.                                             |
| `package.json`      | Defines frontend dependencies and npm scripts, such as `npm run dev`.                     |
| `public/`           | Stores static files that can be served directly to the browser.                           |
| `requests.http`     | Contains HTTP requests for manually testing application endpoints.                        |
| `resources/`        | Contains frontend assets, React pages, CSS, and HTML templates.                           |
| `rustfmt.toml`      | Configures how Rust source code is formatted.                                             |
| `src/`              | Contains the main Rust application code.                                                  |
| `storage/`          | Stores application-generated files and runtime data.                                      |
| `target/`           | Contains compiled Rust files and build artifacts.                                         |
| `tests/`            | Contains automated tests for the application.                                             |
| `tsconfig.json`     | Configures the TypeScript compiler.                                                       |
| `vite.config.ts`    | Configures Vite, which handles frontend development and asset building.                   |

## **2. Rust backend —&#x20;**`src/`

This folder contains the backend code written in Rust.

| File / Folder | Explanation                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| `app.rs`      | Configures the Laravel Rust application, including routes, middleware, migrations, and database settings. |
| `lib.rs`      | Defines the application library and exposes the modules used by the project.                              |
| `main.rs`     | The main entry point that starts the application.                                                         |
| `testing.rs`  | Contains testing-related setup and helper functions.                                                      |
| `config/`     | Stores application configuration code.                                                                    |
| `console/`    | Contains code for custom command-line commands.                                                           |
| `events/`     | Contains application event definitions.                                                                   |
| `http/`       | Contains HTTP-related code, such as request handlers and middleware.                                      |
| `listeners/`  | Contains event listeners that respond when application events occur.                                      |
| `models/`     | Contains database models, such as the Task model.                                                         |
| `routes/`     | Defines the application's web and API routes.                                                             |

## **3. Database —&#x20;**`database/`

This folder contains everything related to the database structure and initial data.

| File / Folder | Explanation                                                           |
| ------------- | --------------------------------------------------------------------- |
| `migrations/` | Contains migration files that create or modify database tables.       |
| `schema/`     | Stores the database schema information used by the application.       |
| `seeders/`    | Contains code for inserting sample or initial data into the database. |

## **4. Frontend —&#x20;**`resources/`

This folder contains the frontend code and assets used by the React application.

| File / Folder | Explanation                                                           |
| ------------- | --------------------------------------------------------------------- |
| `css/`        | Contains the application's CSS files and styling.                     |
| `js/`         | Contains the React, TypeScript, and JavaScript code.                  |
| `views/`      | Contains the main HTML template used to load the Inertia application. |

## **5. Static files —&#x20;**`public/`

| File          | Explanation                                                   |
| ------------- | ------------------------------------------------------------- |
| `favicon.ico` | The small icon displayed in the browser tab for this website. |

## **6. Tests —&#x20;**`tests/`

| File         | Explanation                                           |
| ------------ | ----------------------------------------------------- |
| `api.rs`     | Contains tests related to API functionality.          |
| `welcome.rs` | Contains tests for the default welcome page or route. |

## **7. A few important things to remember**

- `Cargo.toml` manages Rust dependencies.
- `package.json` manages frontend dependencies and development scripts.
- `src/` is where we write the backend code.
- `resources/js/` is where we write the React frontend.
- `database/migrations/` manages database structure.
- `vite.config.ts` configures the frontend development and build process.

Note: This explanation covers every item shown in your directory listings. We haven't seen the contents of folders such as `src/http/`, `src/routes/`, `resources/js/`, or `database/migrations/` yet.

For your video, I suggest explaining the root directory first, then `src/`, `database/`, and finally `resources/`. That gives viewers a natural understanding of how the project is organized.

Next, share the output of `tree -L 4 src database resources` so we can explain the actual files inside each important folder, one by one.