ALTER TABLE users ADD COLUMN optimarket_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_optimarket_id ON users(optimarket_id);
