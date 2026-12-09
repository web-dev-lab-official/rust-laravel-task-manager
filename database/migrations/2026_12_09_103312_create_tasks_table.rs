
use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("tasks", |table| {
            table.id();

            table.string("title");
            table.text("description").nullable();

            table.string("priority").default("medium");
            table.string("status").default("pending");

            table.timestamps();
        })
        .await
}
