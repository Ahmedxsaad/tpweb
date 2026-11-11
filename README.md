# TP1 Web: Todo API

NestJS + TypeORM (SQLite).

## Setup

```bash
nvm use            # Node 24, see .nvmrc
npm install
cp .env.example .env
```

## Run

```bash
npm run start:dev
```

The SQLite database file (`todo.sqlite` by default) is created on first start.

Run `npm run seed:cvs` to replace the CVs, skills, and users in `DB_DATABASE`
with demo data. Use `GET /skill` to find IDs for the CV examples in `requests.http`.

## Tests

```bash
npm run test       # unit tests
npm run test:e2e   # end-to-end tests (in-memory database)
```

## Routes

| Method | Path              | Description                               |
| ------ | ----------------- | ----------------------------------------- |
| GET    | `/injection-demo` | Returns a uuid from the injected provider |
