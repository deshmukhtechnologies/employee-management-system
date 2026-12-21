# Low-Level Design (LLD)

## Backend package boundaries

```text
com.deshmukh.ems
  shared.config       # Spring Security, BCrypt, OpenAPI
  shared.error        # Central REST Problem Details handling
  shared.health       # Public health endpoint
  modules.<name>      # Independently owned business capabilities
```

Within each module, use `api` (controllers and DTOs), `application` (service interfaces/use cases), `application.impl`, `domain` (entities, enums, rules), `persistence` (repositories/adapters), `mapper`, and `validation`. Keep the dependency direction toward domain/application; controllers should not call repositories directly.

## Frontend boundaries

`src/features/<feature>` owns user-facing feature code; `src/shared` contains API access and reusable layout primitives; `src/app` composes routes; authentication context and protected routes are prepared but do not implement sign-in.

## Database conventions

Use explicit constraints, indexes, Flyway versioned migrations, and `created_at`/`updated_at` audit columns. Every tenant-owned table must reference `organizations` and include organization scope in queries and uniqueness constraints.

## Error and validation behavior

Use Jakarta Bean Validation at request boundaries. Return RFC 9457-style Problem Details without stack traces or sensitive internals. Authentication and authorization decisions must be enforced on the server.
