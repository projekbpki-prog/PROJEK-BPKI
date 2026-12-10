# JOGJA IP

JOGJA IP is split into one Next.js frontend and a separate Laravel API backend.

## Run locally

Frontend:

```sh
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

API backend (PHP 8.5.12):

```sh
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate
php artisan serve --host=127.0.0.1 --port=8000
```

- Frontend: `http://localhost:3000`
- API health: `http://localhost:8000/up`
- Sanctum CSRF bootstrap: `http://localhost:8000/sanctum/csrf-cookie`
- Authenticated identity: `http://localhost:8000/api/user`

The legacy static source is preserved in `outputs/`. Read [frontend documentation](frontend/README.md), [backend status](docs/architecture/backend-status.md), and [API contract draft](docs/api-contract/README.md) before adding service logic.
