# Functional Requirements Document (FRD)

## Foundation release

| ID | Requirement | Acceptance |
| --- | --- | --- |
| FR-001 | Provide `GET /api/v1/health`. | Returns JSON with `status`, `service`, and `version`; no credentials required. |
| FR-002 | Display backend connectivity in the web client. | UI displays checking, connected, and actionable error states. |
| FR-003 | Deny unimplemented protected API routes. | Requests other than explicitly public foundation routes require authentication. |
| FR-004 | Apply relational schema changes with Flyway. | Versioned migration runs on backend startup; Hibernate does not create tables. |
| FR-005 | Start frontend, API, and database as a Compose stack. | API waits for database health and frontend proxies API requests. |

## Deferred

All user, employee, attendance, leave, task, performance, payroll, document, notification, reporting, organization-administration, and billing workflows require approved module-specific functional requirements before implementation.
