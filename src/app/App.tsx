import { useState } from 'react';
import type { ProjectServiceContract, ProjectSession } from '../application/ports';
import { errorMessage } from './errors';
import { StatusBar } from './components/StatusBar';
import { TopBar } from './components/TopBar';
import { BoardScreen } from './screens/BoardScreen';
import { LibraryScreen } from './screens/LibraryScreen';

interface AppProps {
  service: ProjectServiceContract | null;
}

export function App({ service }: AppProps) {
  const [session, setSession] = useState<ProjectSession | null>(null);
  const [opening, setOpening] = useState(false);
  const [openError, setOpenError] = useState<string | null>(null);

  if (!service) {
    return (
      <div className="app-shell">
        <TopBar context="Aplicación de escritorio" />
        <main className="desktop-only">
          <section className="desktop-only-card">
            <p className="library-eyebrow">Cairn</p>
            <h1 className="desktop-only-title">Esta vista requiere la app de escritorio</h1>
            <p className="library-subtitle">
              El tablero y los proyectos locales se abren dentro de Tauri con{' '}
              <code>npm run tauri dev</code>. El navegador no tiene acceso al almacenamiento local
              de Cairn.
            </p>
          </section>
        </main>
        <StatusBar status="Sin conexión local" items={['Cairn 0.1.0']} />
      </div>
    );
  }

  const handleOpen = async (projectId: string) => {
    if (opening) {
      return;
    }
    setOpening(true);
    setOpenError(null);
    try {
      const opened = await service.openProject(projectId);
      setSession(opened);
    } catch (error) {
      setOpenError(errorMessage(error));
    } finally {
      setOpening(false);
    }
  };

  if (session) {
    return (
      <BoardScreen
        session={session}
        onBack={() => {
          setSession(null);
          setOpenError(null);
        }}
      />
    );
  }

  return (
    <LibraryScreen
      service={service}
      onOpen={(projectId) => void handleOpen(projectId)}
      opening={opening}
      openError={openError}
    />
  );
}
