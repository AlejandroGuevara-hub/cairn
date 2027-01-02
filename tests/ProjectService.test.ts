import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createUlid } from '../src/domain/ulid';
import { CURRENT_SCHEMA_VERSION, DEFAULT_LAYER_NAME } from '../src/domain/project';
import { ProjectService } from '../src/application/ProjectService';
import { NodeSqlClient } from './support/NodeSqlClient';
import { NodeProjectStore } from './support/NodeProjectStore';

function createIdGenerator(): () => string {
  let index = 0;
  return () => {
    index += 1;
    return createUlid(1_700_000_000_000 + index, () => new Uint8Array(10).fill(index % 256));
  };
}

describe('ProjectService con SQLite real', () => {
  let root: string;
  let sql: NodeSqlClient;
  let store: NodeProjectStore;
  let service: ProjectService;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'cairn-test-'));
    sql = new NodeSqlClient(root);
    store = new NodeProjectStore(root);
    let tick = 0;
    service = new ProjectService({
      store,
      sql,
      now: () => new Date(Date.UTC(2027, 0, 2, 0, 0, tick++)),
      newId: createIdGenerator(),
    });
  });

  afterEach(async () => {
    await sql.closeProject();
    rmSync(root, { recursive: true, force: true });
  });

  it('crea proyecto con manifest, base y capa General', async () => {
    const manifest = await service.createProject('  Proyecto Norte  ');
    expect(manifest.name).toBe('Proyecto Norte');
    expect(manifest.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(existsSync(join(root, 'projects', manifest.id, 'manifest.json'))).toBe(true);
    expect(existsSync(join(root, 'projects', manifest.id, 'project.sqlite'))).toBe(true);
    expect(existsSync(join(root, 'projects', manifest.id, 'assets'))).toBe(true);

    const list = await service.listProjects();
    expect(list.projects.map((project) => project.id)).toEqual([manifest.id]);
    expect(list.unreadable).toEqual([]);
  });

  it('abre proyecto, restaura capa activa y persiste cámara', async () => {
    const manifest = await service.createProject('Proyecto');
    const session = await service.openProject(manifest.id);
    expect(session.layers).toHaveLength(1);
    expect(session.layers[0]?.name).toBe(DEFAULT_LAYER_NAME);
    expect(session.activeLayer.id).toBe(session.layers[0]?.id);
    expect(session.settings.layerDisplayMode).toBe('dim');
    expect(session.activeLayer.cameraZoom).toBe(1);

    await session.saveLayerCamera(session.activeLayer.id, { x: 340, y: -120, zoom: 1.75 });
    await session.close();

    const reopened = await service.openProject(manifest.id);
    expect(reopened.activeLayer.cameraX).toBe(340);
    expect(reopened.activeLayer.cameraY).toBe(-120);
    expect(reopened.activeLayer.cameraZoom).toBe(1.75);
    await reopened.close();
  });

  it('rechaza manifiestos inválidos y los reporta sin romper la lista', async () => {
    const manifest = await service.createProject('Válido');
    const { mkdirSync, writeFileSync } = await import('node:fs');
    const invalidDir = join(root, 'projects', '01ARZ3NDEKTSV4RRFFQ69G5FAV');
    mkdirSync(invalidDir, { recursive: true });
    writeFileSync(join(invalidDir, 'manifest.json'), '{ roto', 'utf8');

    const list = await service.listProjects();
    expect(list.projects.map((project) => project.id)).toEqual([manifest.id]);
    expect(list.unreadable).toHaveLength(1);
    expect(list.unreadable[0]?.entryName).toBe('01ARZ3NDEKTSV4RRFFQ69G5FAV');
  });

  it('mantiene foráneas y elimina conexiones en cascada', async () => {
    const manifest = await service.createProject('Cascada');
    await sql.openProject(manifest.id);
    const nodeA = createUlid(1000, () => new Uint8Array(10).fill(1));
    const nodeB = createUlid(1000, () => new Uint8Array(10).fill(2));
    const edge = createUlid(1000, () => new Uint8Array(10).fill(3));
    const now = '2027-01-02T00:00:00.000Z';

    await sql.execute(
      `INSERT INTO nodes (id, type, x, y, width, height, content, created_at, updated_at)
       VALUES (?, 'text', 0, 0, 200, 120, '{"markdown":""}', ?, ?)`,
      [nodeA, now, now],
    );
    await sql.execute(
      `INSERT INTO nodes (id, type, x, y, width, height, content, created_at, updated_at)
       VALUES (?, 'text', 300, 0, 200, 120, '{"markdown":""}', ?, ?)`,
      [nodeB, now, now],
    );
    await sql.execute(
      `INSERT INTO edges (id, source_id, target_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?)`,
      [edge, nodeA, nodeB, now, now],
    );
    await expect(
      sql.execute(
        `INSERT INTO edges (id, source_id, target_id, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?)`,
        [createUlid(1001), nodeA, nodeA, now, now],
      ),
    ).rejects.toThrow();

    await sql.execute('DELETE FROM nodes WHERE id = ?', [nodeA]);
    const remaining = await sql.select<{ count: number }>('SELECT COUNT(*) AS count FROM edges');
    expect(remaining[0]?.count).toBe(0);
  });

  it('aplica migraciones dentro de una transacción y crea copia de seguridad', async () => {
    const manifest = await service.createProject('Migración');
    await sql.openProject(manifest.id);
    const backup = await sql.backupProject(manifest.id, 'pre-v1');
    expect(existsSync(backup)).toBe(true);
    const versionRows = await sql.select<{ user_version: number }>('PRAGMA user_version');
    expect(versionRows[0]?.user_version).toBe(1);

    await sql
      .transaction([
        {
          sql: 'INSERT INTO layers (id, name, color, camera_x, camera_y, camera_zoom, created_at, updated_at) VALUES (?, ?, NULL, 0, 0, 1, ?, ?)',
          params: [
            createUlid(2000),
            'Fallida',
            '2027-01-02T00:00:00.000Z',
            '2027-01-02T00:00:00.000Z',
          ],
        },
        { sql: 'INSERT INTO tabla_inexistente (id) VALUES (1)' },
      ])
      .catch(() => undefined);

    const layers = await sql.select<{ name: string }>('SELECT name FROM layers');
    expect(layers.map((layer) => layer.name)).not.toContain('Fallida');
  });
});
