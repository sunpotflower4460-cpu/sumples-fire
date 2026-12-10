import { useEffect, useMemo, useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';
import { sortAshRecordsOldestFirst } from '../lib/ashHistory';
import type { FireSeed } from '../types/fireSeed';
import { difficultyLabels } from '../types/fireSeed';
import { jp } from '../lib/japanesePhraseWrap';

type AshLegacyProps = {
  seeds: FireSeed[];
  onDelete: (id: string) => void;
  /** Open and focus one record (used by the monthly calendar). `nonce` re-triggers the same id. */
  focusRecord?: { id: string; nonce: number } | null;
  onFocusHandled?: () => void;
};

const dateFormatter = new Intl.DateTimeFormat('ja-JP', {
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

const MAX_MOSAIC_TILES = 80;
const RECORD_PAGE_SIZE = 12;

function DeleteGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 7h14" />
      <path d="M9 7V4.8h6V7" />
      <path d="M7.5 7l.7 12h7.6l.7-12" />
      <path d="M10 10.5v5" />
      <path d="M14 10.5v5" />
    </svg>
  );
}

export function AshLegacy({ seeds, onDelete, focusRecord = null, onFocusHandled }: AshLegacyProps) {
  const [visibleRecordCount, setVisibleRecordCount] = useState(RECORD_PAGE_SIZE);
  const settledTotalAsh = seeds.reduce((sum, seed) => sum + seed.ashPoints, 0);
  // The headline number rolls up to the new score; it settles within 720ms and
  // is not a live region, so assistive tech still reads the final total.
  const totalAsh = useCountUp(settledTotalAsh);
  const chronologicalSeeds = useMemo(() => sortAshRecordsOldestFirst(seeds), [seeds]);
  const newestFirstSeeds = useMemo(() => [...chronologicalSeeds].reverse(), [chronologicalSeeds]);
  const mosaicTiles = chronologicalSeeds.slice(-MAX_MOSAIC_TILES);
  const newestId = chronologicalSeeds[chronologicalSeeds.length - 1]?.id;
  const visibleRecords = newestFirstSeeds.slice(0, visibleRecordCount);
  const remainingRecordCount = Math.max(0, newestFirstSeeds.length - visibleRecords.length);
  const hasExpandedRecords = visibleRecordCount > RECORD_PAGE_SIZE;

  // A record opened from the monthly calendar: reveal enough of the free history
  // to include it, then move focus there. No record is ever hidden behind Plus.
  useEffect(() => {
    if (!focusRecord) return undefined;
    const index = newestFirstSeeds.findIndex((seed) => seed.id === focusRecord.id);
    if (index < 0) return undefined;

    setVisibleRecordCount((current) => Math.max(current, Math.ceil((index + 1) / RECORD_PAGE_SIZE) * RECORD_PAGE_SIZE));
    const timer = window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(`[data-ash-record-id="${CSS.escape(focusRecord.id)}"]`);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'center', behavior: 'auto' });
      // A request is answered once; reopening this tab must not jump again.
      onFocusHandled?.();
    }, 60);
    return () => window.clearTimeout(timer);
    // newestFirstSeeds only matters for locating the record at request time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusRecord?.nonce]);

  const handleRecordPage = () => {
    if (remainingRecordCount > 0) {
      const firstRevealedIndex = visibleRecords.length;
      setVisibleRecordCount((current) => Math.min(current + RECORD_PAGE_SIZE, newestFirstSeeds.length));
      window.setTimeout(() => {
        const firstRevealedRecord = document.querySelector<HTMLElement>(
          `[data-ash-record-index="${firstRevealedIndex}"]`,
        );
        firstRevealedRecord?.focus({ preventScroll: true });
        firstRevealedRecord?.scrollIntoView({ block: 'nearest', behavior: 'auto' });
      }, 0);
      return;
    }
    setVisibleRecordCount(RECORD_PAGE_SIZE);
  };

  if (seeds.length === 0) {
    return (
      <div className="ash-legacy-panel ash-legacy-empty">
        <section className="ash-empty-state" aria-labelledby="ash-empty-title">
          <div className="ash-empty-mark" aria-hidden="true">
            <span />
          </div>
          <p className="eyebrow">NO ASH YET</p>
          <h3 id="ash-empty-title">最初の炭は、<br />まだありません。</h3>
          <p>{jp('タスクをひとつ終えてFireすると、ここに燃やした記録が残ります。')}</p>
          <small>{jp('記録は新しい順に残り、積み上がった炭もここで確認できます。')}</small>
        </section>
      </div>
    );
  }

  return (
    <div className="ash-legacy-panel">
      <div className="ash-legacy-header">
        <p className="ash-legacy-total-label">積み上がった炭</p>
        <div className="ash-legacy-total-points">
          <span aria-hidden="true">{totalAsh}</span>
          <span className="sr-only">合計{totalAsh}炭</span>
        </div>
        <p className="ash-legacy-count">{jp(`${seeds.length}個のタスクを燃やしてきました`)}</p>
      </div>

      <div className="ash-charcoal-mosaic" aria-hidden="true">
        <p className="ash-mosaic-label">炭の紋様</p>
        <div className="ash-mosaic-grid">
          {mosaicTiles.map((seed) => (
            <div
              key={seed.id}
              className={`ash-coal-tile coal-${seed.difficulty}${seed.id === newestId ? ' is-newest' : ''}`}
            />
          ))}
        </div>
      </div>

      <section className="ash-records-section" aria-labelledby="ash-records-heading">
        <div className="ash-records-heading">
          <div>
            <p className="eyebrow">BURN HISTORY</p>
            <h3 id="ash-records-heading">燃やした記録</h3>
          </div>
          <span aria-hidden="true">{visibleRecords.length} / {newestFirstSeeds.length}件</span>
          <span className="sr-only">表示中{visibleRecords.length}件、全{newestFirstSeeds.length}件</span>
        </div>

        <div id="ash-records-list" className="ash-records-list" role="list" aria-label="燃やしたタスクの一覧">
          {visibleRecords.map((seed, index) => {
            const burnedDate = seed.burnedAt
              ? dateFormatter.format(new Date(seed.burnedAt))
              : null;
            return (
              <div
                key={seed.id}
                className={`ash-record-card is-${seed.difficulty}`}
                role="listitem"
                tabIndex={-1}
                data-ash-record-index={index}
                data-ash-record-id={seed.id}
              >
                <div className="ash-record-main">
                  <p className="ash-record-title">{jp(seed.title)}</p>
                  <div className="ash-record-meta">
                    <span className="ash-record-points">+{seed.ashPoints}炭</span>
                    <span className="ash-record-difficulty">{difficultyLabels[seed.difficulty]}</span>
                    {seed.burnedAt && burnedDate ? (
                      <time className="ash-record-date" dateTime={seed.burnedAt}>{burnedDate}</time>
                    ) : null}
                  </div>
                </div>
                <button
                  type="button"
                  className="ash-record-delete"
                  onClick={() => onDelete(seed.id)}
                  aria-label={`「${seed.title}」を削除`}
                >
                  <DeleteGlyph />
                </button>
              </div>
            );
          })}
        </div>

        {newestFirstSeeds.length > RECORD_PAGE_SIZE ? (
          <button
            type="button"
            className="ash-records-toggle"
            aria-expanded={hasExpandedRecords}
            aria-controls="ash-records-list"
            onClick={handleRecordPage}
          >
            {remainingRecordCount > 0
              ? `次の${Math.min(RECORD_PAGE_SIZE, remainingRecordCount)}件を見る（残り${remainingRecordCount}件）`
              : `最新${RECORD_PAGE_SIZE}件に戻す`}
          </button>
        ) : null}
      </section>
    </div>
  );
}
