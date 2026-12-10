import { describe, expect, it } from 'vitest';
import { BACKUP_STORAGE_KEY, loadStoredSeeds, saveStoredSeeds, STORAGE_KEY, type SeedStorage } from './fireSeedStorage';
import { createSampleSeeds } from './fireSeedModel';

class MemoryStorage implements SeedStorage {
  private store = new Map<string, string>();

  getItem(key: string) {
    return this.store.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.store.set(key, value);
  }
}

describe('fireSeedStorage', () => {
  it('saves tasks and loads them again after a new app session', () => {
    const storage = new MemoryStorage();
    const seeds = createSampleSeeds('2026-04-28T00:00:00.000Z');

    expect(saveStoredSeeds(storage, seeds)).toBe(true);

    const reloaded = loadStoredSeeds(storage);
    expect(reloaded).toHaveLength(3);
    expect(reloaded[0].title).toBe('先延ばししていた返信をする');
    expect(reloaded[1].nextAction).toBe('いらない紙を3枚捨てる');
    expect(reloaded[2].burned).toBe(true);
    expect(reloaded[2].ashPoints).toBe(20);
  });

  it('returns an empty array when there is no saved task data', () => {
    const storage = new MemoryStorage();

    expect(loadStoredSeeds(storage)).toEqual([]);
  });

  it('recovers safely from broken saved data', () => {
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEY, 'not-json');

    expect(loadStoredSeeds(storage)).toEqual([]);
    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBe('not-json');
  });

  it('keeps the readable records when some records are damaged, and backs up the original', () => {
    const storage = new MemoryStorage();
    const raw = JSON.stringify([
      { id: 'ok', title: '残る' },
      null,
      { id: 'bad', title: 42, createdAt: 'x', burned: true, burnedAt: 'x', isBurning: true, difficulty: 'huge', ashPoints: 'a' },
    ]);
    storage.setItem(STORAGE_KEY, raw);

    const [first, second] = loadStoredSeeds(storage);
    expect(first.title).toBe('残る');
    expect(second).toMatchObject({ title: '名前のないタスク', difficulty: 'normal', ashPoints: 5, isBurning: false });
    expect(second.burnedAt).toBeUndefined();
    expect(Number.isFinite(Date.parse(second.createdAt))).toBe(true);
    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBe(raw);
  });

  it('backs up a record that had to be repaired, and still loads when the backup fails', () => {
    const raw = JSON.stringify([{ id: 'a', title: '残る', createdAt: 'いつか' }]);
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEY, raw);
    loadStoredSeeds(storage);
    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBe(raw);

    const full: SeedStorage = {
      getItem: (key) => (key === STORAGE_KEY ? raw : null),
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };
    expect(loadStoredSeeds(full).map((seed) => seed.title)).toEqual(['残る']);
  });

  it('gives records that share an id separate identities', () => {
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEY, JSON.stringify([{ id: 'd' }, { id: 'd' }, { id: 'd-2' }]));

    expect(new Set(loadStoredSeeds(storage).map((seed) => seed.id)).size).toBe(3);
  });

  it('does not write a backup for healthy data', () => {
    const storage = new MemoryStorage();
    saveStoredSeeds(storage, createSampleSeeds());
    loadStoredSeeds(storage);

    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBeNull();
  });
});
