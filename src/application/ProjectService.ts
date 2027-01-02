import {
  assertSupportedSchemaVersion,
  createLayer,
  createProjectBootstrap,
  CURRENT_SCHEMA_VERSION,
  DEFAULT_LAYER_NAME,
  ManifestError,
  type ProjectManifest,
} from '../domain/project';
import { createUlid } from '../domain/ulid';
import type {
  ProjectList,
  ProjectServiceContract,
  ProjectSession,
  ProjectStore,
  SqlClient,
} from './ports';
import { getPendingMigrations } from '../infrastructure/sqlite/migrations';
import { SqliteProjectRepository } from '../infrastructure/sqlite/SqliteProjectRepository';

export interface ProjectServiceDependencies {
  store: ProjectStore;
  sql: SqlClient;
  now?: () => Date;
  newId?: () => string;
}

export class ProjectService implements ProjectServiceContract {
  private readonly store: ProjectStore;
  private readonly sql: SqlClient;
  private readonly now: () => Date;
  private readonly newId: () => string;

  constructor(dependencies: ProjectServiceDependencies) {
    this.store = dependencies.store;
    this.sql = dependencies.sql;
    this.now = dependencies.now ?? (() => new Date());
    this.newId = dependencies.newId ?? (() => createUlid());
  }

  async listProjects(): Promise<ProjectList> {
    return this.store.listProjects();
  }

  async createProject(name: string): Promise<ProjectManifest> {
    const bootstrap = createProjectBootstrap(name, {
      now: this.now(),
      newId: this.newId,
    });

    return this.createProjectWithBootstrap(bootstrap);
  }

  private async createProjectWithBootstrap(
    bootstrap: ReturnType<typeof createProjectBootstrap>,
  ): Promise<ProjectManifest> {
    await this.store.createProject(bootstrap.manifest);

    try {
      await this.sql.openProject(bootstrap.manifest.id);
      const repository = new SqliteProjectRepository(this.sql);
      await this.applyMigrations(0);
      await repository.insertLayer(bootstrap.generalLayer);
      await repository.setSetting(
        'activeLayerId',
        bootstrap.generalLayer.id,
        bootstrap.manifest.createdAt,
      );
      await repository.setSetting(
        'layerDisplayMode',
        bootstrap.settings.layerDisplayMode,
        bootstrap.manifest.createdAt,
      );
      await this.sql.closeProject();
      return bootstrap.manifest;
    } catch (error) {
      await this.sql.closeProject().catch(() => undefined);
      await this.store.removeProject(bootstrap.manifest.id).catch(() => undefined);
      throw error;
    }
  }

  async openProject(projectId: string): Promise<ProjectSession> {
    const manifest = await this.store.readManifest(projectId);
    assertSupportedSchemaVersion(manifest);
    await this.sql.openProject(projectId);

    try {
      const repository = new SqliteProjectRepository(this.sql);
      const userVersion = await repository.getUserVersion();

      if (userVersion > CURRENT_SCHEMA_VERSION) {
        throw new ManifestError('La base del proyecto usa una versión más reciente de Cairn.');
      }

      if (userVersion < CURRENT_SCHEMA_VERSION) {
        if (userVersion > 0) {
          await this.sql.backupProject(projectId, `pre-v${userVersion}`);
        }
        await this.applyMigrations(userVersion);
        manifest.schemaVersion = CURRENT_SCHEMA_VERSION;
        manifest.updatedAt = this.now().toISOString();
        await this.store.writeManifest(manifest);
      }

      let layers = await repository.listLayers();
      if (layers.length === 0) {
        const general = createLayer(DEFAULT_LAYER_NAME, this.now().toISOString(), this.newId());
        await repository.insertLayer(general);
        layers = [general];
      }

      let settings = await repository.getSettings();
      let activeLayer = layers.find((layer) => layer.id === settings.activeLayerId);
      if (!activeLayer) {
        const general = layers.find((layer) => layer.name === DEFAULT_LAYER_NAME) ?? layers[0];
        if (!general) {
          throw new ManifestError('El proyecto no tiene ninguna capa disponible.');
        }
        activeLayer = general;
        settings = { ...settings, activeLayerId: general.id };
        await repository.setSetting('activeLayerId', general.id, this.now().toISOString());
      }

      const session: ProjectSession = {
        manifest,
        layers,
        activeLayer,
        settings,
        saveLayerCamera: async (layerId, camera) => {
          await repository.updateLayerCamera(layerId, camera, this.now().toISOString());
        },
        close: async () => {
          await this.sql.closeProject();
        },
      };

      return session;
    } catch (error) {
      await this.sql.closeProject().catch(() => undefined);
      throw error;
    }
  }

  private async applyMigrations(fromVersion: number): Promise<void> {
    const pending = getPendingMigrations(fromVersion);
    for (const migration of pending) {
      await this.sql.transaction([
        ...migration.statements,
        { sql: `PRAGMA user_version = ${migration.version}` },
      ]);
    }
  }
}
