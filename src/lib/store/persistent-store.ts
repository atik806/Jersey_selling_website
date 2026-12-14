/*
 * A tiny localStorage-backed store for useSyncExternalStore.
 * The server snapshot is always the initial value, so the first client render
 * matches the server HTML and stored data appears right after hydration.
 */

type Listener = () => void;

export type PersistentStore<T> = {
  get: () => T;
  getServer: () => T;
  set: (next: T | ((current: T) => T)) => void;
  subscribe: (listener: Listener) => () => void;
};

export function createPersistentStore<T>(key: string, initial: T): PersistentStore<T> {
  let cache: T | undefined;
  let cacheRaw: string | null | undefined;
  const listeners = new Set<Listener>();

  function read(): T {
    if (typeof window === "undefined") return initial;
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return cache ?? initial;
    }
    if (raw === cacheRaw && cache !== undefined) return cache;
    cacheRaw = raw;
    try {
      cache = raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      cache = initial;
    }
    return cache;
  }

  function set(next: T | ((current: T) => T)) {
    const value = typeof next === "function" ? (next as (current: T) => T)(read()) : next;
    const raw = JSON.stringify(value);
    cache = value;
    cacheRaw = raw;
    try {
      window.localStorage.setItem(key, raw);
    } catch {
      // Storage full or blocked (private mode): keep the in-memory value.
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: Listener) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key === key) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return { get: read, getServer: () => initial, set, subscribe };
}
