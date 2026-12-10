# Laravel backend status

The backend is a separate Laravel 13 API; it is not a Laravel rewrite of the Next.js frontend. The application skeleton targets PHP 8.5.12 and has Sanctum and Spatie Permission installed.

## Present

- Laravel API routing and framework `/up` health route.
- Sanctum login/logout, CSRF cookie endpoint, stateful API middleware, CORS credentials for local Next.js origins, and protected `GET /api/user` identity response.
- HKI, Co-Branding, and TAKON submissions persist to MySQL with reference codes and status history; optional supporting files use private storage and admin-only downloads.
- Admin-only submission list/status updates and BIMTEK schedule management; public pages show published upcoming schedules.
- Admin access is guarded by the Spatie `admin` role. No default user or password is fabricated; `php artisan app:grant-admin <email>` grants the role to an existing account after confirmation.
- Spatie permission migrations/config are installed. SQLite in-memory remains the automated test database; local developer `.env` uses MySQL `jogja_ip`.
- Composer scripts run the PHP application only; the frontend remains exclusively in `frontend/`.

## Still requires implementation/operational decisions

Applicant accounts/portal, BIMTEK registration and evaluation, notification delivery, official KIK/Co-Branding datasets, and other public content remain out of scope. Production deployment still needs an approved file-retention policy, private object storage, HTTPS, secure session settings, and production CORS configuration.

## Local environment

- `.php-version`: `8.5.12`.
- `composer.json`: PHP constraint `^8.5`.
- `.env.example`: MySQL and local CORS/Sanctum settings for Next.js on ports 3000/3100 and API on port 8000.
- For a production deployment, set a real PostgreSQL database, HTTPS, a secure session/cookie domain, approved CORS origins, and `APP_DEBUG=false` through deployment secrets/configuration.

## Checks run

- `composer validate --strict`: passed.
- `php artisan test`: workflow/API feature tests cover database persistence, tracking privacy, admin authorization/status changes, and BIMTEK publishing.
- `php artisan migrate:status`: framework/auth/permission migrations are active on local MySQL; workflow migrations are applied during this integration.
- `vendor/bin/pint --test`: verifies changed backend PHP files.
