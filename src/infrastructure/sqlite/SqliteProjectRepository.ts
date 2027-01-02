import type { SqlClient } from '../../application/ports';
import { normalizeCamera, type Camera } from '../../domain/board';
import type { Layer, LayerDisplayMode, ProjectSettings } from '../../domain/project';

interface LayerRow {
  id: string;
  name: string;
  color: string | null;
  cameraX: number;
  cameraY: number;
  cameraZoom: number;
  createdAt: string;
  updatedAt: string;
}

interface SettingRow {
  key: string;
  value: string;
}

function mapLayer(row: LayerRow): Layer {
  return {
    id: row.id,
    name: row.name,
    color: row.color,
    cameraX: Number(row.cameraX),
    cameraY: Number(row.cameraY),
    cameraZoom: Number(row.cameraZoom),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export class SqliteProjectRepository {
  constructor(private readonly sql: SqlClient) {}

  async getUserVersion(): Promise<number> {
    const rows = await this.sql.select<{ user_version: number }>('PRAGMA user_version');
    const value = rows[0]?.user_version;
    return typeof value === 'number' && Number.isInteger(value) ? value : 0;
  }

  async listLayers(): Promise<Layer[]> {
    const rows = await this.sql.select<LayerRow>(
      `SELECT id, name, color,
              camera_x AS cameraX, camera_y AS cameraY, camera_zoom AS cameraZoom,
              created_at AS createdAt, updated_at AS updatedAt
       FROM layers
       ORDER BY created_at ASC, id ASC`,
    );
    return rows.map(mapLayer);
  }

  async getLayer(layerId: string): Promise<Layer | null> {
    const rows = await this.sql.select<LayerRow>(
      `SELECT id, name, color,
              camera_x AS cameraX, camera_y AS cameraY, camera_zoom AS cameraZoom,
              created_at AS createdAt, updated_at AS updatedAt
       FROM layers
       WHERE id = ?`,
      [layerId],
    );
    const row = rows[0];
    return row ? mapLayer(row) : null;
  }

  async insertLayer(layer: Layer): Promise<void> {
    await this.sql.execute(
      `INSERT INTO layers (id, name, color, camera_x, camera_y, camera_zoom, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        layer.id,
        layer.name,
        layer.color,
        layer.cameraX,
        layer.cameraY,
        layer.cameraZoom,
        layer.createdAt,
        layer.updatedAt,
      ],
    );
  }

  async updateLayerCamera(layerId: string, camera: Camera, updatedAt: string): Promise<void> {
    const safeCamera = normalizeCamera(camera);
    const changed = await this.sql.execute(
      `UPDATE layers
       SET camera_x = ?, camera_y = ?, camera_zoom = ?, updated_at = ?
       WHERE id = ?`,
      [safeCamera.x, safeCamera.y, safeCamera.zoom, updatedAt, layerId],
    );
    if (changed === 0) {
      throw new Error('La capa indicada no existe.');
    }
  }

  async getSettings(): Promise<ProjectSettings> {
    const rows = await this.sql.select<SettingRow>(
      `SELECT key, value FROM settings WHERE key IN (?, ?)`,
      ['activeLayerId', 'layerDisplayMode'],
    );
    const values = new Map(rows.map((row) => [row.key, row.value]));
    let activeLayerId: string | null = null;
    let layerDisplayMode: LayerDisplayMode = 'dim';

    const rawActive = values.get('activeLayerId');
    if (rawActive !== undefined) {
      try {
        const parsed: unknown = JSON.parse(rawActive);
        if (typeof parsed === 'string') {
          activeLayerId = parsed;
        }
      } catch {
        activeLayerId = null;
      }
    }

    const rawMode = values.get('layerDisplayMode');
    if (rawMode !== undefined) {
      try {
        const parsed: unknown = JSON.parse(rawMode);
        if (parsed === 'hide') {
          layerDisplayMode = 'hide';
        } else if (parsed === 'dim') {
          layerDisplayMode = 'dim';
        }
      } catch {
        layerDisplayMode = 'dim';
      }
    }

    return { activeLayerId, layerDisplayMode };
  }

  async setSetting(key: string, value: unknown, updatedAt: string): Promise<void> {
    await this.sql.execute(
      `INSERT INTO settings (key, value, updated_at)
       VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
      [key, JSON.stringify(value), updatedAt],
    );
  }
}
