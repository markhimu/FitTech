# FitTech Holdings — Laravel backend (planned)

Not scaffolded yet: PHP/Composer are not installed on this machine. When ready:

```bash
composer create-project laravel/laravel .
php artisan install:api
```

Planned scope (front end is already shaped for it):
- `POST /api/inquiries` — quote form: name, company, email, country, phone, category, quantity, target FOB, message, optional tech-pack file. Store + email the merchandising team.
- Optional admin (Filament) to edit the content now in `frontend/app/data/site.ts`: products, standards, contact details.
- CORS: allow the front-end domain only.
