# Development guide

## Prerequisites

Java 17, Maven 3.9+, Node.js 20+, npm, and MySQL 8.4 (or Docker Compose).

## Local setup

Copy `.env.example` to `.env` and set local values. Start MySQL with `docker compose up db -d`, run `mvn spring-boot:run` from `backend/` with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` set, then run `npm install` and `npm run dev` from `frontend/`.

## Quality checks

- Backend: `mvn verify -f backend/pom.xml`
- Frontend: `npm install`, `npm run lint`, `npm test`, `npm run build`
- Full stack: `docker compose config`, then `docker compose up --build`

Use small pull requests, test the observable behavior, keep secrets out of the repository, and update API/architecture documents when changing contracts.
