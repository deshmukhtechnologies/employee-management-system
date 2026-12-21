# Foundation test cases

| ID | Scenario | Expected result | Automated coverage |
| --- | --- | --- | --- |
| TC-001 | Request `GET /api/v1/health` without credentials. | `200` and JSON fields `status=UP`, service name, and version. | `HealthControllerTest`; Postman |
| TC-002 | Request an unimplemented protected route without credentials. | `401`; no business data is returned. | `HealthControllerTest`; Postman |
| TC-003 | API returns a JSON success response. | API client resolves parsed JSON. | `apiClient.test.js` |
| TC-004 | API returns an RFC Problem Details failure. | API client rejects with `ApiError`, status, and safe detail. | `apiClient.test.js` |
| TC-005 | Database is unavailable at API startup. | API does not become healthy; startup fails visibly rather than bypassing migrations. | Manual Compose integration |
| TC-006 | Load the frontend with the API available. | Status card changes from checking to connected. | Manual Compose integration |
| TC-007 | Load the frontend when the API is unavailable. | UI reports an API connection error. | Manual frontend integration |

Future modules must add unit, authorization, tenant-isolation, migration, and MySQL integration tests before release. H2 tests do not validate MySQL-specific SQL behavior.
