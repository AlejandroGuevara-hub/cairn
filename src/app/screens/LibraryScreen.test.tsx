import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { ProjectServiceContract } from '../../application/ports';
import type { ProjectManifest } from '../../domain/project';
import { LibraryScreen } from './LibraryScreen';

const ID_A = '01ARZ3NDEKTSV4RRFFQ69G5FAV';
const ID_B = '01ARZ3NDEKTSV4RRFFQ69G5FAW';

function createManifest(id: string, name: string): ProjectManifest {
  return {
    id,
    name,
    schemaVersion: 1,
    createdAt: '2027-01-02T00:00:00.000Z',
    updatedAt: '2027-01-02T00:00:00.000Z',
  };
}

function createService(overrides: Partial<ProjectServiceContract> = {}): ProjectServiceContract {
  return {
    listProjects: vi.fn().mockResolvedValue({ projects: [], unreadable: [] }),
    createProject: vi.fn().mockResolvedValue(createManifest(ID_B, 'Nuevo')),
    openProject: vi.fn(),
    ...overrides,
  };
}

describe('LibraryScreen', () => {
  it('lista proyectos y permite abrirlos', async () => {
    const service = createService({
      listProjects: vi.fn().mockResolvedValue({
        projects: [createManifest(ID_A, 'Proyecto Norte')],
        unreadable: [],
      }),
    });
    const onOpen = vi.fn();

    render(<LibraryScreen service={service} onOpen={onOpen} opening={false} openError={null} />);

    const card = await screen.findByRole('button', { name: 'Abrir el proyecto Proyecto Norte' });
    expect(
      screen.getByText('1 proyecto', { selector: '.project-list-header span:last-child' }),
    ).toBeInTheDocument();
    await userEvent.click(card);
    expect(onOpen).toHaveBeenCalledWith(ID_A);
  });

  it('crea un proyecto y refresca la biblioteca', async () => {
    const service = createService();
    vi.mocked(service.listProjects)
      .mockResolvedValueOnce({ projects: [], unreadable: [] })
      .mockResolvedValueOnce({
        projects: [createManifest(ID_B, 'Nuevo')],
        unreadable: [],
      });

    render(<LibraryScreen service={service} onOpen={vi.fn()} opening={false} openError={null} />);

    await screen.findByText(
      'Todavía no hay proyectos. Crea el primero para abrir un tablero vacío.',
    );
    await userEvent.type(screen.getByLabelText('Nombre del proyecto'), 'Nuevo');
    await userEvent.click(screen.getByRole('button', { name: 'Crear proyecto' }));

    await waitFor(() => {
      expect(service.createProject).toHaveBeenCalledWith('Nuevo');
    });
    expect(
      await screen.findByRole('button', { name: 'Abrir el proyecto Nuevo' }),
    ).toBeInTheDocument();
  });

  it('muestra el error de creación', async () => {
    const service = createService({
      createProject: vi
        .fn()
        .mockRejectedValue(new Error('No se pudo escribir el manifest del proyecto.')),
    });

    render(<LibraryScreen service={service} onOpen={vi.fn()} opening={false} openError={null} />);

    await screen.findByText(
      'Todavía no hay proyectos. Crea el primero para abrir un tablero vacío.',
    );
    await userEvent.type(screen.getByLabelText('Nombre del proyecto'), 'Proyecto');
    await userEvent.click(screen.getByRole('button', { name: 'Crear proyecto' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo escribir el manifest del proyecto.',
    );
  });
});
