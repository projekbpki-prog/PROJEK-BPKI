# JOGJA IP API

Laravel API backend, maintained as a separate application from the Next.js frontend. PHP is pinned to 8.5.12 for the local toolchain and Composer requires PHP `^8.5`.

## Runtime stack

- Laravel Framework 13.46.0 (Composer constraint `^13.17`)
- PHP 8.5.12 (`.php-version`)
- Laravel Sanctum 4.5.0 for SPA session/CSRF foundation
- Spatie Laravel Permission 8.6.1 for backend-owned roles and permissions
- **MySQL 8.4.9 (LTS)** via the `mysql` driver (utf8mb4 / utf8mb4_unicode_ci, strict mode) in `database=jogja_ip`, user `jogja_ip`. PHP extensions `pdo_mysql` and `mysqli` must be enabled. Provision the database/user with `backend/database/mysql/provision.ps1` (raises UAC, prompts for the MySQL root password, then runs `migrate:fresh`). Use PostgreSQL through environment variables for the shared/production environment once infrastructure is provisioned.

## Local setup

```sh
cp .env.example .env   # set DB_PASSWORD to the jogja_ip password
composer install
php artisan key:generate
# one-off: create database + user, then migrate (prompts for MySQL root password)
powershell -ExecutionPolicy Bypass -File ./database/mysql/provision.ps1
php artisan serve --host=127.0.0.1 --port=8000
```

Check framework health at `http://localhost:8000/up`. The API route `GET /api/user` is protected by `auth:sanctum` and returns the authenticated user's identity, backend-assigned roles, and permissions. It returns 401 until a valid session exists. Sanctum CSRF cookies are available at `/sanctum/csrf-cookie`.

For this repository's local Next.js frontend, `.env.example` allows `http://localhost:3000` as the credentialed origin and configures Sanctum stateful domains for localhost ports 3000/8000. Production origins, HTTPS, cookie domain, and session store must be set for the deployment domain. Never use `APP_DEBUG=true` in production.

## API and backend scope

Sanctum CSRF cookie support and stateful API middleware are configured. Login, logout, registration policy, applicant-owned resources, staff workflows, applications, document storage, TAKON, official data, BIMTEK, and notifications are not invented here. Confirm their API contract, validation rules, user identifiers, role names, and workflow with the backend/product owners before implementing routes or schemas. No demo users, roles, or official records are seeded.

The root Laravel welcome page is framework scaffolding only. The JOGJA IP public UI remains in the separate Next.js application.
