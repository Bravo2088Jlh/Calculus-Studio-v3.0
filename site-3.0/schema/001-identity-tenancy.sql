CREATE TABLE app.users (
  id uuid PRIMARY KEY,
  username text NOT NULL UNIQUE,
  display_name text NOT NULL,
  password_salt text NOT NULL,
  password_hash text NOT NULL,
  password_iterations integer NOT NULL,
  status text NOT NULL,
  created_at timestamptz NOT NULL
);
CREATE TABLE app.user_roles (
  user_id uuid NOT NULL REFERENCES app.users (id),
  role text NOT NULL,
  PRIMARY KEY (user_id, role)
);
CREATE TABLE app.auth_sessions (
  token_digest text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES app.users (id),
  created_at timestamptz NOT NULL,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz
);
CREATE TABLE app.auth_limiter (
  key text PRIMARY KEY,
  window_started_at timestamptz NOT NULL,
  attempt_count integer NOT NULL
);
CREATE TABLE app.classes (
  id uuid PRIMARY KEY,
  name text NOT NULL,
  description text NOT NULL,
  owner_teacher_id uuid NOT NULL REFERENCES app.users (id),
  archived boolean NOT NULL,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);
CREATE TABLE app.class_members (
  class_id uuid NOT NULL REFERENCES app.classes (id),
  user_id uuid NOT NULL REFERENCES app.users (id),
  role text NOT NULL,
  joined_at timestamptz NOT NULL,
  PRIMARY KEY (class_id, user_id)
);
CREATE TABLE app.audit_logs (
  id uuid PRIMARY KEY,
  actor_id uuid REFERENCES app.users (id),
  action text NOT NULL,
  target_type text NOT NULL,
  target_id text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL
);
CREATE INDEX auth_sessions_user_idx ON app.auth_sessions (user_id);
CREATE INDEX classes_owner_idx ON app.classes (owner_teacher_id);
CREATE INDEX class_members_user_idx ON app.class_members (user_id);
CREATE INDEX audit_logs_actor_created_idx ON app.audit_logs (actor_id, created_at);
