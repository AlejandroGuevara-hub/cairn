import type { SqlStatement } from '../../application/ports';
import { CURRENT_SCHEMA_VERSION } from '../../domain/project';

export interface Migration {
  version: number;
  description: string;
  statements: SqlStatement[];
}

export const INITIAL_SCHEMA_STATEMENTS: SqlStatement[] = [
  {
    sql: `CREATE TABLE layers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL CHECK (length(trim(name)) > 0),
      color TEXT,
      camera_x REAL NOT NULL,
      camera_y REAL NOT NULL,
      camera_zoom REAL NOT NULL CHECK (camera_zoom > 0),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
  },
  {
    sql: `CREATE TABLE nodes (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      x REAL NOT NULL,
      y REAL NOT NULL,
      width REAL NOT NULL CHECK (width > 0),
      height REAL NOT NULL CHECK (height > 0),
      content TEXT NOT NULL,
      style TEXT,
      z_index INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
  },
  {
    sql: `CREATE TABLE edges (
      id TEXT PRIMARY KEY,
      source_id TEXT NOT NULL REFERENCES nodes(id) ON DELETE CASCADE,
      target_id TEXT NOT NULL REFERENCES nodes(id) ON DELETE CASCADE,
      type TEXT NOT NULL DEFAULT 'branch',
      label TEXT NOT NULL DEFAULT '',
      directed INTEGER NOT NULL DEFAULT 1 CHECK (directed IN (0, 1)),
      style TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      CHECK (source_id <> target_id)
    )`,
  },
  {
    sql: `CREATE TABLE layer_nodes (
      layer_id TEXT NOT NULL REFERENCES layers(id) ON DELETE CASCADE,
      node_id TEXT NOT NULL REFERENCES nodes(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      PRIMARY KEY (layer_id, node_id)
    )`,
  },
  {
    sql: `CREATE TABLE settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
  },
  { sql: 'CREATE INDEX idx_edges_source ON edges(source_id)' },
  { sql: 'CREATE INDEX idx_edges_target ON edges(target_id)' },
  { sql: 'CREATE INDEX idx_layer_nodes_node ON layer_nodes(node_id)' },
  { sql: 'CREATE INDEX idx_nodes_bounds ON nodes(x, y, width, height)' },
];

export const MIGRATIONS: Migration[] = [
  {
    version: 1,
    description: 'create_initial_schema',
    statements: INITIAL_SCHEMA_STATEMENTS,
  },
];

export function getPendingMigrations(
  currentVersion: number,
  targetVersion: number = CURRENT_SCHEMA_VERSION,
): Migration[] {
  return MIGRATIONS.filter(
    (migration) => migration.version > currentVersion && migration.version <= targetVersion,
  ).sort((left, right) => left.version - right.version);
}
