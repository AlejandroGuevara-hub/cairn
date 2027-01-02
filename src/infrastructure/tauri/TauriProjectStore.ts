import {
  BaseDirectory,
  exists,
  mkdir,
  readDir,
  readTextFile,
  remove,
  rename,
  writeTextFile,
} from '@tauri-apps/plugin-fs';
import type { ProjectList, ProjectStore } from '../../application/ports';
import {
  ManifestError,
  parseManifest,
  serializeManifest,
  type ProjectManifest,
} from '../../domain/project';
import { isValidUlid } from '../../domain/ulid';

const BASE_DIR = BaseDirectory.AppData;
const PROJECTS_DIR = 'projects';

function projectDir(projectId: string): string {
  return `${PROJECTS_DIR}/${projectId}`;
}

function manifestPath(projectId: string): string {
  return `${projectDir(projectId)}/manifest.json`;
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

export class TauriProjectStore implements ProjectStore {
  async listProjects(): Promise<ProjectList> {
    if (!(await exists(PROJECTS_DIR, { baseDir: BASE_DIR }))) {
      await mkdir(PROJECTS_DIR, { baseDir: BASE_DIR, recursive: true });
    }

    const entries = await readDir(PROJECTS_DIR, { baseDir: BASE_DIR });
    const projects: ProjectManifest[] = [];
    const unreadable: ProjectList['unreadable'] = [];

    for (const entry of entries) {
      if (!entry.isDirectory) {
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
        const manifest = await this.readManifest(entry.name);
        if (manifest.id !== entry.name) {
          throw new ManifestError('El ID del manifest no coincide con su carpeta.');
        }
        projects.push(manifest);
      } catch (error) {
        unreadable.push({ entryName: entry.name, reason: errorMessage(error) });
      }
    }

    projects.sort(
      (left, right) =>
        right.updatedAt.localeCompare(left.updatedAt) || left.name.localeCompare(right.name, 'es'),
    );

    return { projects, unreadable };
  }

  async createProject(manifest: ProjectManifest): Promise<void> {
    const directory = projectDir(manifest.id);
    if (await exists(directory, { baseDir: BASE_DIR })) {
      throw new Error('Ya existe un proyecto con ese identificador.');
    }
    await mkdir(directory, { baseDir: BASE_DIR, recursive: true });
    await mkdir(`${directory}/assets`, { baseDir: BASE_DIR, recursive: true });
    await this.writeAtomicManifest(manifest);
  }

  async readManifest(projectId: string): Promise<ProjectManifest> {
    if (!isValidUlid(projectId)) {
      throw new ManifestError('El identificador del proyecto no es válido.');
    }
    const raw = await readTextFile(manifestPath(projectId), { baseDir: BASE_DIR });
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
    await this.writeAtomicManifest(manifest);
  }

  async removeProject(projectId: string): Promise<void> {
    if (!isValidUlid(projectId)) {
      throw new Error('El identificador del proyecto no es válido.');
    }
    const directory = projectDir(projectId);
    if (await exists(directory, { baseDir: BASE_DIR })) {
      await remove(directory, { baseDir: BASE_DIR, recursive: true });
    }
  }

  private async writeAtomicManifest(manifest: ProjectManifest): Promise<void> {
    const target = manifestPath(manifest.id);
    const temporary = `${target}.tmp`;
    await writeTextFile(temporary, serializeManifest(manifest), { baseDir: BASE_DIR });
    try {
      await rename(temporary, target, {
        oldPathBaseDir: BASE_DIR,
        newPathBaseDir: BASE_DIR,
      });
    } catch (error) {
      await remove(temporary, { baseDir: BASE_DIR }).catch(() => undefined);
      throw error;
    }
  }
}
