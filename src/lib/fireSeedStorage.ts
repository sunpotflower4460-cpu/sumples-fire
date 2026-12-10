import { hasUnreadableValue, normalizeSeed } from './fireSeedModel';
import type { FireSeed } from '../types/fireSeed';
import type { StorageDriver } from './storageDriver';

export const STORAGE_KEY = 'sumples-fire-seeds-v2';
export const LEGACY_STORAGE_KEY = 'sumples-fire-seeds-v1';
/** Untouched copy of stored data that could not be read completely. */
export const BACKUP_STORAGE_KEY = 'sumples-fire-seeds-v2-backup';

/** @deprecated Use `StorageDriver` from `./storageDriver` directly. */
export type SeedStorage = StorageDriver;

type ParsedSeeds = { seeds: FireSeed[]; complete: boolean };

const isRecord = (value: unknown): value is Partial<FireSeed> => (
  typeof value === 'object' && value !== null && !Array.isArray(value)
);

/** Fire, Undo and delete act by id, so two records must never share one. */
const withUniqueIds = (seeds: FireSeed[]): FireSeed[] => {
  const used = new Set<string>();
  return seeds.map((seed) => {
    let { id } = seed;
    for (let copy = 2; used.has(id); copy += 1) id = `${seed.id}-${copy}`;
    used.add(id);
    return id === seed.id ? seed : { ...seed, id };
  });
};

/** Reads every record that can be read. One bad record never hides the others. */
const parseSeeds = (raw: string | null): ParsedSeeds | null => {
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { seeds: [], complete: false };
  }
  if (!Array.isArray(parsed)) return { seeds: [], complete: false };

  const records = parsed.filter(isRecord);
  return {
    seeds: withUniqueIds(records.map((seed, index) => normalizeSeed(seed, index))),
    complete: records.length === parsed.length && !records.some(hasUnreadableValue),
  };
};

/** The next save replaces the stored value, so keep the original first. */
const keepBackup = (storage: StorageDriver, raw: string) => {
  try {
    storage.setItem(BACKUP_STORAGE_KEY, raw);
  } catch {
    // A full storage must not also hide the records that can still be read.
  }
};

export const loadStoredSeeds = (storage: StorageDriver | undefined): FireSeed[] => {
  if (!storage) return [];

  try {
    const raw = storage.getItem(STORAGE_KEY);
    const current = parseSeeds(raw);
    if (raw && current && !current.complete) {
      keepBackup(storage, raw);
    }
    return (current ?? parseSeeds(storage.getItem(LEGACY_STORAGE_KEY)))?.seeds ?? [];
  } catch {
    return [];
  }
};

export const saveStoredSeeds = (storage: StorageDriver | undefined, seeds: FireSeed[]) => {
  if (!storage) return false;

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(seeds));
    return true;
  } catch {
    return false;
  }
};
