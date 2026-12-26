CREATE TABLE app.teaching_tasks (
  id uuid PRIMARY KEY,
  class_id uuid NOT NULL REFERENCES app.classes (id),
  teacher_id uuid NOT NULL REFERENCES app.users (id),
  title text NOT NULL,
  description text NOT NULL,
  due_at timestamptz,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);
CREATE TABLE app.grades (
  id uuid PRIMARY KEY,
  class_id uuid NOT NULL REFERENCES app.classes (id),
  student_id uuid NOT NULL REFERENCES app.users (id),
  teacher_id uuid NOT NULL REFERENCES app.users (id),
  task_id uuid REFERENCES app.teaching_tasks (id),
  score integer NOT NULL,
  feedback text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);
CREATE TABLE app.byok_connections (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES app.users (id),
  provider text NOT NULL,
  encrypted_secret text NOT NULL,
  nonce text NOT NULL,
  key_version text NOT NULL,
  secret_fingerprint text NOT NULL,
  last4 text NOT NULL,
  status text NOT NULL,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  UNIQUE (owner_id, provider)
);
CREATE TABLE app.idempotency_keys (
  owner_id uuid NOT NULL REFERENCES app.users (id),
  key text NOT NULL,
  operation text NOT NULL,
  request_hash text NOT NULL,
  response jsonb NOT NULL,
  created_at timestamptz NOT NULL,
  PRIMARY KEY (owner_id, key)
);
CREATE INDEX teaching_tasks_class_updated_idx ON app.teaching_tasks (class_id, updated_at);
CREATE INDEX grades_class_student_idx ON app.grades (class_id, student_id);
CREATE INDEX grades_student_updated_idx ON app.grades (student_id, updated_at);
CREATE INDEX byok_connections_owner_idx ON app.byok_connections (owner_id);
