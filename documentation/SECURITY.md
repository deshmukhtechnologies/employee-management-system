# Security baseline

- No application credentials or default admin account are provided.
- BCrypt password encoder is available for future account flows.
- Spring Security permits only health and API documentation routes; other API routes require authentication. No authentication mechanism is enabled yet.
- Frontend route guards and role-filtered navigation are usability controls only; enforce every authorization decision server-side.
- CORS allows one configured origin and credentials are disabled.
- Keep stack traces and internal exception details out of API responses.
- Use secret managers, TLS, least-privilege database users, dependency scanning, and reviewed changes before production.
- Tenant isolation must be applied on all tenant-owned queries, writes, uniqueness rules, and authorization checks.

Before implementing login, choose and threat-model the identity/session approach (for example, an OIDC provider), token lifecycle, MFA policy, account recovery, audit events, and rate limiting. Do not add a home-grown password or token protocol without explicit security review.
