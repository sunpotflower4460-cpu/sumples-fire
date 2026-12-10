import type { StorageDriver } from './storageDriver';

/**
 * Minimal async key-value surface of `@capacitor/preferences`. Injected so the
 * driver can be unit-tested without the native bridge.
 */
export type NativeKeyValueStore = {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
};

export type NativeWriteFailureListener = (key: string) => void;

/**
 * StorageDriver backed by native iOS storage (UserDefaults via Capacitor
 * Preferences).
 *
 * Why: WKWebView localStorage "must be considered transient" — iOS may reclaim
 * WebView storage when the device runs low on space. Tasks are the user's own
 * data, so on native platforms the durable copy lives in UserDefaults instead.
 *
 * Model:
 * - Native storage is the source of truth. All keys are preloaded into an
 *   in-memory cache before the app renders, so reads stay synchronous.
 * - First launch after this driver shipped: a key that exists only in
 *   localStorage is copied to native storage (migration). localStorage is
 *   never deleted, so a failed migration leaves the original data intact.
 *   The driver still serves that value, so later writes keep one history and
 *   the next launch migrates whatever the mirror holds.
 * - Writes update the cache, are queued to native storage in order, and are
 *   mirrored best-effort to localStorage as a secondary copy.
 */
export class NativePreferencesDriver implements StorageDriver {
  private readonly cache = new Map<string, string>();
  private writeQueue: Promise<void> = Promise.resolve();
  private readonly failureListeners = new Set<NativeWriteFailureListener>();

  private constructor(
    private readonly native: NativeKeyValueStore,
    private readonly mirror: StorageDriver | undefined,
  ) {}

  static async create(
    native: NativeKeyValueStore,
    mirror: StorageDriver | undefined,
    keys: readonly string[],
  ): Promise<NativePreferencesDriver> {
    const driver = new NativePreferencesDriver(native, mirror);

    for (const key of keys) {
      const nativeValue = await readNative(native, key);
      if (nativeValue !== null) {
        driver.cache.set(key, nativeValue);
        continue;
      }

      const legacyValue = readMirror(mirror, key);
      if (legacyValue === null) continue;

      // Migrate before rendering, leaving the localStorage original as-is.
      // One failed copy must not send the whole session to another storage:
      // the keys already migrated would then be edited in two places.
      await native.set(key, legacyValue).catch(() => undefined);
      driver.cache.set(key, legacyValue);
    }

    return driver;
  }

  getItem(key: string): string | null {
    return this.cache.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.cache.set(key, value);

    try {
      this.mirror?.setItem(key, value);
    } catch {
      // The mirror is a secondary copy; native storage is authoritative.
    }

    this.writeQueue = this.writeQueue
      .then(() => this.native.set(key, value))
      .catch(() => {
        this.failureListeners.forEach((listener) => listener(key));
      });
  }

  /** Resolves once every queued native write has settled. */
  flush(): Promise<void> {
    return this.writeQueue;
  }

  /**
   * Write one key and report whether native storage actually accepted it.
   *
   * `setItem` only guarantees the in-memory copy; its failure surfaces later
   * through `onWriteFailure`. Settings the user explicitly saves need an
   * honest answer instead, so this resolves `true` only after the native write
   * itself succeeded, and `false` (after rolling the cache and mirror back to
   * the previous value) when it did not. The caller owns the failure message,
   * so global write-failure listeners are not notified.
   */
  async writeConfirmed(key: string, value: string): Promise<boolean> {
    const previous = this.cache.get(key);
    this.cache.set(key, value);

    try {
      this.mirror?.setItem(key, value);
    } catch {
      // The mirror is a secondary copy; native storage is authoritative.
    }

    const settled = this.writeQueue
      .then(() => this.native.set(key, value))
      .then(() => true, () => false);
    // Later writes queue behind this one whether it succeeded or not.
    this.writeQueue = settled.then(() => undefined);

    const ok = await settled;
    if (!ok && this.cache.get(key) === value) {
      if (previous === undefined) {
        this.cache.delete(key);
      } else {
        this.cache.set(key, previous);
      }
      this.rollbackMirror(key, previous);
    }
    return ok;
  }

  private rollbackMirror(key: string, previous: string | undefined) {
    try {
      if (previous === undefined) {
        this.mirror?.removeItem?.(key);
      } else {
        this.mirror?.setItem(key, previous);
      }
    } catch {
      // best effort
    }
  }

  onWriteFailure(listener: NativeWriteFailureListener): () => void {
    this.failureListeners.add(listener);
    return () => {
      this.failureListeners.delete(listener);
    };
  }
}

const READ_ATTEMPTS = 3;

/** A transient bridge error should not demote the session to WebView storage. */
const readNative = async (native: NativeKeyValueStore, key: string): Promise<string | null> => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await native.get(key);
    } catch (error) {
      if (attempt >= READ_ATTEMPTS) throw error;
    }
  }
};

const readMirror = (mirror: StorageDriver | undefined, key: string): string | null => {
  if (!mirror) return null;
  try {
    return mirror.getItem(key);
  } catch {
    return null;
  }
};
