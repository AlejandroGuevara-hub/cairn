import { describe, expect, it } from 'vitest';
import {
  cullNodes,
  getLodLevel,
  getVisibleWorldRect,
  MAX_ZOOM,
  MIN_ZOOM,
  panCamera,
  screenToWorld,
  worldToScreen,
  zoomCameraAt,
  type Camera,
  type CullNode,
  type ViewportSize,
} from './board';

const viewport: ViewportSize = { width: 800, height: 600 };

describe('cámara del tablero', () => {
  it('convierte entre mundo y pantalla de forma inversa', () => {
    const camera: Camera = { x: 120, y: -40, zoom: 1.5 };
    const point = { x: 300, y: 250 };
    const screen = worldToScreen(camera, point, viewport);
    const world = screenToWorld(camera, screen, viewport);
    expect(world.x).toBeCloseTo(point.x);
    expect(world.y).toBeCloseTo(point.y);
  });

  it('hace zoom manteniendo fijo el punto bajo el puntero', () => {
    const camera: Camera = { x: 10, y: 20, zoom: 1 };
    const anchor = { x: 650, y: 120 };
    const before = screenToWorld(camera, anchor, viewport);
    const next = zoomCameraAt(camera, anchor, 2, viewport);
    const after = screenToWorld(next, anchor, viewport);
    expect(next.zoom).toBe(2);
    expect(after.x).toBeCloseTo(before.x);
    expect(after.y).toBeCloseTo(before.y);
  });

  it('respeta los límites de zoom', () => {
    const camera: Camera = { x: 0, y: 0, zoom: 1 };
    expect(zoomCameraAt(camera, { x: 0, y: 0 }, 100, viewport).zoom).toBe(MAX_ZOOM);
    expect(zoomCameraAt(camera, { x: 0, y: 0 }, 0.001, viewport).zoom).toBe(MIN_ZOOM);
  });

  it('desplaza la cámara en sentido contrario al arrastre', () => {
    const camera: Camera = { x: 0, y: 0, zoom: 2 };
    const moved = panCamera(camera, 40, -20);
    expect(moved.x).toBe(-20);
    expect(moved.y).toBe(10);
  });

  it('calcula el rectángulo visible con margen de precarga', () => {
    const camera: Camera = { x: 100, y: 50, zoom: 2 };
    const rect = getVisibleWorldRect(camera, viewport, 0.5);
    expect(rect).toEqual({ minX: -200, minY: -175, maxX: 400, maxY: 275 });
  });

  it('descarta nodos fuera del viewport y conserva los visibles', () => {
    const nodes: CullNode[] = [
      { id: 'visible', x: 0, y: 0, width: 100, height: 50 },
      { id: 'lejos', x: 2000, y: 2000, width: 100, height: 50 },
      { id: 'borde', x: 390, y: 290, width: 50, height: 50 },
    ];
    const camera: Camera = { x: 0, y: 0, zoom: 1 };
    const visible = cullNodes(nodes, camera, viewport, 0.1).map((node) => node.id);
    expect(visible).toContain('visible');
    expect(visible).toContain('borde');
    expect(visible).not.toContain('lejos');
  });

  it('calcula niveles de detalle por zoom', () => {
    expect(getLodLevel(1)).toBe('full');
    expect(getLodLevel(0.6)).toBe('full');
    expect(getLodLevel(0.59)).toBe('compact');
    expect(getLodLevel(0.4)).toBe('compact');
    expect(getLodLevel(0.39)).toBe('minimal');
  });
});
