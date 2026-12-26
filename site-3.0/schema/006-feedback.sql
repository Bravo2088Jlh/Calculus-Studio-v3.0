CREATE TABLE app.feedback (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES app.users (id),
  category text NOT NULL,
  content text NOT NULL,
  page_path text NOT NULL,
  status text NOT NULL,
  reply text,
  replied_by uuid,
  replied_by_name text,
  replied_at timestamptz,
  created_at timestamptz NOT NULL
);
CREATE INDEX feedback_user_created_idx ON app.feedback (user_id, created_at);
CREATE INDEX feedback_status_created_idx ON app.feedback (status, created_at);
