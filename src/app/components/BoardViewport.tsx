import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  clampZoom,
  cullNodes,
  getLodLevel,
  normalizeCamera,
  panCamera,
  zoomCameraAt,
  type Camera,
  type ViewportSize,
} from '../../domain/board';
import type { SceneNode } from '../../application/devScene';

interface BoardViewportProps {
  initialCamera: Camera;
  nodes: readonly SceneNode[];
  onCameraChange?: (camera: Camera) => void;
}

interface PanState {
  pointerId: number;
  lastX: number;
  lastY: number;
}

export function BoardViewport({ initialCamera, nodes, onCameraChange }: BoardViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const zoomReadoutRef = useRef<HTMLSpanElement>(null);
  const debugRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<Camera>(normalizeCamera(initialCamera));
  const sizeRef = useRef<ViewportSize>({ width: 0, height: 0 });
  const nodesRef = useRef(nodes);
  const onCameraChangeRef = useRef(onCameraChange);
  const panRef = useRef<PanState | null>(null);
  const frameRef = useRef<number | null>(null);
  const animationTimerRef = useRef<number | null>(null);
  const pendingNotifyRef = useRef(false);
  const visibleIdsRef = useRef('');
  const [visibleNodes, setVisibleNodes] = useState<SceneNode[]>([]);
  const [panning, setPanning] = useState(false);

  useEffect(() => {
    nodesRef.current = nodes;
  }, [nodes]);

  useEffect(() => {
    onCameraChangeRef.current = onCameraChange;
  }, [onCameraChange]);

  const updateDom = useCallback((animate: boolean) => {
    const world = worldRef.current;
    const { width, height } = sizeRef.current;
    const camera = cameraRef.current;

    if (world) {
      if (animate) {
        world.classList.add('is-animating');
        if (animationTimerRef.current !== null) {
          window.clearTimeout(animationTimerRef.current);
        }
        animationTimerRef.current = window.setTimeout(() => {
          world.classList.remove('is-animating');
          animationTimerRef.current = null;
        }, 320);
      } else {
        world.classList.remove('is-animating');
      }

      const translateX = width / 2 - camera.x * camera.zoom;
      const translateY = height / 2 - camera.y * camera.zoom;
      world.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${camera.zoom})`;
      world.dataset.lod = getLodLevel(camera.zoom);
    }

    if (zoomReadoutRef.current) {
      zoomReadoutRef.current.textContent = `${Math.round(camera.zoom * 100)} %`;
    }

    if (width > 0 && height > 0) {
      const visible = cullNodes(nodesRef.current, camera, { width, height }, 0.12);
      const ids = visible.map((node) => node.id).join('|');
      if (ids !== visibleIdsRef.current) {
        visibleIdsRef.current = ids;
        setVisibleNodes(visible);
      }
      if (debugRef.current) {
        debugRef.current.textContent = `Desarrollo · ${visible.length} / ${nodesRef.current.length} nodos visibles`;
      }
    }
  }, []);

  const requestRender = useCallback(() => {
    if (frameRef.current !== null) {
      return;
    }
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      updateDom(false);
      if (pendingNotifyRef.current) {
        pendingNotifyRef.current = false;
        onCameraChangeRef.current?.(cameraRef.current);
      }
    });
  }, [updateDom]);

  const commitCamera = useCallback(
    (nextCamera: Camera, options: { animate?: boolean; notify?: boolean } = {}) => {
      cameraRef.current = normalizeCamera(nextCamera);
      const notify = options.notify ?? true;
      if (options.animate) {
        updateDom(true);
        if (notify) {
          onCameraChangeRef.current?.(cameraRef.current);
        }
        return;
      }
      pendingNotifyRef.current = pendingNotifyRef.current || notify;
      requestRender();
    },
    [requestRender, updateDom],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const updateSize = () => {
      const rect = viewport.getBoundingClientRect();
      sizeRef.current = { width: rect.width, height: rect.height };
      updateDom(false);
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(viewport);

    return () => {
      observer.disconnect();
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      if (animationTimerRef.current !== null) {
        window.clearTimeout(animationTimerRef.current);
        animationTimerRef.current = null;
      }
    };
  }, [updateDom]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const handleWheel = (event: WheelEvent) => {
      if (!event.ctrlKey) {
        return;
      }
      event.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const anchor = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const factor = Math.exp(-event.deltaY * 0.0015);
      const nextZoom = clampZoom(cameraRef.current.zoom * factor);
      if (nextZoom === cameraRef.current.zoom) {
        return;
      }
      commitCamera(zoomCameraAt(cameraRef.current, anchor, nextZoom, sizeRef.current), {
        animate: false,
      });
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      viewport.removeEventListener('wheel', handleWheel);
    };
  }, [commitCamera]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) {
      return;
    }
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    panRef.current = {
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
    };
    setPanning(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pan = panRef.current;
    if (!pan || pan.pointerId !== event.pointerId) {
      return;
    }
    const deltaX = event.clientX - pan.lastX;
    const deltaY = event.clientY - pan.lastY;
    pan.lastX = event.clientX;
    pan.lastY = event.clientY;
    if (deltaX === 0 && deltaY === 0) {
      return;
    }
    commitCamera(panCamera(cameraRef.current, deltaX, deltaY), { animate: false });
  };

  const endPan = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pan = panRef.current;
    if (!pan || pan.pointerId !== event.pointerId) {
      return;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    panRef.current = null;
    setPanning(false);
  };

  const zoomBy = (factor: number) => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const rect = viewport.getBoundingClientRect();
    const anchor = { x: rect.width / 2, y: rect.height / 2 };
    const nextZoom = clampZoom(cameraRef.current.zoom * factor);
    if (nextZoom === cameraRef.current.zoom) {
      return;
    }
    commitCamera(zoomCameraAt(cameraRef.current, anchor, nextZoom, sizeRef.current), {
      animate: true,
    });
  };

  return (
    <div className="board-frame">
      <canvas className="board-edges" aria-hidden="true" />
      <div
        ref={viewportRef}
        className={`board-viewport${panning ? ' is-panning' : ''}`}
        data-testid="board-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPan}
        onPointerCancel={endPan}
        onLostPointerCapture={endPan}
      >
        <div ref={worldRef} className="board-world" data-lod="full">
          {visibleNodes.map((node) => (
            <article
              key={node.id}
              className="node-card"
              style={{
                left: `${node.x}px`,
                top: `${node.y}px`,
                width: `${node.width}px`,
                height: `${node.height}px`,
              }}
              data-node-id={node.id}
            >
              <span className="node-kicker">{node.kicker}</span>
              <h3 className="node-title">{node.title}</h3>
              <p className="node-meta">{node.meta}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="layers-pill" aria-label="Capa visible">
        <span className="layers-pill-label">Capa</span>
        <span className="layers-pill-active">General</span>
      </div>

      <div className="zoom-chip" role="group" aria-label="Controles de zoom">
        <button
          type="button"
          className="zoom-button"
          aria-label="Alejar tablero"
          onClick={() => zoomBy(1 / 1.2)}
        >
          −
        </button>
        <span ref={zoomReadoutRef} className="zoom-readout" aria-label="Zoom actual">
          100 %
        </span>
        <button
          type="button"
          className="zoom-button"
          aria-label="Acercar tablero"
          onClick={() => zoomBy(1.2)}
        >
          +
        </button>
      </div>

      <div ref={debugRef} className="dev-scene-badge" hidden={nodes.length === 0} />
    </div>
  );
}
