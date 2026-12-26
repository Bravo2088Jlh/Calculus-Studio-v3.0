// Minimal in-memory Supabase-style database for credential-free backend tests.
// It intentionally implements only the query surface used by functions/*.mjs.

const clone = (value) => structuredClone(value);

const DEFINITIONS = {
  users: {
    primaryKey: ['id'],
    unique: [['username']],
    notNull: ['id', 'username', 'display_name', 'password_salt', 'password_hash', 'password_iterations', 'status', 'created_at'],
    foreignKeys: [],
  },
  user_roles: {
    primaryKey: ['user_id', 'role'],
    unique: [],
    notNull: ['user_id', 'role'],
    foreignKeys: [['user_id', 'users', 'id']],
  },
  auth_sessions: {
    primaryKey: ['token_digest'],
    unique: [],
    notNull: ['token_digest', 'user_id', 'created_at', 'expires_at'],
    foreignKeys: [['user_id', 'users', 'id']],
  },
  auth_limiter: {
    primaryKey: ['key'],
    unique: [],
    notNull: ['key', 'window_started_at', 'attempt_count'],
    foreignKeys: [],
  },
  platform_state: {
    primaryKey: ['key'],
    unique: [],
    notNull: ['key', 'value', 'updated_at'],
    foreignKeys: [],
  },
  classes: {
    primaryKey: ['id'],
    unique: [],
    notNull: ['id', 'name', 'description', 'owner_teacher_id', 'archived', 'created_at', 'updated_at'],
    foreignKeys: [['owner_teacher_id', 'users', 'id']],
  },
  class_members: {
    primaryKey: ['class_id', 'user_id'],
    unique: [],
    notNull: ['class_id', 'user_id', 'role', 'joined_at'],
    foreignKeys: [['class_id', 'classes', 'id'], ['user_id', 'users', 'id']],
  },
  audit_logs: {
    primaryKey: ['id'],
    unique: [],
    notNull: ['id', 'action', 'target_type', 'target_id', 'payload', 'created_at'],
    foreignKeys: [['actor_id', 'users', 'id', true]],
  },
  learning_records: {
    primaryKey: ['id'],
    unique: [['owner_id', 'client_id']],
    notNull: ['id', 'owner_id', 'client_id', 'course_id', 'section_id', 'kind', 'payload', 'deleted', 'version', 'client_updated_at', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id'], ['class_id', 'classes', 'id', true]],
  },
  practice_records: {
    primaryKey: ['id'],
    unique: [['owner_id', 'client_id']],
    notNull: ['id', 'owner_id', 'client_id', 'dataset', 'payload', 'deleted', 'version', 'client_updated_at', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id'], ['class_id', 'classes', 'id', true]],
  },
  wrong_questions: {
    primaryKey: ['id'],
    unique: [['owner_id', 'client_id']],
    notNull: ['id', 'owner_id', 'client_id', 'question_id', 'payload', 'deleted', 'version', 'client_updated_at', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  lab_progress: {
    primaryKey: ['id'],
    unique: [['owner_id', 'client_id']],
    notNull: ['id', 'owner_id', 'client_id', 'lab_id', 'payload', 'deleted', 'version', 'client_updated_at', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  user_preferences: {
    primaryKey: ['owner_id'],
    unique: [],
    notNull: ['owner_id', 'payload', 'version', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  data_migrations: {
    primaryKey: ['id'],
    unique: [],
    notNull: ['id', 'owner_id', 'kind', 'status', 'source_schema', 'mode', 'created_at', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  sync_operations: {
    primaryKey: ['id'],
    unique: [['owner_id', 'idempotency_key']],
    notNull: ['id', 'owner_id', 'idempotency_key', 'dataset', 'record_id', 'operation', 'payload', 'status', 'created_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  teaching_tasks: {
    primaryKey: ['id'],
    unique: [],
    notNull: ['id', 'class_id', 'teacher_id', 'title', 'description', 'payload', 'created_at', 'updated_at'],
    foreignKeys: [['class_id', 'classes', 'id'], ['teacher_id', 'users', 'id']],
  },
  grades: {
    primaryKey: ['id'],
    unique: [],
    notNull: ['id', 'class_id', 'student_id', 'teacher_id', 'score', 'feedback', 'payload', 'created_at', 'updated_at'],
    foreignKeys: [['class_id', 'classes', 'id'], ['student_id', 'users', 'id'], ['teacher_id', 'users', 'id'], ['task_id', 'teaching_tasks', 'id', true]],
  },
  byok_connections: {
    primaryKey: ['id'],
    unique: [['owner_id', 'provider']],
    notNull: ['id', 'owner_id', 'provider', 'encrypted_secret', 'nonce', 'key_version', 'secret_fingerprint', 'last4', 'status', 'created_at', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  idempotency_keys: {
    primaryKey: ['owner_id', 'key'],
    unique: [],
    notNull: ['owner_id', 'key', 'operation', 'request_hash', 'response', 'created_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  ai_usage_daily: {
    primaryKey: ['owner_id', 'day'],
    unique: [],
    notNull: ['owner_id', 'day', 'calls', 'input_chars', 'output_chars', 'updated_at'],
    foreignKeys: [['owner_id', 'users', 'id']],
  },
  feedback: {
    primaryKey: ['id'],
    unique: [],
    notNull: ['id', 'user_id', 'category', 'content', 'page_path', 'status', 'created_at'],
    foreignKeys: [['user_id', 'users', 'id']],
  },
};

function databaseError(code, message, details = {}) {
  return { code, message, details };
}

function sameJson(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function matches(row, filters) {
  return filters.every(({ column, operator, value }) => {
    if (operator === 'eq') return row[column] === value;
    if (operator === 'neq') return row[column] !== value;
    if (operator === 'gt') return row[column] > value;
    if (operator === 'gte') return row[column] >= value;
    if (operator === 'lt') return row[column] < value;
    if (operator === 'lte') return row[column] <= value;
    if (operator === 'in') return value.includes(row[column]);
    if (operator === 'is') return row[column] === value;
    throw new Error(`Unsupported fake-db operator: ${operator}`);
  });
}

function project(row, columns) {
  if (!columns || columns === '*') return clone(row);
  const names = columns.split(',').map((column) => column.trim()).filter(Boolean);
  return Object.fromEntries(names.map((name) => [name, clone(row[name])]));
}

class FakeQuery {
  constructor(db, table) {
    this.db = db;
    this.table = table;
    this.operation = 'select';
    this.columns = '*';
    this.selected = false;
    this.filters = [];
    this.maxRows = null;
    this.rowRange = null;
    this.orders = [];
    this.input = null;
    this.options = {};
    this.executed = false;
    this.result = null;
  }

  select(columns = '*') {
    this.columns = columns;
    this.selected = true;
    return this;
  }

  eq(column, value) {
    this.filters.push({ column, operator: 'eq', value });
    return this;
  }

  neq(column, value) {
    this.filters.push({ column, operator: 'neq', value });
    return this;
  }

  gt(column, value) {
    this.filters.push({ column, operator: 'gt', value });
    return this;
  }

  gte(column, value) {
    this.filters.push({ column, operator: 'gte', value });
    return this;
  }

  lt(column, value) {
    this.filters.push({ column, operator: 'lt', value });
    return this;
  }

  lte(column, value) {
    this.filters.push({ column, operator: 'lte', value });
    return this;
  }

  in(column, value) {
    this.filters.push({ column, operator: 'in', value });
    return this;
  }

  is(column, value) {
    this.filters.push({ column, operator: 'is', value });
    return this;
  }

  limit(count) {
    if (!Number.isSafeInteger(count) || count < 0) throw new Error('limit must be a non-negative integer');
    this.maxRows = count;
    return this;
  }

  range(from, to) {
    if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0 || to < from) {
      throw new Error('range must be a non-negative inclusive interval');
    }
    this.rowRange = [from, to];
    return this;
  }

  order(column, { ascending = true } = {}) {
    this.orders.push({ column, ascending });
    return this;
  }

  insert(input) {
    this.operation = 'insert';
    this.input = Array.isArray(input) ? input : [input];
    return this;
  }

  insertIfAbsent(input, options = {}) {
    this.operation = 'insertIfAbsent';
    this.input = Array.isArray(input) ? input : [input];
    this.options = options;
    return this;
  }

  update(input) {
    this.operation = 'update';
    this.input = input;
    return this;
  }

  delete() {
    this.operation = 'delete';
    return this;
  }

  then(resolve, reject) {
    return this.execute().then(resolve, reject);
  }

  async execute() {
    if (this.executed) return this.result;
    this.executed = true;
    const definition = DEFINITIONS[this.table];
    if (!definition) {
      this.result = { data: null, error: databaseError('42P01', `Unknown table ${this.table}`) };
      return this.result;
    }

    const failure = this.db.takeFailure(this.table, this.operation);
    if (failure) {
      this.result = { data: null, error: failure };
      return this.result;
    }

    this.db.stats.queries += 1;
    this.db.stats[this.operation] += 1;

    if (this.operation === 'insert' || this.operation === 'insertIfAbsent') {
      this.result = this.executeInsert(definition);
    } else if (this.operation === 'update') {
      this.result = this.executeUpdate(definition);
    } else if (this.operation === 'delete') {
      this.result = this.executeDelete();
    } else {
      this.result = { data: this.executeSelect(), error: null };
    }
    if (this.result.error) this.db.lastError = { table: this.table, operation: this.operation, error: this.result.error };
    return this.result;
  }

  executeSelect() {
    let selected = this.db.tables[this.table].filter((row) => matches(row, this.filters));
    for (const { column, ascending } of [...this.orders].reverse()) {
      selected = selected.map((row, index) => ({ row, index })).sort((left, right) => {
        const a = left.row[column];
        const b = right.row[column];
        if (a === b) return left.index - right.index;
        const result = a > b ? 1 : -1;
        return ascending ? result : -result;
      }).map(({ row }) => row);
    }
    if (this.maxRows !== null) selected = selected.slice(0, this.maxRows);
    if (this.rowRange) selected = selected.slice(this.rowRange[0], this.rowRange[1] + 1);
    return selected.map((row) => project(row, this.columns));
  }

  executeInsert(definition) {
    if (this.operation === 'insertIfAbsent' && (this.db.forcedInsertConflicts.get(this.table) ?? 0) > 0) {
      this.db.forcedInsertConflicts.set(this.table, this.db.forcedInsertConflicts.get(this.table) - 1);
      return { data: [], error: null };
    }

    const conflictColumns = typeof this.options.onConflict === 'string'
      ? this.options.onConflict.split(',').map((column) => column.trim()).filter(Boolean)
      : [];
    const conflictConstraint = conflictColumns.length > 0
      ? [...definition.unique, definition.primaryKey].find((columns) => sameJson([...columns].sort(), [...conflictColumns].sort()))
      : null;
    if (this.operation === 'insertIfAbsent' && conflictColumns.length > 0 && !conflictConstraint) {
      return { data: null, error: databaseError('42830', `No constraint matches onConflict ${conflictColumns.join(',')}`) };
    }

    const next = clone(this.db.tables[this.table]);
    const inserted = [];
    for (const raw of this.input) {
      const row = clone(raw);
      const notNull = definition.notNull.find((column) => row[column] === undefined || row[column] === null);
      if (notNull) return { data: null, error: databaseError('23502', `Null constraint on ${this.table}.${notNull}`) };

      if (this.operation === 'insertIfAbsent' && conflictConstraint
          && next.some((existing) => conflictConstraint.every((column) => existing[column] === row[column]))) {
        continue;
      }

      const constraintError = this.validateConstraints(definition, row, next);
      if (constraintError) return { data: null, error: constraintError };
      next.push(row);
      inserted.push(row);
    }
    this.db.tables[this.table] = next;
    if (!this.selected) return { data: null, error: null };
    return { data: inserted.map((row) => project(row, this.columns)), error: null };
  }

  executeUpdate(definition) {
    const current = this.db.tables[this.table];
    const matched = current.filter((row) => matches(row, this.filters));
    if (matched.length === 0) return { data: [], error: null };

    const next = clone(current);
    const changed = [];
    for (const row of next) {
      if (!matches(row, this.filters)) continue;
      Object.assign(row, clone(this.input));
      changed.push(row);
    }
    for (const row of changed) {
      const error = this.validateConstraints(definition, row, next);
      if (error) return { data: null, error };
    }
    this.db.tables[this.table] = next;
    return { data: changed.map((row) => project(row, this.columns)), error: null };
  }

  executeDelete() {
    const current = this.db.tables[this.table];
    const removed = current.filter((row) => matches(row, this.filters));
    this.db.tables[this.table] = current.filter((row) => !matches(row, this.filters));
    return { data: removed.map((row) => project(row, this.columns)), error: null };
  }

  validateConstraints(definition, row, tableRows) {
    for (const columns of [definition.primaryKey, ...definition.unique]) {
      const conflict = tableRows.some((existing) => existing !== row
        && columns.every((column) => existing[column] === row[column]));
      if (conflict) {
        return databaseError('23505', `Duplicate key on ${this.table}(${columns.join(',')})`);
      }
    }
    for (const [column, foreignTable, foreignColumn, nullable = false] of definition.foreignKeys) {
      if (nullable && row[column] == null) continue;
      const exists = this.db.tables[foreignTable].some((foreign) => foreign[foreignColumn] === row[column]);
      if (!exists) {
        return databaseError('23503', `Foreign key ${this.table}.${column} references ${foreignTable}.${foreignColumn}`);
      }
    }
    return null;
  }
}

export class FakeDb {
  constructor(seed = {}) {
    this.tables = Object.fromEntries(Object.keys(DEFINITIONS).map((table) => [table, []]));
    this.failures = [];
    this.lastError = null;
    this.forcedInsertConflicts = new Map();
    this.stats = { queries: 0, select: 0, insert: 0, insertIfAbsent: 0, update: 0, delete: 0 };
    for (const [table, rows] of Object.entries(seed)) this.tables[table] = clone(rows);
  }

  from(table) {
    return new FakeQuery(this, table);
  }

  failNext({ table, operation, code = 'XX000', message = 'Injected database failure', details = {} }) {
    this.failures.push({ table, operation, error: databaseError(code, message, details) });
  }

  forceInsertConflict(table, times = 1) {
    this.forcedInsertConflicts.set(table, times);
  }

  takeFailure(table, operation) {
    const index = this.failures.findIndex((failure) => failure.table === table && failure.operation === operation);
    return index === -1 ? null : this.failures.splice(index, 1)[0].error;
  }

  count(table) {
    return this.tables[table].length;
  }

  rows(table) {
    return clone(this.tables[table]);
  }
}

export const fakeDbDefinitions = DEFINITIONS;
