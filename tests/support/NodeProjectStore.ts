import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import type { ProjectList, ProjectStore } from '../../src/application/ports';
import {
  ManifestError,
  parseManifest,
  serializeManifest,
  type ProjectManifest,
} from '../../src/domain/project';
import { isValidUlid } from '../../src/domain/ulid';

export class NodeProjectStore implements ProjectStore {
  constructor(private readonly root: string) {}

  private projectsDir(): string {
    return join(this.root, 'projects');
  }

  private projectDir(id: string): string {
    return join(this.projectsDir(), id);
  }

  async listProjects(): Promise<ProjectList> {
    const root = this.projectsDir();
    if (!existsSync(root)) {
      mkdirSync(root, { recursive: true });
    }
    const projects: ProjectManifest[] = [];
    const unreadable: ProjectList['unreadable'] = [];

    for (const entry of readdirSync(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue;
      }
      if (!isValidUlid(entry.name)) {
        unreadable.push({
          entryName: entry.name,
          reason: 'La carpeta no tiene un identificador de proyecto válido.',
        });
        continue;
      }
      try {
        projects.push(await this.readManifest(entry.name));
      } catch (error) {
        unreadable.push({
          entryName: entry.name,
          reason: error instanceof Error ? error.message : String(error),
        });
      }
    }

    projects.sort(
      (left, right) =>
        right.updatedAt.localeCompare(left.updatedAt) || left.name.localeCompare(right.name, 'es'),
    );
    return { projects, unreadable };
  }

  async createProject(manifest: ProjectManifest): Promise<void> {
    const directory = this.projectDir(manifest.id);
    if (existsSync(directory)) {
      throw new Error('Ya existe un proyecto con ese identificador.');
    }
    mkdirSync(join(directory, 'assets'), { recursive: true });
    this.writeAtomicManifest(manifest);
  }

  async readManifest(projectId: string): Promise<ProjectManifest> {
    if (!isValidUlid(projectId)) {
      throw new ManifestError('El identificador del proyecto no es válido.');
    }
    const raw = readFileSync(join(this.projectDir(projectId), 'manifest.json'), 'utf8');
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new ManifestError('El manifest no contiene JSON válido.');
    }
    const manifest = parseManifest(parsed);
    if (manifest.id !== projectId) {
      throw new ManifestError('El ID del manifest no coincide con su carpeta.');
    }
    return manifest;
  }

  async writeManifest(manifest: ProjectManifest): Promise<void> {
    parseManifest(manifest);
    this.writeAtomicManifest(manifest);
  }

  async removeProject(projectId: string): Promise<void> {
    if (!isValidUlid(projectId)) {
      throw new Error('El identificador del proyecto no es válido.');
    }
    const directory = this.projectDir(projectId);
    if (existsSync(directory)) {
      rmSync(directory, { recursive: true, force: true });
    }
  }

  private writeAtomicManifest(manifest: ProjectManifest): void {
    const target = join(this.projectDir(manifest.id), 'manifest.json');
    const temporary = `${target}.tmp`;
    writeFileSync(temporary, serializeManifest(manifest), 'utf8');
    try {
      renameSync(temporary, target);
    } catch (error) {
      rmSync(temporary, { force: true });
      throw error;
    }
  }
}
