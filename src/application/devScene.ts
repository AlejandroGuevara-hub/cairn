import type { CullNode } from '../domain/board';

export interface SceneNode extends CullNode {
  kicker: string;
  title: string;
  meta: string;
}

export function createDevScene(count = 2000): SceneNode[] {
  let seed = 0x2f6e2b1;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };

  const columns = Math.ceil(Math.sqrt(count * 1.6));
  const nodes: SceneNode[] = [];

  for (let index = 0; index < count; index += 1) {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const width = 240 + Math.round(random() * 80);
    const height = 132 + Math.round(random() * 48);
    const x = column * 380 + Math.round(random() * 72) - 36;
    const y = row * 236 + Math.round(random() * 56) - 28;

    nodes.push({
      id: `dev-${index + 1}`,
      x,
      y,
      width,
      height,
      kicker: `HITO ${String(index + 1).padStart(4, '0')}`,
      title: `Nodo de prueba ${index + 1}`,
      meta: 'Nota sintética para medir el culling, los niveles de detalle y el rendimiento del tablero.',
    });
  }

  return nodes;
}

export function isDevSceneEnabled(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return false;
  }
  return (
    import.meta.env.VITE_CAIRN_DEV_SCENE === '1' ||
    new URLSearchParams(window.location.search).has('scene')
  );
}
