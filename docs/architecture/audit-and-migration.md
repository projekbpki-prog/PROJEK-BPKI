# JOGJA IP frontend audit and migration plan

Audit date: 2026-12-09. Scope: latest deliverable under `outputs/` and architecture from the master prompt. Implementation status: the Next.js frontend migration and Laravel API foundation are in place; static source is preserved.

## Implementation update

- The project now contains one Next.js frontend (`frontend/`) and a separate Laravel 13 API (`backend/`). Laravel 13.46.0 is locked in Composer; PHP is pinned to 8.5.12 locally and constrained to `^8.5` in `backend/composer.json`.
- Sanctum stateful/CSRF and CORS foundations, a protected authenticated-user route, and Spatie Permission schema/configuration are installed. These provide integration infrastructure, not a complete production authentication or service workflow.
- Local SQLite is for development only. No user, role, permission assignment, applicant record, official KIK data, or service data has been seeded.
- The original static site remains available in `outputs/`; Next.js routes and assets are in `frontend/`.
- Fixed the legacy asset URL mapping in `frontend/src/lib/legacy-page.ts`; its previous capture-group index produced `/legacy/$3` for images/video. Logo/emblem and intro video now resolve to the files in `frontend/public/legacy/`.

## Repository findings

- The supplied project directory is not a Git repository; no commit, branch, or clean working tree can be verified. `outputs/` has been left intact as the source checkpoint.
- The application is a static multipage site: seven HTML pages share `site.css` and `app.js`; 17 local image/video/SVG assets and an existing ZIP are present.
- Runtime environment available: Node.js 26, npm 11, PHP 8.5.12, Composer 2.9.
- The original static delivery had no Next.js/Laravel toolchain, API client, TypeScript, tests, environment templates, or API contract; these were added as separate frontend/backend projects.

## Feature inventory

| State | Findings |
| --- | --- |
| Completed in browser preview | Public routes for home, profile, information, data, registration, status lookup, and TAKON; shared navigation/footer; JOGJA IP assets; co-brand logo descriptions; map style control; admin dashboard preview and sidebar; local application forms/status changes; intro video behavior. |
| Partial | Form persistence, application status, and TAKON use browser storage; admin login uses client-side demo credentials; maps load external tiles; admin dashboard is opened as an overlay. |
| Missing | Production authentication/session, role/permission enforcement, applicant portal, Laravel API connection, server persistence, file upload storage, official KIK coordinates/content, and backend notifications. |
| Broken / duplicate / unclear | No confirmed broken feature or duplicate implementation in this initial static inventory. Behavior still needs browser review after dependency installation. |

## Target architecture and migration map

- Keep a single Next.js App Router frontend for public pages, the shared `/login` entry, admin, and applicant portal.
- Retain Laravel as a separate API at `http://localhost:8000/api`; use backend-approved contracts for service controllers, models, migrations, and authentication workflows.
- Static pages map to `/`, `/profil`, `/informasi`, `/data`, `/pendaftaran`, `/penelusuran`, and `/ruang-takon`. Existing `.html` addresses are rewritten to those routes.
- Existing HTML/CSS/JS and assets are copied into `frontend/src/legacy` and `frontend/public/legacy` to preserve preview behavior while the pages are progressively converted to typed reusable components.
- The current `/login` route reuses the existing login UI and remains explicitly demo-only until the backend contract exists. The `/admin` and `/portal` routes clearly report the missing backend integration rather than fabricating protected account data. Laravel's protected `/api/user` route and Sanctum CSRF bootstrap are scaffolded, but no login/logout endpoints are available yet.

## Risks and decisions

- The master prompt requests Next.js 16 / React 19 / TypeScript / Tailwind 4. The updated architecture request adds a separate Laravel 13 API requiring PHP 8.5.
- Authentication must not be considered secure until Sanctum cookie/CSRF/CORS settings and backend role/permission responses are agreed.
- Existing form data remains in the browser preview; migration must not clear or overwrite it.
- Map tiles and fonts depend on external services; offline behavior remains limited.
- No Git repository exists in this project folder, so the untouched `outputs/` directory is the rollback source.

## Validation

- `npm run typecheck`: passed.
- `npm run lint`: passed after excluding the unchanged legacy browser script from TypeScript linting.
- `npm run build -- --webpack`: passed with Next.js 16.4.5.
- `composer validate --strict`, `vendor/bin/pint --test`, and `php artisan test`: passed for the Laravel foundation.
- `php artisan migrate:status`: all five local migrations ran. `/up` returned 200; unauthenticated `/api/user` returned 401 as expected.
- Sanctum CSRF/CORS preflight from the local Next.js origin returned credentialed CORS headers.
- Browser preview: `http://localhost:3000/` rendered the JOGJA IP home route. The video asset and legacy stylesheet both returned HTTP 200 from the Next.js server.
- Public and scaffolding routes returned HTTP 200 during local route checks. Recheck as compatibility markup is progressively replaced and after the API is available.
