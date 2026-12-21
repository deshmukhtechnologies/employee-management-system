# Foundation ER model

The starter intentionally includes only the organization tenant anchor. The remaining entities are deferred until business requirements are approved.

```mermaid
erDiagram
  ORGANIZATIONS {
    char organization_id PK
    varchar name
    varchar slug UK
    timestamp created_at
    timestamp updated_at
    varchar created_by
    varchar updated_by
  }
```

Future tenant-owned entities must reference `organizations.organization_id` and should use composite tenant-aware foreign keys and indexes where they protect data integrity or query performance. Add approved domain entities in new Flyway migrations; do not edit deployed migrations.
