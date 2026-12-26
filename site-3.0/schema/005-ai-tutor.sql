CREATE TABLE app.ai_usage_daily (
  owner_id uuid NOT NULL REFERENCES app.users (id),
  -- 平台迁移器不支持 date 类型，按建议以 ISO YYYY-MM-DD 文本存储；函数层同样按该字符串读写。
  day text NOT NULL,
  calls integer NOT NULL,
  input_chars integer NOT NULL,
  output_chars integer NOT NULL,
  updated_at timestamptz NOT NULL,
  PRIMARY KEY (owner_id, day)
);
CREATE INDEX ai_usage_daily_day_idx ON app.ai_usage_daily (day);
