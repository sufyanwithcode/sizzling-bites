-- Optional bootstrap SQL. Prisma manages the application tables; use this only
-- for database-level concerns. To enable, mount it into the postgres service:
--   volumes:
--     - ./database/init.sql:/docker-entrypoint-initdb.d/init.sql:ro

-- Useful extensions (uncomment as needed):
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- faster ILIKE / fuzzy search

-- Example read-only user for analytics/BI tools:
-- CREATE ROLE analytics WITH LOGIN PASSWORD 'change-me';
-- GRANT CONNECT ON DATABASE sizzling TO analytics;
-- GRANT USAGE ON SCHEMA public TO analytics;
-- GRANT SELECT ON ALL TABLES IN SCHEMA public TO analytics;
-- ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO analytics;
