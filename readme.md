# Web obce Čeladná - celadna.cz

## Architecture

- Strapi as headless admin
- Symfony app as frontend consuming the Strapi

## Development

To get both admin and frontend running simply use:
```
docker compose up
```

- Frontend: http://localhost:8080 (FrankenPHP, PHP 8.5, Symfony 8)
- Strapi: http://localhost:1337/dashboard (Node 26)
- Adminer: http://localhost:8000

The local database lives in `.postgres18-data` (PostgreSQL 18). To take over data from the former
PostgreSQL 14 in `.postgres-data`:
```
docker run -d --name celadna-pg14 -v ./.postgres-data:/var/lib/postgresql/data postgres:14
docker compose up -d postgres
docker exec celadna-pg14 pg_dump -U celadna celadna | docker compose exec -T postgres psql -U celadna celadna
docker rm -f celadna-pg14
```
