# Deployment guide

## Local Compose

Install Docker Desktop with Compose v2, copy `.env.example` to `.env`, replace the development values, then run `docker compose up --build` at the repository root. The frontend is available at port 5173 and the API at port 8080. Do not expose these local-development settings to the internet.

The database health check gates backend startup; the frontend waits for backend health. Flyway applies schema migrations at API startup. Use `docker compose down` to stop services. `docker compose down -v` also removes the local MySQL data volume.

## Production checklist

- Use managed MySQL with backups, encryption, restricted network access, and a dedicated least-privilege app account.
- Supply secrets through the platform's secret manager; rotate them and never commit `.env`.
- Terminate TLS at a trusted ingress and configure origins, hosts, and CORS explicitly.
- Pin and scan container base images; run as non-root where supported.
- Add monitoring, log retention, backup/restore drills, and an incident process.
- Review the migration plan and organization isolation before deploying business data.

Production infrastructure and a production Compose profile are not included.
