import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { ProjectList, ProjectServiceContract } from '../../application/ports';
import type { ProjectManifest } from '../../domain/project';
import { errorMessage } from '../errors';
import { StatusBar } from '../components/StatusBar';
import { TopBar } from '../components/TopBar';

interface LibraryScreenProps {
  service: ProjectServiceContract;
  onOpen: (projectId: string) => void;
  opening: boolean;
  openError: string | null;
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return 'fecha desconocida';
  }
  return new Intl.DateTimeFormat('es', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function LibraryScreen({ service, onOpen, opening, openError }: LibraryScreenProps) {
  const [projects, setProjects] = useState<ProjectManifest[]>([]);
  const [unreadable, setUnreadable] = useState<ProjectList['unreadable']>([]);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const refreshList = useCallback(async () => {
    const list = await service.listProjects();
    setProjects(list.projects);
    setUnreadable(list.unreadable);
    setListError(null);
  }, [service]);

  useEffect(() => {
    let cancelled = false;
    service
      .listProjects()
      .then((list) => {
        if (cancelled) {
          return;
        }
        setProjects(list.projects);
        setUnreadable(list.unreadable);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setListError(errorMessage(error));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [service]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (creating) {
      return;
    }
    setCreating(true);
    setFormError(null);
    try {
      await service.createProject(name);
      setName('');
      await refreshList();
    } catch (error) {
      setFormError(errorMessage(error));
    } finally {
      setCreating(false);
    }
  };

  const visibleError = formError ?? openError;
  const projectCountLabel = `${projects.length} ${projects.length === 1 ? 'proyecto' : 'proyectos'}`;

  return (
    <div className="app-shell">
      <TopBar context="Biblioteca" />
      <main className="library">
        <div className="library-inner">
          <p className="library-eyebrow">Proyectos locales</p>
          <h1 className="library-title">Tus proyectos</h1>
          <p className="library-subtitle">
            Cada proyecto es un tablero infinito que vive en tu equipo. Crea uno nuevo o abre uno
            existente para recorrer su espacio.
          </p>

          <form className="project-create" onSubmit={(event) => void handleSubmit(event)}>
            <label className="visually-hidden" htmlFor="project-name">
              Nombre del proyecto
            </label>
            <input
              id="project-name"
              className="project-input"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nombre del proyecto"
              autoComplete="off"
              disabled={creating}
            />
            <button
              className="button-primary"
              type="submit"
              disabled={creating || name.trim().length === 0}
            >
              {creating ? 'Creando…' : 'Crear proyecto'}
            </button>
          </form>

          {visibleError ? (
            <p className="form-error" role="alert">
              {visibleError}
            </p>
          ) : null}

          <div className="project-list-header">
            <span>Biblioteca</span>
            <span>{projectCountLabel}</span>
          </div>

          {loading ? (
            <p className="library-loading">Leyendo proyectos…</p>
          ) : listError ? (
            <p className="form-error" role="alert">
              {listError}
            </p>
          ) : projects.length === 0 ? (
            <div className="library-empty">
              Todavía no hay proyectos. Crea el primero para abrir un tablero vacío.
            </div>
          ) : (
            <div className="project-grid">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-card"
                  onClick={() => onOpen(project.id)}
                  disabled={opening}
                  aria-label={`Abrir el proyecto ${project.name}`}
                >
                  <span className="project-card-kicker">Proyecto</span>
                  <span className="project-card-title">{project.name}</span>
                  <span className="project-card-meta">
                    <span>Actualizado {formatDate(project.updatedAt)}</span>
                    <span>v{project.schemaVersion}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {unreadable.length > 0 ? (
            <section className="unreadable" aria-label="Proyectos no legibles">
              <h2>Proyectos no legibles</h2>
              <ul>
                {unreadable.map((entry) => (
                  <li key={entry.entryName}>
                    <span className="unreadable-name">{entry.entryName}</span>
                    <span>{entry.reason}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </main>
      <StatusBar
        status={opening ? 'Abriendo proyecto…' : 'Guardado local'}
        items={[projectCountLabel, 'Cairn 0.1.0']}
      />
    </div>
  );
}
