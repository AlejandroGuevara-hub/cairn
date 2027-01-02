import { invoke } from '@tauri-apps/api/core';
import type { SqlClient, SqlParam, SqlStatement } from '../../application/ports';

interface RustStatement {
  sql: string;
  params: SqlParam[];
}

export const tauriSqlClient: SqlClient = {
  async openProject(projectId: string): Promise<void> {
    await invoke('db_open_project', { projectId });
  },

  async closeProject(): Promise<void> {
    await invoke('db_close_project');
  },

  async execute(sql: string, params: SqlParam[] = []): Promise<number> {
    return invoke<number>('db_execute', { sql, params });
  },

  async select<T>(sql: string, params: SqlParam[] = []): Promise<T[]> {
    return invoke<T[]>('db_select', { sql, params });
  },

  async transaction(statements: SqlStatement[]): Promise<void> {
    const payload: RustStatement[] = statements.map((statement) => ({
      sql: statement.sql,
      params: statement.params ?? [],
    }));
    await invoke('db_transaction', { statements: payload });
  },

  async backupProject(projectId: string, label: string): Promise<string> {
    return invoke<string>('db_backup_project', { projectId, label });
  },
};

export function isTauriRuntime(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}
