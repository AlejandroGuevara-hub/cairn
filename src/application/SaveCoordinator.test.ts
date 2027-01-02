import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SaveCoordinator } from './SaveCoordinator';

describe('SaveCoordinator', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('agrupa y espera el debounce antes de guardar', async () => {
    const save = vi.fn().mockResolvedValue(undefined);
    const coordinator = new SaveCoordinator({ delayMs: 500 });
    coordinator.schedule('camera', save);

    await vi.advanceTimersByTimeAsync(499);
    expect(save).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(save).toHaveBeenCalledTimes(1);
  });

  it('reemplaza la tarea pendiente con la misma clave', async () => {
    const first = vi.fn().mockResolvedValue(undefined);
    const second = vi.fn().mockResolvedValue(undefined);
    const coordinator = new SaveCoordinator({ delayMs: 500 });

    coordinator.schedule('camera', first);
    coordinator.schedule('camera', second);
    await coordinator.flush();

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('vacía la cola al forzar y conserva el orden', async () => {
    const calls: string[] = [];
    const coordinator = new SaveCoordinator({ delayMs: 500 });
    coordinator.schedule('a', async () => {
      await Promise.resolve();
      calls.push('a');
    });
    coordinator.schedule('b', async () => {
      calls.push('b');
    });

    await coordinator.flush();
    expect(calls).toEqual(['a', 'b']);
    expect(coordinator.hasPending()).toBe(false);
  });

  it('notifica errores y reintenta lo fallido en el siguiente volcado', async () => {
    const onError = vi.fn();
    const save = vi
      .fn()
      .mockRejectedValueOnce(new Error('disco lleno'))
      .mockResolvedValueOnce(undefined);
    const coordinator = new SaveCoordinator({ delayMs: 500, onError });

    coordinator.schedule('camera', save);
    await coordinator.flush();
    expect(onError).toHaveBeenCalledTimes(1);
    expect(coordinator.hasPending()).toBe(true);

    await coordinator.flush();
    expect(save).toHaveBeenCalledTimes(2);
    expect(coordinator.hasPending()).toBe(false);
  });
});
