import type { Camera } from '../domain/board';
import type { Layer, ProjectManifest, ProjectSettings } from '../domain/project';

export type SqlParam = string | number | null;

export interface SqlStatement {
  sql: string;
  params?: SqlParam[];
}

export interface SqlClient {
  openProject(projectId: string): Promise<void>;
  closeProject(): Promise<void>;
  execute(sql: string, params?: SqlParam[]): Promise<number>;
  select<T>(sql: string, params?: SqlParam[]): Promise<T[]>;
  transaction(statements: SqlStatement[]): Promise<void>;
  backupProject(projectId: string, label: string): Promise<string>;
}

export interface UnreadableProject {
  entryName: string;
  reason: string;
}

export interface ProjectList {
  projects: ProjectManifest[];
  unreadable: UnreadableProject[];
}

export interface ProjectStore {
  listProjects(): Promise<ProjectList>;
  createProject(manifest: ProjectManifest): Promise<void>;
  readManifest(projectId: string): Promise<ProjectManifest>;
  writeManifest(manifest: ProjectManifest): Promise<void>;
  removeProject(projectId: string): Promise<void>;
}

export interface ProjectSession {
  manifest: ProjectManifest;
  layers: Layer[];
  activeLayer: Layer;
  settings: ProjectSettings;
  saveLayerCamera(layerId: string, camera: Camera): Promise<void>;
  close(): Promise<void>;
}

export interface ProjectServiceContract {
  listProjects(): Promise<ProjectList>;
  createProject(name: string): Promise<ProjectManifest>;
  openProject(projectId: string): Promise<ProjectSession>;
}
