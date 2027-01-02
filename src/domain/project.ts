import { createUlid, isValidUlid } from './ulid';

export const CURRENT_SCHEMA_VERSION = 1;
export const DEFAULT_LAYER_NAME = 'General';
export const MAX_PROJECT_NAME_LENGTH = 120;

export type LayerDisplayMode = 'dim' | 'hide';

export interface ProjectManifest {
  id: string;
  name: string;
  schemaVersion: number;
  createdAt: string;
  updatedAt: string;
}

export interface Layer {
  id: string;
  name: string;
  color: string | null;
  cameraX: number;
  cameraY: number;
  cameraZoom: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectSettings {
  activeLayerId: string | null;
  layerDisplayMode: LayerDisplayMode;
}

export interface ProjectBootstrap {
  manifest: ProjectManifest;
  generalLayer: Layer;
  settings: ProjectSettings;
}

export class DomainError extends Error {
  constructor(
    message: string,
    readonly code: string,
  ) {
    super(message);
    this.name = 'DomainError';
  }
}

export class ManifestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ManifestError';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidDate(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && !Number.isNaN(Date.parse(value));
}

export function validateProjectName(rawName: string): string {
  if (typeof rawName !== 'string') {
    throw new DomainError('El nombre del proyecto debe ser texto.', 'INVALID_PROJECT_NAME');
  }
  const name = rawName.trim();
  if (name.length === 0) {
    throw new DomainError('El nombre del proyecto no puede estar vacío.', 'EMPTY_PROJECT_NAME');
  }
  if (name.length > MAX_PROJECT_NAME_LENGTH) {
    throw new DomainError(
      `El nombre del proyecto no puede superar ${MAX_PROJECT_NAME_LENGTH} caracteres.`,
      'PROJECT_NAME_TOO_LONG',
    );
  }
  return name;
}

export function createLayer(name: string, createdAt: string, id: string): Layer {
  const cleanName = name.trim();
  if (cleanName.length === 0) {
    throw new DomainError('El nombre de la capa no puede estar vacío.', 'EMPTY_LAYER_NAME');
  }
  if (!isValidUlid(id)) {
    throw new DomainError('El ID de la capa no es un ULID válido.', 'INVALID_ULID');
  }
  return {
    id,
    name: cleanName,
    color: null,
    cameraX: 0,
    cameraY: 0,
    cameraZoom: 1,
    createdAt,
    updatedAt: createdAt,
  };
}

export function createProjectBootstrap(
  rawName: string,
  options: { now?: Date; newId?: () => string } = {},
): ProjectBootstrap {
  const now = (options.now ?? new Date()).toISOString();
  const newId = options.newId ?? (() => createUlid());
  const name = validateProjectName(rawName);
  const projectId = newId();
  const layerId = newId();

  if (!isValidUlid(projectId) || !isValidUlid(layerId)) {
    throw new DomainError('Los IDs generados no son ULID válidos.', 'INVALID_ULID');
  }

  return {
    manifest: {
      id: projectId,
      name,
      schemaVersion: CURRENT_SCHEMA_VERSION,
      createdAt: now,
      updatedAt: now,
    },
    generalLayer: createLayer(DEFAULT_LAYER_NAME, now, layerId),
    settings: {
      activeLayerId: layerId,
      layerDisplayMode: 'dim',
    },
  };
}

export function parseManifest(value: unknown): ProjectManifest {
  if (!isRecord(value)) {
    throw new ManifestError('El manifest no es un objeto válido.');
  }

  const { id, name, schemaVersion, createdAt, updatedAt } = value;

  if (typeof id !== 'string' || !isValidUlid(id)) {
    throw new ManifestError('El manifest tiene un ID de proyecto inválido.');
  }
  if (typeof name !== 'string' || name.trim().length === 0) {
    throw new ManifestError('El manifest tiene un nombre de proyecto vacío.');
  }
  if (typeof schemaVersion !== 'number' || !Number.isInteger(schemaVersion) || schemaVersion < 1) {
    throw new ManifestError('El manifest tiene una versión de esquema inválida.');
  }
  if (!isValidDate(createdAt) || !isValidDate(updatedAt)) {
    throw new ManifestError('El manifest tiene fechas inválidas.');
  }

  return {
    id,
    name,
    schemaVersion,
    createdAt,
    updatedAt,
  };
}

export function assertSupportedSchemaVersion(manifest: ProjectManifest): void {
  if (manifest.schemaVersion > CURRENT_SCHEMA_VERSION) {
    throw new ManifestError(
      'El proyecto fue creado con una versión más reciente de Cairn y no se puede abrir.',
    );
  }
}

export function serializeManifest(manifest: ProjectManifest): string {
  return `${JSON.stringify(manifest, null, 2)}\n`;
}
