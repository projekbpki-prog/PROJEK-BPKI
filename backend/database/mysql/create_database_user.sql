-- JOGJA IP — provision database & application user (MySQL 8.4+)
-- Run as an admin (root) account:
--   mysql -u root -p < database/mysql/create_database_user.sql
-- Keep this password in sync with DB_PASSWORD in backend/.env.

CREATE DATABASE IF NOT EXISTS jogja_ip
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'jogja_ip'@'localhost' IDENTIFIED BY 'JogjaIp_Db_2026!';
CREATE USER IF NOT EXISTS 'jogja_ip'@'127.0.0.1' IDENTIFIED BY 'JogjaIp_Db_2026!';

ALTER USER 'jogja_ip'@'localhost' IDENTIFIED BY 'JogjaIp_Db_2026!';
ALTER USER 'jogja_ip'@'127.0.0.1' IDENTIFIED BY 'JogjaIp_Db_2026!';

GRANT ALL PRIVILEGES ON jogja_ip.* TO 'jogja_ip'@'localhost';
GRANT ALL PRIVILEGES ON jogja_ip.* TO 'jogja_ip'@'127.0.0.1';

FLUSH PRIVILEGES;
