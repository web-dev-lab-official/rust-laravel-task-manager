# Database Setup Guide

This document explains how to install, configure, and connect PostgreSQL to the Task Manager application.

## Database Information

| Setting | Value |
|---|---|
| Database | `task_management` |
| Database User | `shayon` |
| Host | `localhost` |
| Port | `5432` |
| Database Engine | PostgreSQL |
| PostgreSQL Version | 18.7 |

## 1. Install PostgreSQL

On Ubuntu:

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

Check the installed version:

```bash
psql --version
```

## 2. Start PostgreSQL

Start the PostgreSQL service:

```bash
sudo systemctl start postgresql
```

Enable PostgreSQL on system startup:

```bash
sudo systemctl enable postgresql
```

Check the service status:

```bash
sudo systemctl status postgresql
```

Note: On Ubuntu, the main PostgreSQL service can report `active (exited)` because it manages PostgreSQL clusters. You can inspect the actual cluster using:

```bash
pg_lsclusters
```

## 3. Access PostgreSQL

Open the PostgreSQL terminal using the default administrator account:

```bash
sudo -u postgres psql
```

List available databases:

```sql
\l
```

## 4. Create Database User

Create a dedicated PostgreSQL user for the application:

```sql
CREATE USER shayon WITH PASSWORD 'YOUR_SECURE_PASSWORD';
```

Grant permission to connect to the database and create objects:

```sql
ALTER ROLE shayon WITH LOGIN;
```

Do not grant superuser privileges to the application user.

## 5. Create Database

Create the application database:

```sql
CREATE DATABASE task_management OWNER shayon;
```

If the database already exists, change its owner:

```sql
ALTER DATABASE task_management OWNER TO shayon;
```

Connect to the database:

```sql
\c task_management
```

Grant database privileges:

```sql
GRANT ALL PRIVILEGES ON DATABASE task_management TO shayon;
```

For an existing database, also grant schema privileges:

```sql
GRANT ALL ON SCHEMA public TO shayon;

ALTER SCHEMA public OWNER TO shayon;
```

For existing tables and sequences, if any:

```sql
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO shayon;

GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO shayon;
```

To grant appropriate privileges on future objects created by `postgres`:

```sql
ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT ALL PRIVILEGES ON TABLES TO shayon;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT ALL PRIVILEGES ON SEQUENCES TO shayon;
```

Note: Default privileges apply to objects created by the role executing the command. If migrations run as `shayon`, that user owns its newly created objects and normally needs no additional grants on them.

## 6. Verify Database and User

Check the current database:

```sql
SELECT current_database();
```

Check the current user:

```sql
SELECT current_user;
```

List database permissions:

```sql
\l
```

List database tables:

```sql
\dt
```

Exit PostgreSQL:

```sql
\q
```

## 7. Configure Database Connection

Add the following environment variable to your project's local environment configuration:

```env
DATABASE_URL=postgres://shayon:YOUR_SECURE_PASSWORD@localhost:5432/task_management
```

Replace `YOUR_SECURE_PASSWORD` with the actual PostgreSQL password.

Do not commit passwords or other database credentials to Git.

## 8. Test Database Connection

Connect directly using the application user:

```bash
psql -h localhost -U shayon -d task_management
```

Enter the password when prompted.

Verify the connection:

```sql
SELECT current_database(), current_user, version();
```

Expected database and user:

```text
current_database | current_user
-----------------+-------------
task_management  | shayon
```

## 9. Run Database Migrations

From your project root:

```bash
laravel migrate
```

Alternatively:

```bash
cargo run -- migrate
```

Check the created tables:

```bash
psql -h localhost -U shayon -d task_management
```

Then:

```sql
\dt
```

## 10. Useful PostgreSQL Commands

| Command | Description |
|---|---|
| `sudo -u postgres psql` | Open PostgreSQL as administrator |
| `\l` | List databases |
| `\du` | List database users |
| `\c task_management` | Connect to the application database |
| `\dt` | List tables |
| `\d tasks` | Describe tasks table |
| `SELECT current_database();` | Show current database |
| `SELECT current_user;` | Show current user |
| `\q` | Exit PostgreSQL |

## 11. Backup and Restore

Create a database backup:

```bash
pg_dump -h localhost -U shayon -d task_management -F c -f task_management.backup
```

Restore a backup:

```bash
pg_restore -h localhost -U shayon -d task_management task_management.backup
```

## 12. Troubleshooting

### PostgreSQL service is not running

```bash
sudo systemctl start postgresql
```

### Connection refused

Check whether PostgreSQL is listening:

```bash
pg_lsclusters
```

Check the listening port:

```bash
sudo ss -ltnp | grep 5432
```

### Password authentication failed

Reset the database user's password:

```bash
sudo -u postgres psql
```

```sql
ALTER USER shayon WITH PASSWORD 'YOUR_NEW_PASSWORD';
```

### Database does not exist

List databases:

```bash
sudo -u postgres psql -c "\l"
```

Create the database if necessary:

```sql
CREATE DATABASE task_management OWNER shayon;
```

### Permission denied

Connect as the PostgreSQL administrator and grant the necessary database and schema privileges.

## Database Connection URL

The final connection URL for the application is:

```text
postgres://shayon:YOUR_SECURE_PASSWORD@localhost:5432/task_management
```

Keep the actual password private and configure it through environment variables.