# DT-P001 Employee Management System

**DESHMUKH TECHNOLOGIES LLP** · **DT-P001** · Modular monolith

A secure, extensible foundation for the Employee Management System. The repository is a single GitHub project with independently organized React, Spring Boot, and database assets. Business modules are intentionally placeholders; the running slice is a public health API and a frontend connectivity check.

## Architecture

```text
Browser ── React/Vite ── REST/JSON ── Spring Boot modular monolith ── MySQL
                                             └── Flyway SQL migrations
```

The backend base package is `com.deshmukh.ems`. Future business modules should own their controllers, application services, domain model, persistence, DTOs, mappers, validation, and enums. Cross-module access should go through explicit application interfaces rather than another module's repositories. Tenant-owned records must carry an organization scope and enforce it server-side.

## Repository map

| Path | Purpose |
| --- | --- |
| `frontend/` | Feature-based React application, shared UI, route guards, API client |
| `backend/` | Java 17 / Spring Boot REST API and modular-monolith package boundaries |
| `database/` | Flyway SQL migrations, optional development seed, schema guidance |
| `mobile/` | Flutter future-phase placeholder |
| `documentation/` | Requirements, architecture, API, UX, and operations documents |
| `testing/` | Test strategy and Postman collection |
| `deployment/` | Dockerfiles, Nginx configuration, Compose orchestration |
| `.github/workflows/` | CI build and test workflow |

## Prerequisites

- Git
- Docker Desktop with Compose v2 (recommended; builds the Java and Node toolchains in containers)
- Or, for local development: Java 17, Maven 3.9+, Node.js 20+, and npm

## Run with Docker

1. Copy `.env.example` to `.env` and replace every `change-me` value with a unique local development value.
2. Start the stack from the repository root:

   ```powershell
   docker compose up --build
   ```

3. Open `http://localhost:5173`. The page calls the API through the Nginx `/api` proxy and displays its health response.
4. API health: `http://localhost:8080/api/v1/health` (or `http://localhost:5173/api/v1/health` through the frontend proxy).
5. Stop with `Ctrl+C`, then `docker compose down`. To remove the local database volume as well, run `docker compose down -v`.

The database health check gates API startup. Flyway applies the schema migrations automatically. The application has no seeded user, default password, or implemented business endpoints.

## Run services locally

Start MySQL separately (or start only the `db` Compose service), then run:

```powershell
Copy-Item .env.example .env
# Edit .env and set the local database values.
cd backend
$env:DB_URL = "jdbc:mysql://localhost:3306/ems?serverTimezone=UTC"
$env:DB_USERNAME = "ems_app"
$env:DB_PASSWORD = "your-local-database-password"
mvn spring-boot:run
```

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Vite proxies `/api` to `http://localhost:8080` by default. See `frontend/.env.example` to override the API base URL. To run backend tests, use `mvn test`; the test profile uses an in-memory H2 database and does not require MySQL.

## Useful commands

```powershell
# Frontend
cd frontend
npm install
npm run build
npm test

# Backend (Java 17 and Maven required)
cd backend
mvn verify

# Container stack
cd ..
docker compose config
docker compose up --build
```

## Security and configuration

- Never commit `.env` or real credentials. Compose requires values rather than silently supplying passwords.
- Password hashing is configured with BCrypt for future identity flows; no authentication endpoint or account is implemented yet.
- Spring Security denies all routes except the versioned health endpoint and API documentation until an authentication mechanism is deliberately added.
- CORS is restricted to the configured frontend origin. The Docker UI uses a same-origin reverse proxy.
- Validation and centralized Problem Details error handling are enabled for future APIs.
- Keep secrets in deployment secret stores, use TLS outside local development, and review `documentation/SECURITY.md` before exposing the service.

## Current scope

Implemented: project foundation, health endpoint, containerized MySQL + API + frontend, Flyway foundation schema, migration wiring, API error handling, security defaults, CI checks, and frontend-to-backend health display.

Not implemented: login, authorization workflows, employee or other business modules, payroll, subscription billing, production identity providers, or a Flutter app. Planned module boundaries and requirement documents are in `documentation/`.

## Contributing

Use focused feature branches and pull requests. Add tests for changed behavior, avoid cross-module persistence access, document API changes, and never commit secrets. Refer to `documentation/DEVELOPMENT.md` and `documentation/ARCHITECTURE.md`.

## Project

- Repository: `dt-p001-employee-management-system`
- Company: DESHMUKH TECHNOLOGIES LLP
- Code: DT-P001
- Architecture: Modular Monolith
