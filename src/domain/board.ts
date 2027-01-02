export interface Point {
  x: number;
  y: number;
}

export interface ViewportSize {
  width: number;
  height: number;
}

export interface Camera {
  x: number;
  y: number;
  zoom: number;
}

export interface Rect {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface CullNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export type LodLevel = 'full' | 'compact' | 'minimal';

export const MIN_ZOOM = 0.2;
export const MAX_ZOOM = 3;
export const LOD_METADATA_MIN_ZOOM = 0.6;
export const LOD_KICKER_MIN_ZOOM = 0.4;

export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) {
    return 1;
  }
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
}

export function normalizeCamera(camera: Camera): Camera {
  return {
    x: Number.isFinite(camera.x) ? camera.x : 0,
    y: Number.isFinite(camera.y) ? camera.y : 0,
    zoom: clampZoom(camera.zoom),
  };
}

export function screenToWorld(camera: Camera, point: Point, viewport: ViewportSize): Point {
  return {
    x: (point.x - viewport.width / 2) / camera.zoom + camera.x,
    y: (point.y - viewport.height / 2) / camera.zoom + camera.y,
  };
}

export function worldToScreen(camera: Camera, point: Point, viewport: ViewportSize): Point {
  return {
    x: (point.x - camera.x) * camera.zoom + viewport.width / 2,
    y: (point.y - camera.y) * camera.zoom + viewport.height / 2,
  };
}

export function panCamera(camera: Camera, deltaX: number, deltaY: number): Camera {
  return {
    x: camera.x - deltaX / camera.zoom,
    y: camera.y - deltaY / camera.zoom,
    zoom: camera.zoom,
  };
}

export function zoomCameraAt(
  camera: Camera,
  anchor: Point,
  nextZoom: number,
  viewport: ViewportSize,
): Camera {
  const zoom = clampZoom(nextZoom);
  const worldAnchor = screenToWorld(camera, anchor, viewport);
  return {
    x: worldAnchor.x - (anchor.x - viewport.width / 2) / zoom,
    y: worldAnchor.y - (anchor.y - viewport.height / 2) / zoom,
    zoom,
  };
}

export function getVisibleWorldRect(camera: Camera, viewport: ViewportSize, overscan = 0): Rect {
  const halfWidth = viewport.width / (2 * camera.zoom);
  const halfHeight = viewport.height / (2 * camera.zoom);
  const marginX = halfWidth * overscan;
  const marginY = halfHeight * overscan;
  return {
    minX: camera.x - halfWidth - marginX,
    minY: camera.y - halfHeight - marginY,
    maxX: camera.x + halfWidth + marginX,
    maxY: camera.y + halfHeight + marginY,
  };
}

export function intersectsRect(node: CullNode, rect: Rect): boolean {
  return (
    node.x < rect.maxX &&
    node.x + node.width > rect.minX &&
    node.y < rect.maxY &&
    node.y + node.height > rect.minY
  );
}

export function cullNodes<T extends CullNode>(
  nodes: readonly T[],
  camera: Camera,
  viewport: ViewportSize,
  overscan = 0.12,
): T[] {
  const rect = getVisibleWorldRect(camera, viewport, overscan);
  return nodes.filter((node) => intersectsRect(node, rect));
}

export function getLodLevel(zoom: number): LodLevel {
  if (zoom >= LOD_METADATA_MIN_ZOOM) {
    return 'full';
  }
  if (zoom >= LOD_KICKER_MIN_ZOOM) {
    return 'compact';
  }
  return 'minimal';
}
