INSERT INTO users (name, email, password, role, first_login, enabled, created_at)
SELECT 'System Admin', 'admin@scrumtracker.com', '$2a$12$Q48bYQw6BBOmMlicTU6WLOgsugMfAXhJXT4JVGbO/J9nIyeZQAxCm', 'ADMIN', false, true, NOW()
WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE role = 'ADMIN'
);
