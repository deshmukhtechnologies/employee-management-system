# High-Level Design (HLD)

## Architecture

Use a modular monolith for the initial product: one Spring Boot deployment with business modules isolated under `com.deshmukh.ems.modules`. Each module owns its application and persistence details. Split into services only when measurable scale, team ownership, or isolation requirements justify the operational cost.

```mermaid
flowchart LR
  Browser[React + Vite] -->|HTTPS / JSON| API[Spring Boot API]
  API -->|JPA| DB[(MySQL)]
  Migration[Flyway migrations] --> DB
  Mobile[Flutter future phase] -. REST contract .-> API
```

## Deployment

Compose runs MySQL, API, and Nginx-served frontend. Nginx forwards `/api/` to the backend; the frontend therefore uses a same-origin API URL in containers. GitHub Actions independently verifies frontend and backend code.

## Key decisions

- Version URLs at `/api/v1`.
- Use DTOs at HTTP boundaries; do not expose JPA entities.
- Keep tenant scope explicit in data model and authorization.
- Keep shared code small; avoid direct access to other modules' repositories.
- Use Flyway as schema authority and Hibernate `validate` at startup.
