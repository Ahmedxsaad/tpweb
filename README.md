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

## Authorization (auth branch)

Every `/cv` route needs `Authorization: Bearer <access_token>`. The owner of a CV is
always the connected user, never a field of the body.

| Route                              | Who                                            |
| ---------------------------------- | ---------------------------------------------- |
| `POST /cv`                         | any logged-in user, becomes the owner          |
| `GET /cv`                          | admin: every CV, user: own CVs only            |
| `GET /cv/:id`                      | owner or admin, else 403                       |
| `PATCH /cv/:id`, `DELETE /cv/:id`  | owner only, else 403 (404 if it doesn't exist) |
| `/user`, `/user/:id` (all methods) | admin only                                     |
| `POST/PATCH/DELETE /skill`         | admin only (`GET /skill` stays public)         |

Roles are checked by `RolesGuard` from `@Roles(...)` metadata, so a new role only
needs an entry in `RoleEnum` and a `@Roles(...)` on the routes it opens. Use
`@AdminOnly()` for `JwtAuthGuard` + `RolesGuard` + `@Roles(RoleEnum.ADMIN)` in one line.
