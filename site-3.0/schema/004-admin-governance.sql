ALTER TABLE app.users ADD COLUMN must_change_password boolean;
CREATE TABLE app.platform_state (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamptz NOT NULL
);
CREATE INDEX user_roles_role_idx ON app.user_roles (role);