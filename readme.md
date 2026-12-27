# Web obce Čeladná - celadna.cz

## Architecture

- Strapi as headless admin
- Symfony app as frontend consuming the Strapi

## Development

Install the packages first, and again whenever a lock file changes:
```
docker compose build
docker compose run --rm --no-deps strapi yarn install --frozen-lockfile
docker compose run --rm --no-deps frontend composer install
```

Then start everything:
```
docker compose up
```

- Frontend: http://localhost:8080 (FrankenPHP, PHP 8.5, Symfony 8)
- Strapi: http://localhost:1337/dashboard (Node 26)
- Adminer: http://localhost:8000

The local database lives in `.postgres18-data` (PostgreSQL 18) and starts empty. To load a dump:
```
docker compose up -d postgres
docker compose exec -T postgres psql -U celadna celadna < dump.sql
```

Strapi 5 cannot upgrade a database from Strapi 4.1 directly. Start Strapi 4.26 (commit `cb8df85`, Node 22)
once on such a database, and Strapi 5 after that.
