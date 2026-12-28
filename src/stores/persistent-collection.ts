export class PersistentCollection<T> {
  private readonly listeners = new Set<() => void>();
  private raw: string | null = null;
  private items: readonly T[];

  constructor(
    private readonly key: string,
    private readonly isItem: (value: unknown) => value is T,
    private readonly initialItems: readonly T[] = []
  ) {
    this.items = initialItems;
  }

  subscribe = (listener: () => void): (() => void) => {
    if (this.listeners.size === 0) {
      window.addEventListener("storage", this.handleStorage);
    }
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size === 0) {
        window.removeEventListener("storage", this.handleStorage);
      }
    };
  };

  getSnapshot = (): readonly T[] => {
    const raw = this.read();
    if (raw !== this.raw) {
      this.raw = raw;
      this.items = this.parse(raw);
    }
    return this.items;
  };

  getServerSnapshot = (): readonly T[] => this.initialItems;

  clear = (): void => this.update(() => []);

  protected update(updater: (items: readonly T[]) => readonly T[]): void {
    this.items = updater(this.getSnapshot());
    this.write(JSON.stringify(this.items));
    this.notify();
  }

  private handleStorage = (event: StorageEvent): void => {
    if (event.key === this.key || event.key === null) this.notify();
  };

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  private read(): string | null {
    try {
      return window.localStorage.getItem(this.key);
    } catch {
      return this.raw;
    }
  }

  private write(raw: string): void {
    try {
      window.localStorage.setItem(this.key, raw);
      this.raw = raw;
    } catch {
      this.raw = this.read();
    }
  }

  private parse(raw: string | null): readonly T[] {
    if (!raw) return this.initialItems;
    try {
      const value: unknown = JSON.parse(raw);
      return Array.isArray(value)
        ? value.filter(this.isItem)
        : this.initialItems;
    } catch {
      return this.initialItems;
    }
  }
}
