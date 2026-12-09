// This file is used to define broadcasting channels.
// Broadcasting allows an application to send real-time updates to connected users without requiring them to refresh the page.


// Import Channels to register broadcasting channels.
use laravel::broadcast::Channels;


// This function registers the broadcasting channels used by our application.
pub fn routes(channel: &mut Channels) {

    // Register a private channel named "example-channel".
    // The async function returns true, meaning access is currently allowed.
    channel.private("example-channel", async || true);
}

