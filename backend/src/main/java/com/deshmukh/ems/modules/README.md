# Business module boundaries

Business capabilities are deliberately not implemented in the foundation. Add each module under `com.deshmukh.ems.modules.<module>` when its requirements and ownership are agreed.

Recommended module layout:

```text
<module>/
  api/                 # Controllers and request/response DTOs
  application/         # Use cases and service interfaces
  application/impl/    # Service implementations
  domain/              # Entities, value objects, enums, domain rules
  persistence/         # Spring Data repositories and adapters
  mapper/              # Explicit DTO/domain mapping
  validation/          # Module-specific validators
```

Keep module persistence private. Expose cross-module operations through application-level interfaces, use DTOs at REST boundaries, and include organization scope in every tenant-owned query.

Planned capabilities: authentication and authorization; roles and permissions; employees; departments; designations; attendance; leave; tasks; daily work reports; performance and KPIs; payroll; documents; notifications and announcements; dashboards and reports; organization; settings and administration; audit logs. Subscription and billing are a future phase.
