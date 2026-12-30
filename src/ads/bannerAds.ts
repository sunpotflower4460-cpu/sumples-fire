import { bannerUnit } from './adConfig';

/**
 * The bottom banner of the free version.
 *
 * - Shown only in the iOS app, only to people without Fire Task Plus, and never
 *   while the Fire ritual, the task sheet, a confirmation or a Plus screen is
 *   open (the app decides that and calls `sync`).
 * - Non-personalized ads only. The app never asks for tracking permission.
 * - The banner is a native view over the WebView. Its height is published as
 *   `--ad-banner-height`, so the tab bar and buttons move up instead of being
 *   covered (see adBanner.css).
 */

type Listener = { remove: () => Promise<void> };

export type BannerPlugin = {
  initialize(options: { maxAdContentRating?: string }): Promise<void>;
  showBanner(options: {
    adId: string;
    adSize: string;
    position: string;
    margin: number;
    isTesting: boolean;
    npa: boolean;
  }): Promise<void>;
  hideBanner(): Promise<void>;
  resumeBanner(): Promise<void>;
  removeBanner(): Promise<void>;
  addListener(event: string, listener: (info: { height?: number }) => void): Promise<Listener>;
};

export type BannerHost = {
  setInset(height: number): void;
  setTimer(run: () => void, ms: number): unknown;
};

type Phase = 'none' | 'shown' | 'hidden';

/** Retry a banner that failed to load, while it is still wanted. */
export const BANNER_RETRY_MS = 60_000;

/**
 * A Capacitor plugin is a Proxy that answers every property, `then` included,
 * so it must never be the value a promise resolves to: awaiting it would wait
 * forever. It always travels inside this box.
 */
export type PluginBox = { plugin: BannerPlugin };

export const createBannerAds = (loadPlugin: () => Promise<PluginBox>, host: BannerHost) => {
  let wanted = false;
  let allowed = true;
  let phase: Phase = 'none';
  let height = 0;
  let box: PluginBox | null = null;
  let chain: Promise<void> = Promise.resolve();
  let retryPending = false;

  const publish = () => host.setInset(phase === 'shown' && wanted ? height : 0);

  const ensurePlugin = async (): Promise<PluginBox> => {
    if (box) return box;
    const loadedBox = await loadPlugin();
    const loaded = loadedBox.plugin;
    await loaded.initialize({ maxAdContentRating: 'General' });
    await loaded.addListener('bannerAdSizeChanged', (info) => {
      height = Math.max(0, Math.round(info.height ?? 0));
      publish();
    });
    await loaded.addListener('bannerAdFailedToLoad', () => {
      height = 0;
      phase = 'none';
      publish();
      scheduleRetry();
    });
    box = loadedBox;
    return loadedBox;
  };

  const scheduleRetry = () => {
    if (retryPending) return;
    retryPending = true;
    host.setTimer(() => {
      retryPending = false;
      enqueue();
    }, BANNER_RETRY_MS);
  };

  const step = async () => {
    const want = wanted && allowed;
    if (want) {
      const ads = (await ensurePlugin()).plugin;
      if (phase === 'none') {
        await ads.showBanner({
          ...bannerUnit(),
          adSize: 'ADAPTIVE_BANNER',
          position: 'BOTTOM_CENTER',
          margin: 0,
          npa: true,
        });
        phase = 'shown';
      } else if (phase === 'hidden') {
        await ads.resumeBanner();
        phase = 'shown';
      }
    } else if (box && phase !== 'none') {
      if (!allowed) {
        // Plus was verified: free the banner completely.
        await box.plugin.removeBanner();
        phase = 'none';
        height = 0;
      } else if (phase === 'shown') {
        await box.plugin.hideBanner();
        phase = 'hidden';
      }
    }
    publish();
  };

  const enqueue = () => {
    const run = () => step().catch((error: unknown) => {
      // Ads are optional: a failure never affects the app.
      console.warn('Banner ad unavailable', error);
      phase = 'none';
      height = 0;
      publish();
      if (wanted && allowed) scheduleRetry();
    });
    chain = chain.then(run, run);
    return chain;
  };

  return {
    /** Show the banner when `want` is true, hide it otherwise. */
    sync(want: boolean, adsAllowed = true) {
      wanted = want;
      allowed = adsAllowed;
      publish();
      return enqueue();
    },
  };
};

const documentHost: BannerHost = {
  setInset(height) {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.style.setProperty('--ad-banner-height', `${height}px`);
    root.toggleAttribute('data-ad-banner', height > 0);
  },
  setTimer: (run, ms) => window.setTimeout(run, ms),
};

export const bannerAds = createBannerAds(
  async () => ({ plugin: (await import('@capacitor-community/admob')).AdMob as unknown as BannerPlugin }),
  documentHost,
);
