import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ProjectSession } from '../../application/ports';
import { createDevScene, isDevSceneEnabled } from '../../application/devScene';
import { SaveCoordinator } from '../../application/SaveCoordinator';
import { normalizeCamera, type Camera } from '../../domain/board';
import { errorMessage } from '../errors';
import { BoardViewport } from '../components/BoardViewport';
import { StatusBar } from '../components/StatusBar';
import { TopBar } from '../components/TopBar';

interface BoardScreenProps {
  session: ProjectSession;
  onBack: () => void;
}

export function BoardScreen({ session, onBack }: BoardScreenProps) {
  const [saveError, setSaveError] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);

  const [coordinator] = useState(
    () =>
      new SaveCoordinator({
        delayMs: 500,
        onError: (error) => setSaveError(errorMessage(error)),
        onSaved: () => setSaveError(null),
      }),
  );

  useEffect(() => {
    return () => {
      coordinator.cancel();
    };
  }, [coordinator]);

  const nodes = useMemo(() => (isDevSceneEnabled() ? createDevScene() : []), []);
  const initialCamera = useMemo(
    () =>
      normalizeCamera({
        x: session.activeLayer.cameraX,
        y: session.activeLayer.cameraY,
        zoom: session.activeLayer.cameraZoom,
      }),
    [session],
  );

  const handleCameraChange = useCallback(
    (camera: Camera) => {
      const layerId = session.activeLayer.id;
      coordinator.schedule(`layer-camera:${layerId}`, async () => {
        await session.saveLayerCamera(layerId, camera);
      });
    },
    [coordinator, session],
  );

  const handleBack = useCallback(async () => {
    if (leaving) {
      return;
    }
    setLeaving(true);
    await coordinator.flush();
    if (coordinator.hasPending()) {
      setLeaving(false);
      return;
    }
    try {
      await session.close();
      onBack();
    } catch (error) {
      setSaveError(errorMessage(error));
      setLeaving(false);
    }
  }, [coordinator, leaving, onBack, session]);

  return (
    <div className="app-shell">
      <TopBar
        context={`${session.manifest.name} · ${session.activeLayer.name}`}
        onBack={() => void handleBack()}
        backLabel="Biblioteca"
        backDisabled={leaving}
      />
      <main className="board-workspace">
        <div className="board-column">
          <BoardViewport
            initialCamera={initialCamera}
            nodes={nodes}
            onCameraChange={handleCameraChange}
          />
        </div>
        <aside className="inspector" aria-label="Inspector">
          <span className="inspector-label">Inspector</span>
          <h2 className="inspector-title">Sin nodo seleccionado</h2>
          <p className="inspector-empty">
            Cuando existan nodos en el tablero, aquí se mostrará su contenido y sus propiedades.
          </p>
          <footer className="inspector-foot">Capa General · vista guardada</footer>
        </aside>
      </main>
      <StatusBar
        status={saveError ? `Error al guardar: ${saveError}` : 'Guardado local'}
        error={Boolean(saveError)}
        items={[
          session.manifest.name,
          `Capa ${session.activeLayer.name}`,
          nodes.length > 0 ? `${nodes.length} nodos (dev)` : '0 nodos',
          'Cairn 0.1.0',
        ]}
      />
    </div>
  );
}
