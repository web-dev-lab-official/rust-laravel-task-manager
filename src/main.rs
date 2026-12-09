
// Import ExitCode from Rust's standard library.
// It represents the result of running our application.
use std::process::ExitCode;


// Use mimalloc as the memory allocator for the entire application.
// A memory allocator manages how the application uses memory.
// This allocator is designed to handle memory allocation efficiently.
#[global_allocator]
static GLOBAL: mimalloc::MiMalloc = mimalloc::MiMalloc;


// The main function is the starting point of our application.
// It returns an ExitCode to tell the operating system whether the application ran successfully.
fn main() -> ExitCode {

    // Configure our Laravel Rust application and start the server.
    // The run() method starts the application and returns its exit code.
    app::configure().run()
}
