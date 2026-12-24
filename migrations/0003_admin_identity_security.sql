-- OPTIMARKET admin, identity and platform security foundation.
-- Additive migration: preserves all existing users, listings and orders.

CREATE TABLE IF NOT EXISTS auth_identities (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL CHECK(provider IN ('telegram','google','yandex','email')),
  provider_subject TEXT NOT NULL,
  email TEXT,
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(provider, provider_subject),
  UNIQUE(user_id, provider)
);
CREATE INDEX IF NOT EXISTS idx_auth_identities_user ON auth_identities(user_id);

CREATE TABLE IF NOT EXISTS admin_staff (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  rank TEXT NOT NULL CHECK(rank IN ('OWNER','DEPUTY_OWNER','HEAD_ADMIN','ADMIN','MODERATOR','SUPPORT','TECH_ADMIN','JUNIOR_MODERATOR')),
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','suspended','frozen')),
  permissions_json TEXT NOT NULL DEFAULT '{}',
  appointed_by TEXT REFERENCES users(id),
  appointed_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  suspended_until TEXT,
  suspension_reason TEXT
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_single_owner ON admin_staff(rank) WHERE rank='OWNER';
CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_single_deputy ON admin_staff(rank) WHERE rank='DEPUTY_OWNER';
CREATE INDEX IF NOT EXISTS idx_admin_staff_status ON admin_staff(status, rank);

CREATE TABLE IF NOT EXISTS admin_rank_history (
  id TEXT PRIMARY KEY,
  target_user_id TEXT NOT NULL REFERENCES users(id),
  actor_user_id TEXT REFERENCES users(id),
  old_rank TEXT,
  new_rank TEXT,
  reason TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_admin_rank_history_target ON admin_rank_history(target_user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS staff_applications (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  motivation TEXT NOT NULL,
  experience TEXT NOT NULL DEFAULT '',
  availability TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','withdrawn')),
  reviewed_by TEXT REFERENCES users(id),
  review_note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  reviewed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_staff_applications_status ON staff_applications(status, created_at DESC);

CREATE TABLE IF NOT EXISTS admin_audit_log (
  id TEXT PRIMARY KEY,
  actor_user_id TEXT REFERENCES users(id),
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  details_json TEXT NOT NULL DEFAULT '{}',
  severity TEXT NOT NULL DEFAULT 'INFO' CHECK(severity IN ('INFO','LOW','MEDIUM','HIGH','CRITICAL')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON admin_audit_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_actor ON admin_audit_log(actor_user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS admin_security_events (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  event_type TEXT NOT NULL,
  severity TEXT NOT NULL CHECK(severity IN ('LOW','MEDIUM','HIGH','CRITICAL')),
  details_json TEXT NOT NULL DEFAULT '{}',
  resolved_by TEXT REFERENCES users(id),
  resolution_note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  resolved_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_admin_security_events_open ON admin_security_events(resolved_at, severity, created_at DESC);

CREATE TABLE IF NOT EXISTS admin_ip_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ip_hash TEXT NOT NULL,
  observed_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_admin_ip_events_user_time ON admin_ip_events(user_id, observed_at DESC);

CREATE TABLE IF NOT EXISTS admin_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  session_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  last_seen_at TEXT NOT NULL DEFAULT (datetime('now')),
  revoked_at TEXT,
  revoke_reason TEXT
);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_user ON admin_sessions(user_id, revoked_at);

CREATE TABLE IF NOT EXISTS platform_controls (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_by TEXT REFERENCES users(id),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
INSERT OR IGNORE INTO platform_controls(key,value) VALUES
  ('maintenance_mode','off'),
  ('freeze_all','off');

CREATE TABLE IF NOT EXISTS admin_action_windows (
  id TEXT PRIMARY KEY,
  actor_user_id TEXT NOT NULL REFERENCES users(id),
  action_type TEXT NOT NULL,
  target_id TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_admin_action_windows_actor ON admin_action_windows(actor_user_id, action_type, created_at DESC);
