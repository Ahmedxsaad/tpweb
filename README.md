# NestJS TP2: Todo and CV API

NestJS + TypeORM (SQLite). Starts from the finished TP1 (Todo API) and adds the TP2 exercises.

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

On `master`, every `/todo` route needs an `auth-user` header holding a JWT
signed with `JWT_SECRET` whose payload has a numeric `userId` (ready-made tokens
at the top of `requests.http`). On the `auth` branch that middleware is
disabled: log in with `POST /auth/login` and send the returned token as
`Authorization: Bearer <access_token>` (valid 1 hour).

## Fake data (seed)

```bash
npm run seed:cvs
```

Compiles the project, then runs `src/commands/cv.seeder.ts` (a standalone Nest
app, no HTTP server) which adds 5 users, about 10 skills and 20 CVs made with
`@ngneat/falso`. Each run adds more; delete `todo.sqlite` to start from empty.
Every seeded user has the password `secret123`; the script prints their usernames.
It also creates the admin account `admin` / `secret123` (only the first time).

## Roles

`RolesGuard` lets a request through only if the user's role is in the route's
`@Roles(...)`. To add a role: add it to `RoleEnum`, then list it in `@Roles(...)`
on the routes it opens. `@AdminOnly()` = `JwtAuthGuard` + `RolesGuard` + `@Roles(RoleEnum.ADMIN)`.

## Tests

```bash
npm run test       # unit tests
npm run test:e2e   # end-to-end tests (in-memory database)
```

## Routes

| Method | Path              | Description                               |
| ------ | ----------------- | ----------------------------------------- |
| GET    | `/injection-demo` | Returns a uuid from the injected provider |
| *      | `/todo/...`       | Todo API (needs the token)                |
| *      | `/user`           | Admins only                               |
| GET    | `/skill`          | Public; POST/PATCH/DELETE admins only     |
| *      | `/cv`             | Owner = logged-in user; a user sees and changes only their own CVs, an admin sees every CV (changes stay owner-only) |
| POST   | `/auth/register`  | Create an account (role `user`)           |
| POST   | `/auth/login`     | Returns `{ access_token }` (a JWT)        |
| GET    | `/auth/me`        | The logged-in user (needs the token)      |
