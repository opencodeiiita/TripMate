// Tiny local store for saved place IDs. Persists to localStorage on web;
// falls back to in-memory on platforms without it.
const STORAGE_KEY = "tripmate:saved-places";

const readInitial = (): Set<string> => {
  try {
    if (typeof globalThis.localStorage !== "undefined") {
      const raw = globalThis.localStorage.getItem(STORAGE_KEY);
      if (raw) return new Set(JSON.parse(raw) as string[]);
    }
  } catch {
    // corrupted storage — start fresh
  }
  return new Set<string>();
};

let saved = readInitial();
const listeners = new Set<() => void>();

const persist = () => {
  try {
    if (typeof globalThis.localStorage !== "undefined") {
      globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved]));
    }
  } catch {
    // storage unavailable — keep in-memory state
  }
};

export const savedPlacesStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): ReadonlySet<string> {
    return saved;
  },
  toggle(id: string) {
    const next = new Set(saved);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    saved = next;
    persist();
    listeners.forEach((l) => l());
  },
  has(id: string) {
    return saved.has(id);
  },
};
