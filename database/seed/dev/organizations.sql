INSERT INTO organizations (organization_id, name, slug, created_by)
VALUES (UUID(), 'Development Organization', 'development', 'local-seed')
ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;
