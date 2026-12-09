
// This is the main function of our build script.
// Cargo runs this function before compiling our Rust application.
fn main() {

    // Tell Cargo to run the build script again
    // whenever something changes inside database/migrations.
    println!("cargo::rerun-if-changed=database/migrations");

    // Tell Cargo to run the build script again
    // whenever something changes inside database/schema.
    println!("cargo::rerun-if-changed=database/schema");
}
