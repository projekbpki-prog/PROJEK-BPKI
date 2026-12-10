# JOGJA IP frontend

Unified Next.js App Router frontend. The source static preview is preserved without edits in the sibling `outputs/` directory. During migration, the legacy pages and scripts are loaded into Next routes so existing preview interactions and visual identity remain available while the pages are progressively modernized into typed reusable components.

## Stack

- Next.js 16.4.5, React 19.2.4, TypeScript
- Tailwind CSS 4.3.4 / PostCSS
- Radix UI primitives with a shadcn/ui-compatible component setup
- Motion, TanStack Query, React Hook Form, Zod, Lucide React, Recharts, Axios
- Laravel 13 / PHP 8.5.12 API in the sibling `backend/` directory persists HKI, Co-Branding, TAKON, and BIMTEK schedule data in MySQL.

## Local setup

```sh
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Build with `npm run build`, type-check with `npm run typecheck`, and lint with `npm run lint`.

`NEXT_PUBLIC_API_BASE_URL` defaults to `http://localhost:8000/api` in the example file. Run the Laravel API and configure its database and Sanctum/CORS settings before using form submissions or the admin dashboard. Do not add secret values to this variable.

## Routes

- `/` — Beranda
- `/profil`, `/informasi`, `/data`, `/pendaftaran`, `/penelusuran`, `/ruang-takon` — existing public content
- `/login` — shared login UI backed by the Laravel Sanctum session
- Admin dashboard — available from the shared login modal for users with the backend `admin` role; submission data is fetched from the API
- `/portal` — status placeholder until authenticated applicant APIs and portal requirements are available

Old `.html` links are supported with Next rewrites.

## Migration notes

`src/legacy/pages/*.body.html` and `public/legacy/` are a compatibility layer, not the final component architecture. Do not remove them until corresponding routes, forms, admin interactions, map, video, images, and accessibility behavior have been migrated and checked.

See `../docs/architecture/audit-and-migration.md` and `../docs/api-contract/README.md` for the audit and integration boundaries.
