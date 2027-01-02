import { describe, expect, it } from 'vitest';
import {
  assertSupportedSchemaVersion,
  createProjectBootstrap,
  DEFAULT_LAYER_NAME,
  ManifestError,
  parseManifest,
  serializeManifest,
  validateProjectName,
} from './project';

const ID_A = '01ARZ3NDEKTSV4RRFFQ69G5FAV';
const ID_B = '01ARZ3NDEKTSV4RRFFQ69G5FAW';

describe('proyecto', () => {
  it('normaliza el nombre y rechaza nombres vacíos o largos', () => {
    expect(validateProjectName('  Mi proyecto  ')).toBe('Mi proyecto');
    expect(() => validateProjectName('   ')).toThrow('vacío');
    expect(() => validateProjectName('x'.repeat(121))).toThrow('120');
  });

  it('crea manifest, capa General y ajustes iniciales', () => {
    const bootstrap = createProjectBootstrap('  Proyecto Norte  ', {
      now: new Date('2027-01-02T03:04:05.000Z'),
      newId: (() => {
        let index = 0;
        return () => {
          index += 1;
          return index === 1 ? ID_A : ID_B;
        };
      })(),
    });

    expect(bootstrap.manifest).toEqual({
      id: ID_A,
      name: 'Proyecto Norte',
      schemaVersion: 1,
      createdAt: '2027-01-02T03:04:05.000Z',
      updatedAt: '2027-01-02T03:04:05.000Z',
    });
    expect(bootstrap.generalLayer.name).toBe(DEFAULT_LAYER_NAME);
    expect(bootstrap.generalLayer.id).toBe(ID_B);
    expect(bootstrap.generalLayer.cameraZoom).toBe(1);
    expect(bootstrap.settings).toEqual({
      activeLayerId: ID_B,
      layerDisplayMode: 'dim',
    });
  });

  it('valida y serializa manifiestos', () => {
    const manifest = {
      id: ID_A,
      name: 'Proyecto',
      schemaVersion: 1,
      createdAt: '2027-01-02T03:04:05.000Z',
      updatedAt: '2027-01-02T03:04:05.000Z',
    };
    expect(parseManifest(manifest)).toEqual(manifest);
    expect(JSON.parse(serializeManifest(manifest))).toEqual(manifest);

    expect(() => parseManifest(null)).toThrow(ManifestError);
    expect(() => parseManifest({ ...manifest, id: 'NO-ES-ULID' })).toThrow('ID');
    expect(() => parseManifest({ ...manifest, name: '  ' })).toThrow('nombre');
    expect(() => parseManifest({ ...manifest, schemaVersion: 0 })).toThrow('versión');
    expect(() => parseManifest({ ...manifest, createdAt: 'ayer' })).toThrow('fechas');
  });

  it('rechaza versiones de esquema futuras', () => {
    expect(() =>
      assertSupportedSchemaVersion({
        id: ID_A,
        name: 'Futuro',
        schemaVersion: 99,
        createdAt: '2027-01-02T03:04:05.000Z',
        updatedAt: '2027-01-02T03:04:05.000Z',
      }),
    ).toThrow('versión más reciente');
  });
});
