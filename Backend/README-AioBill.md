# AioBill Backend

Laravel 13 API backend for AioBill.

## Stack
- PHP 8.3+
- Laravel 13
- PostgreSQL
- Redis (cache, queue, session)
- Laravel Sanctum
- Laravel Reverb
- S3-compatible filesystem adapter

## Local setup
```bash
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate
php artisan serve
```

Configure PostgreSQL and Redis credentials in `.env` before migrating.
The web server document root must point to `Backend/public`.

## AioBill modules
Domain modules live in `app/Modules`. Keep HTTP controllers thin and place use cases,
domain rules and infrastructure adapters inside their owning modules. Financial
operations must be transactional and posted financial records must be immutable;
corrections use reversal/adjustment entries.

This is the framework bootstrap only. Business modules and their migrations are
implemented incrementally against the specifications in the repository's `Docs`.
