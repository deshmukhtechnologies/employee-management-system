# REST API

## Conventions

- Base path: `/api/v1`; JSON request and response bodies.
- Use Springdoc at `/swagger-ui.html` and `/v3/api-docs`.
- Validation errors use Problem Details with a safe summary and field errors.
- Protected routes are denied until an authentication mechanism is introduced. No credentials are seeded.

## Foundation endpoint

### `GET /api/v1/health`

Public availability probe. Returns `200 OK`:

```json
{
  "status": "UP",
  "service": "employee-management-system",
  "version": "v1"
}
```

Business endpoints, pagination, authentication, and error contracts require module-specific API design. Keep DTOs separate from persistence entities and document authorization and organization scope on each future operation.
