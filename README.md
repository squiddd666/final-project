# EduTrack | Genesis L. Narito, BSIT 4-A

NestJS + TypeORM + MySQL prototype implementing the Lab 03-06 attendance and academic performance design. Requires Node.js 24 and MySQL 8 or XAMPP MariaDB (tested on 10.4.32).

1. Run database/edutrack.sql in MySQL Workbench or the mysql client.
2. Copy .env.example to .env. Set database credentials and a random JWT secret of at least 32 characters.
3. Run npm ci, then npm run build.
4. In PowerShell, set `$env:ADMIN_EMAIL` and `$env:ADMIN_PASSWORD` temporarily (minimum 12 characters, six distinct characters). Run `node dist/main.js --seed-admin`, then clear both variables. Never commit credentials.
5. Run npm run start:dev. Import the Postman collection and set email/password locally. Log in as admin to provision profiles, courses, enrollments, and role-linked accounts. Update sample IDs to match the returned IDs. Log in as the assigned teacher to record or edit attendance and grades.
6. For the demo, start the server, log in, create/read/PATCH/delete a disposable student, trace the request through StudentsController -> ApiService -> ApiRepository -> TypeORM -> MySQL, run Missing token, and verify the test student is absent in MySQL. Use personal narration, 5-10 minutes.

The prototype binds to loopback. Put it behind an HTTPS reverse proxy for deployment, and replace process-local login rate limiting with a shared limiter for multiple instances. Email notification delivery is not implemented. Do not use real student information in the demo.

## Documentation

- [Architecture, folder structure, and handoff](docs/ARCHITECTURE.md)
- [Entity relationship diagram](docs/ERD.md)
- [Project documentation (Markdown)](docs/PROJECT-DOCUMENTATION.md)

## Code organization

```text
src/
  main.ts                 # Bootstrap and administrator seed entry point only
  app.module.ts           # NestJS providers, controllers, database wiring
  controllers/            # HTTP routes and request/response coordination
  services/               # Business rules, permissions, authentication, reports
  repositories/           # TypeORM persistence and query construction
  dto/                    # Create/update/auth request validation
  entities/               # TypeORM EntitySchema mappings
  config/                 # JWT configuration validation
  common/                 # Identity types, password hashing, error filter, IDs
```

Controllers call `ApiService`; the service calls `ApiRepository`; only the repository accesses TypeORM repositories. Student reports are assembled in the service, not the controller. The refactor preserves existing URLs, role checks, status codes, and database schema.

## Local verification

```sh
npm ci
npm run build
npm test
```

`npm test` does not require MySQL or `.env`: it uses synthetic in-memory fixtures and validates NestJS dependency injection. It counts all 36 route definitions and checks representative validation, CRUD, authorization, filtering, replacement, and report behavior. It does not prove live database connectivity. For the existing live smoke test, configure MySQL, seed an administrator, start the API, then run `node scripts/smoke.cjs` against a disposable database.

This cleaned copy does not include `.env` or credentials. Copy `.env.example` to `.env` locally before starting the server. Documentation is supplied in Markdown; no PDF or demo recording is claimed to exist.
