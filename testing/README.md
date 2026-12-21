# Testing

## Automated checks

- Backend: JUnit + Spring Boot test with H2 in the `test` profile. The health endpoint is public and other API routes are denied.
- Frontend: Vitest tests verify JSON success responses and surfaced Problem Details failures.
- CI: GitHub Actions runs frontend lint/build/tests and `mvn verify` for the backend.

## Manual API checks

Import `postman/ems-foundation.postman_collection.json` and `postman/ems-local.postman_environment.json` into Postman. Start the stack and run the health check. An unauthenticated request to the protected example route should return `401`.

Do not treat H2 as a substitute for MySQL migration or query integration tests. Add Testcontainers/MySQL coverage when domain persistence is introduced.
