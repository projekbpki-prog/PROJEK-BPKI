-- JOGJA IP — quick inspection sheet.
-- Open in MySQL Workbench (File > Open SQL Script) while connected to jogja_ip,
-- or run:  mysql -u jogja_ip -p jogja_ip < database/mysql/inspect.sql

USE jogja_ip;

-- Which database / server am I on, and where are the files?
SELECT DATABASE() AS database_name,
       VERSION()  AS server_version,
       @@datadir  AS data_directory,
       @@port     AS port;

-- Accounts (passwords are bcrypt hashes, never readable text)
SELECT id, username, name, email, email_verified_at, created_at
FROM users;

-- Roles and who holds them
SELECT r.id, r.name AS role, r.guard_name,
       GROUP_CONCAT(CONCAT(u.username, ' (', u.email, ')') ORDER BY u.id SEPARATOR ', ') AS assigned_to
FROM roles r
LEFT JOIN model_has_roles mhr ON mhr.role_id = r.id
LEFT JOIN users u            ON u.id = mhr.model_id
GROUP BY r.id, r.name, r.guard_name
ORDER BY r.id;

-- Active (non-expired) sessions, with the owning user
SELECT s.id, u.username, s.ip_address, s.user_agent,
       FROM_UNIXTIME(s.last_activity) AS last_activity
FROM sessions s
LEFT JOIN users u ON u.id = s.user_id
WHERE s.last_activity > UNIX_TIMESTAMP() - 7200
ORDER BY s.last_activity DESC;

-- Row counts for every table
SELECT table_name AS `table`, table_rows AS approx_rows
FROM information_schema.tables
WHERE table_schema = DATABASE()
ORDER BY table_name;
