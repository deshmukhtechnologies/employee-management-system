# Database

MySQL 8.4 is the development database. Flyway SQL migrations live in `migrations/` and are packaged into the backend artifact by Maven as `classpath:db/migration`. Never edit a migration after it has been applied; add a new, ordered migration instead.

The foundation migration creates the organization tenant anchor only. It intentionally does not create business-module tables. For every future organization-owned table:

- include a non-null `organization_id` foreign key to `organizations`;
- index tenant scope with common query and uniqueness columns (for example `(organization_id, status)`);
- use tenant-scoped unique constraints (for example `(organization_id, employee_number)`);
- include audit timestamps and actor fields;
- enforce tenant scope in server-side authorization and repository queries, not just in the UI.

Review query plans and migration rollback/recovery procedures before production deployment. Keep development seed data separate from Flyway migrations: apply `seed/dev/organizations.sql` manually only to an explicitly local database. No seed script is run automatically.
