# EduTrack architecture and handoff

## Purpose and scope

EduTrack is a NestJS attendance and academic-performance API. This refactor separates the original monolithic `src/main.ts` without changing the SQL schema, public route paths, or account policies. The supplied project documentation, ERD, SQL initialization script, and Postman collection remain included. The previously broken documentation PDF link now points to documents that actually exist.

## Dependency direction

`HTTP request -> controller -> ApiService -> ApiRepository -> TypeORM -> MySQL`

- `src/main.ts`: starts the server, installs validation/error handling, or seeds the initial administrator.
- `src/app.module.ts`: registers seven controllers, the shared service, and the injectable repository; configures the existing database connection.
- `src/controllers/*.controller.ts`: route decorators, DTO parameters, status codes, and service calls. Controllers do not query TypeORM.
- `src/services/api.service.ts`: account/login handling, row access checks, relationship checks, active-enrollment rules, CRUD orchestration, pagination validation, and report assembly.
- `src/repositories/api.repository.ts`: record lookups, persistence, joins, ordering, offsets, limits, and scoped query predicates. Database access is isolated here.
- `src/dto/*.dto.ts`: exported create/update request contracts plus login and account contracts. Decorators preserve validation semantics, including rejecting explicit null patch fields.
- `src/entities/schemas.ts`: the seven original EntitySchema definitions; `database/edutrack.sql` remains the schema initialization source.
- `src/common`: error formatting, identity type, Argon2 helper, and primary-key map.
- `src/config/jwt.config.ts`: validates the environment-supplied JWT secret.

## Example: creating a student

1. `POST /api/v1/students` reaches `StudentsController.create`.
2. The global ValidationPipe validates `StudentsCreateDto` and rejects unknown properties.
3. The controller requests an administrator identity from `ApiService.identity`.
4. `ApiService.save` applies business checks and delegates to `ApiRepository.save`.
5. TypeORM saves the row and returns the generated `studentId`; NestJS returns HTTP 201.

Student enrollments and reports similarly delegate relation retrieval and report assembly to the service. The repository receives validated pagination values and role scopes, not raw HTTP requests.

## Setup and operation

1. Use Node.js 24 with the built-in Argon2 API and a MySQL-compatible database.
2. Run `database/edutrack.sql` against a disposable local database.
3. Copy `.env.example` to `.env`; configure DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD and a random JWT_SECRET of at least 32 characters. The database name remains `edutrack`.
4. Run `npm ci`, `npm run build`, and `npm test`.
5. Temporarily set ADMIN_EMAIL and ADMIN_PASSWORD; run `node dist/main.js --seed-admin`. The password requires at least 12 characters and six distinct characters. Clear these temporary variables afterward.
6. Run `npm run start:dev`. The API binds to `127.0.0.1:3000` unless PORT is set; all routes use `/api/v1`.
7. Import the included Postman collection and configure synthetic demo credentials and IDs. Never include real student data or secrets in a submission.

## Verification and limits

`npm test` uses deterministic in-memory persistence fixtures, validates request DTOs, counts the 36 routes, checks CRUD and permission outcomes, scoped query construction, pagination, report data, and compiles NestJS dependency injection with a fake DataSource. It neither starts MySQL nor claims HTTP integration coverage. The original `scripts/smoke.cjs` is available for live disposable-database testing after setup.

The shared service/repository are deliberately generic across the existing resources. Split them into per-feature modules when workflows grow; this change establishes the required controller-service-repository dependency direction without redesigning the API. Existing security/business-rule limitations are not silently changed by this structural refactor. Process-local rate limiting and loopback HTTP are prototype limitations.

## Submission contents

- README: setup, execution, code layout, and test instructions.
- PROJECT-DOCUMENTATION.md: purpose, design, API reference, security, and appendix.
- ARCHITECTURE.md: this implementation and handoff guide.
- ERD.md and erd.mmd: entity relationship documentation.
- database/: SQL initialization.
- postman/: request collection.
- src/ and scripts/: structured implementation and automated checks.

A rendered PDF, published repository URL, and narrated demo recording must be supplied separately if your course requires them. They are not claimed as completed artifacts here.
