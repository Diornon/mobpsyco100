# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
```bash
composer run dev     # Starts Laravel server, queue, logs, and Vite concurrently
npm run dev          # Vite dev server only
```

### Build
```bash
npm run build        # Production frontend build via Vite
```

### Testing
```bash
composer run test    # Clears config cache, then runs PHPUnit
php artisan test     # Run tests via Artisan
php artisan test --filter=TestName  # Run a single test
```

### Code Formatting
```bash
./vendor/bin/pint    # Laravel Pint (PHP formatter)
```

### Database
```bash
php artisan migrate          # Run migrations
php artisan migrate:fresh    # Drop all tables and re-migrate
php artisan tinker           # Interactive REPL
```

## Architecture

**Stack:** Laravel 13.7 (PHP 8.3+) backend + Vite + Tailwind CSS v4 frontend. SQLite for development, in-memory SQLite for tests.

### Backend
- `app/Http/Controllers/` — API controllers. Currently `EstadoController` handles full CRUD for the `estados` resource.
- `app/Models/` — Eloquent models. `Estado` has a single `value` (string) field.
- `routes/api.php` — All REST API endpoints. The single resource route covers all CRUD for `estados`.
- `routes/web.php` — Single route returning the `welcome` Blade view (SPA shell or welcome page).

### Frontend
- `resources/css/app.css` — Tailwind v4 entry point; defines custom theme (Instrument Sans font).
- `resources/js/app.js` — JavaScript entry point (currently empty; frontend not yet built out).
- `resources/views/welcome.blade.php` — The only Blade template; serves as the app shell.
- Vite is configured via `vite.config.js` with the Laravel plugin and Tailwind CSS plugin.

### Database
Migrations live in `database/migrations/`. The `estados` table has `id`, `value` (string), and timestamps. The dev database is `database/database.sqlite`.

### Testing
- `tests/Unit/` — Unit tests
- `tests/Feature/` — Feature/integration tests
- Test environment uses in-memory SQLite (configured in `phpunit.xml`), null broadcast, array cache/session.
