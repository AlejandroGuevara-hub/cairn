export type SaveTask = () => Promise<void>;

export interface SaveCoordinatorOptions {
  delayMs?: number;
  onError?: (error: unknown, key: string) => void;
  onSaved?: (key: string) => void;
}

export class SaveCoordinator {
  private readonly pending = new Map<string, SaveTask>();
  private readonly delayMs: number;
  private readonly onError?: (error: unknown, key: string) => void;
  private readonly onSaved?: (key: string) => void;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private running: Promise<void> | null = null;

  constructor(options: SaveCoordinatorOptions = {}) {
    this.delayMs = options.delayMs ?? 500;
    this.onError = options.onError;
    this.onSaved = options.onSaved;
  }

  schedule(key: string, task: SaveTask): void {
    this.pending.set(key, task);
    this.restartTimer();
  }

  hasPending(): boolean {
    return this.pending.size > 0;
  }

  cancel(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  async flush(): Promise<void> {
    this.cancel();
    while (this.running) {
      await this.running;
    }
    if (this.pending.size === 0) {
      return;
    }
    this.running = this.drain().finally(() => {
      this.running = null;
    });
    await this.running;
  }

  private restartTimer(): void {
    this.cancel();
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.flush();
    }, this.delayMs);
  }

  private async drain(): Promise<void> {
    while (this.pending.size > 0) {
      const batch = Array.from(this.pending.entries());
      this.pending.clear();
      let failed = false;

      for (const [key, task] of batch) {
        try {
          await task();
          this.onSaved?.(key);
        } catch (error) {
          failed = true;
          if (!this.pending.has(key)) {
            this.pending.set(key, task);
          }
          this.onError?.(error, key);
        }
      }

      if (failed) {
        break;
      }
    }
  }
}
