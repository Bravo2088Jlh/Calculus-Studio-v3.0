CREATE TABLE app.learning_records (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES app.users (id),
  class_id uuid REFERENCES app.classes (id),
  client_id text NOT NULL,
  course_id text NOT NULL,
  section_id text NOT NULL,
  kind text NOT NULL,
  payload jsonb NOT NULL,
  deleted boolean NOT NULL,
  version bigint NOT NULL,
  client_updated_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  UNIQUE (owner_id, client_id)
);
CREATE TABLE app.practice_records (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES app.users (id),
  class_id uuid REFERENCES app.classes (id),
  client_id text NOT NULL,
  dataset text NOT NULL,
  payload jsonb NOT NULL,
  deleted boolean NOT NULL,
  version bigint NOT NULL,
  client_updated_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  UNIQUE (owner_id, client_id)
);
CREATE TABLE app.wrong_questions (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES app.users (id),
  class_id uuid REFERENCES app.classes (id),
  client_id text NOT NULL,
  question_id text NOT NULL,
  payload jsonb NOT NULL,
  deleted boolean NOT NULL,
  version bigint NOT NULL,
  client_updated_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  UNIQUE (owner_id, client_id)
);
CREATE TABLE app.lab_progress (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES app.users (id),
  client_id text NOT NULL,
  lab_id text NOT NULL,
  payload jsonb NOT NULL,
  deleted boolean NOT NULL,
  version bigint NOT NULL,
  client_updated_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  UNIQUE (owner_id, client_id)
);
CREATE TABLE app.user_preferences (
  owner_id uuid PRIMARY KEY REFERENCES app.users (id),
  payload jsonb NOT NULL,
  version bigint NOT NULL,
  updated_at timestamptz NOT NULL
);
CREATE TABLE app.data_migrations (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES app.users (id),
  kind text NOT NULL,
  status text NOT NULL,
  source_schema integer NOT NULL,
  mode text NOT NULL,
  snapshot jsonb,
  stats jsonb,
  error_code text,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);
CREATE TABLE app.sync_operations (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES app.users (id),
  idempotency_key text NOT NULL,
  dataset text NOT NULL,
  record_id text NOT NULL,
  operation text NOT NULL,
  payload jsonb NOT NULL,
  status text NOT NULL,
  error_code text,
  created_at timestamptz NOT NULL,
  processed_at timestamptz,
  UNIQUE (owner_id, idempotency_key)
);
CREATE INDEX learning_records_owner_updated_idx ON app.learning_records (owner_id, updated_at);
CREATE INDEX learning_records_class_updated_idx ON app.learning_records (class_id, updated_at);
CREATE INDEX practice_records_owner_updated_idx ON app.practice_records (owner_id, updated_at);
CREATE INDEX wrong_questions_owner_updated_idx ON app.wrong_questions (owner_id, updated_at);
CREATE INDEX lab_progress_owner_updated_idx ON app.lab_progress (owner_id, updated_at);
CREATE INDEX data_migrations_owner_created_idx ON app.data_migrations (owner_id, created_at);
CREATE INDEX sync_operations_owner_created_idx ON app.sync_operations (owner_id, created_at);
