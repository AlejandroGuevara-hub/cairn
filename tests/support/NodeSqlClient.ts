import { DatabaseSync } from 'node:sqlite';
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { SqlClient, SqlParam, SqlStatement } from '../../src/application/ports';

export class NodeSqlClient implements SqlClient {
  private database: DatabaseSync | null = null;
  private currentPath = '';

  constructor(private readonly root: string) {}

  async openProject(projectId: string): Promise<void> {
    this.closeProject();
    const directory = join(this.root, 'projects', projectId);
    mkdirSync(directory, { recursive: true });
    this.currentPath = join(directory, 'project.sqlite');
    this.database = new DatabaseSync(this.currentPath);
    this.database.exec('PRAGMA foreign_keys = ON');
    this.database.exec('PRAGMA journal_mode = WAL');
    this.database.exec('PRAGMA busy_timeout = 5000');
  }

  async closeProject(): Promise<void> {
    if (this.database) {
      this.database.close();
      this.database = null;
    }
  }

  async execute(sql: string, params: SqlParam[] = []): Promise<number> {
    const database = this.requireDatabase();
    const result = database.prepare(sql).run(...params);
    return Number(result.changes);
  }

  async select<T>(sql: string, params: SqlParam[] = []): Promise<T[]> {
    const database = this.requireDatabase();
    return database.prepare(sql).all(...params) as T[];
  }

  async transaction(statements: SqlStatement[]): Promise<void> {
    const database = this.requireDatabase();
    database.exec('BEGIN IMMEDIATE');
    try {
      for (const statement of statements) {
        database.prepare(statement.sql).run(...(statement.params ?? []));
      }
      database.exec('COMMIT');
    } catch (error) {
      database.exec('ROLLBACK');
      throw error;
    }
  }

  async backupProject(projectId: string, label: string): Promise<string> {
    const database = this.requireDatabase();
    database.exec('PRAGMA wal_checkpoint(TRUNCATE)');
    const directory = join(this.root, 'projects', projectId, 'backups');
    mkdirSync(directory, { recursive: true });
    const destination = join(directory, `${label}.sqlite`);
    copyFileSync(this.currentPath, destination);
    return destination;
  }

  private requireDatabase(): DatabaseSync {
    if (!this.database) {
      throw new Error('No hay proyecto abierto');
    }
    return this.database;
  }
}
