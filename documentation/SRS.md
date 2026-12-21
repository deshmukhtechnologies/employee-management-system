# Software Requirements Specification (SRS)

## System context

The browser-based React client consumes JSON over REST from a Spring Boot modular monolith. The backend persists to MySQL and manages schema changes using Flyway. Docker Compose is the local integration environment.

## Interfaces

- Frontend: React 18, Vite, JavaScript; same-origin `/api` proxy in containers.
- API: Spring Boot 3, Java 17, `/api/v1`, JSON, Problem Details for validation errors.
- Data: MySQL 8.4; Flyway-managed SQL.
- API exploration: Springdoc Swagger UI at `/swagger-ui.html`.

## Security requirements

No default account or credentials. Only the health and API documentation endpoints are public in this foundation. All other API paths require authentication; an authentication protocol and identity lifecycle are deferred. BCrypt encoder is provided for future credentials. Production deployment must use TLS, managed secrets, least privilege, tenant-scoped authorization, and security review.

## Verification

Backend tests verify public health and protected-route behavior. Frontend tests cover JSON API success and typed error handling. CI runs backend verification and frontend build, tests, and lint.
