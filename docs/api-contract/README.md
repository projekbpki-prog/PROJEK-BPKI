# Frontend/backend API contract

The first local workflow is implemented in Laravel and connected to the Next.js legacy forms. The API uses the configured MySQL database, Sanctum sessions, and backend-owned `admin` role. Public submissions and TAKON messages persist in MySQL; administration endpoints require an authenticated admin session.

## Implemented local capabilities

- `POST /api/submissions` accepts HKI and Co-Branding forms and stores form fields, status history, and optional PDF/JPG/JPEG/PNG files (5 MB maximum per file) in private local storage.
- `GET /api/submissions/track?query=...` returns status/history for an exact reference code only; it does not expose applicant contact details.
- `POST /api/questions` stores a TAKON message. Admins can view it with `GET /api/admin/questions` and update its follow-up state with `PATCH /api/admin/questions/{id}`.
- Admins can list applications with `GET /api/admin/submissions`, update status with `PATCH /api/admin/submissions/{id}`, and download private documents through the corresponding admin document route.
- Public BIMTEK schedules are listed by `GET /api/bimtek-events`. Admin-only endpoints list/create/update/delete events under `/api/admin/bimtek-events`; only published future events are public.
- Status changes and initial submission states are recorded in `submission_status_histories`.
- Every `/api/admin/*` route requires Sanctum authentication and the `admin` role. Existing accounts can be granted that role by running `php artisan app:grant-admin <email>` from `backend/` and confirming the prompt. No default administrator or password is seeded.

## Not included yet

- Applicant accounts and an authenticated applicant portal; tracking currently requires the unguessable reference code.
- BIMTEK participant registration, quotas, attendance, and evaluation.
- Notification delivery, official KIK/Co-Branding data, and editing other public information.
- Production storage/retention policy for uploaded documents, production HTTPS/CORS/session configuration, and deployment operations. Private files currently use Laravel's local private disk.

## Integration constraints

- The frontend API base URL is configurable through `NEXT_PUBLIC_API_BASE_URL` (see `frontend/.env.example`).
- Local frontend origins on ports 3000/3100 are listed in Sanctum/CORS configuration. Production must use approved HTTPS origins and secure cookie/session settings.
- Never put credentials or submitted personal data in browser storage. The integrated dashboard keeps fetched admin data in memory and clears it on logout/navigation.
