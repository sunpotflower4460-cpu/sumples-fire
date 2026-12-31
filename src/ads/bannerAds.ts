import { checkConsent, getBannerUnit } from './adConfig';
import type { BannerUnit, ConsentPlugin } from './adConfig';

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

export type BannerPlugin = ConsentPlugin & {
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
export type PluginBox = { plugin: BannerPlugin; unit: BannerUnit };

export const createBannerAds = (loadPlugin: () => Promise<PluginBox | null>, host: BannerHost) => {
  let wanted = false;
  let allowed = true;
  let phase: Phase = 'none';
  let height = 0;
  let box: PluginBox | null = null;
  let chain: Promise<void> = Promise.resolve();
  let retryPending = false;
  let initialized = false;
  let mayRequest = false;
  let changingPrivacy = false;
  let optionsRequired = false;
  const privacyListeners = new Set<() => void>();

  const setPrivacyOptions = (required: boolean) => {
    if (optionsRequired === required) return;
    optionsRequired = required;
    privacyListeners.forEach((listener) => listener());
  };

  const canShow = () => wanted && allowed && !changingPrivacy;
  const publish = () => host.setInset(phase === 'shown' && canShow() ? height : 0);

  const ensurePlugin = async (): Promise<PluginBox | null> => {
    box ??= await loadPlugin();
    if (!box || !canShow()) return null;
    const loaded = box.plugin;
    if (!box.unit.isTesting && !mayRequest) {
      mayRequest = await checkConsent(loaded, canShow, setPrivacyOptions);
      if (!mayRequest || !canShow()) return null;
    }
    if (initialized) return box;
    await loaded.initialize({ maxAdContentRating: 'General' });
    const resize = await loaded.addListener('bannerAdSizeChanged', (info) => {
      if (phase !== 'shown') return;
      height = Math.max(0, Math.round(info.height ?? 0));
      publish();
    });
    await loaded.addListener('bannerAdFailedToLoad', () => {
      if (phase === 'none') return;
      height = 0;
      phase = 'none';
      publish();
      if (canShow()) scheduleRetry();
    }).catch(async (error: unknown) => {
      await resize.remove();
      throw error;
    });
    initialized = true;
    return box;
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
    if (canShow()) {
      const loaded = await ensurePlugin();
      if (!loaded || !canShow()) return;
      const ads = loaded.plugin;
      if (phase === 'none') {
        // Native callbacks can arrive before the bridge resolves showBanner.
        phase = 'shown';
        await ads.showBanner({
          ...loaded.unit,
          adSize: 'ADAPTIVE_BANNER',
          position: 'BOTTOM_CENTER',
          margin: 0,
          npa: true,
        });
      } else if (phase === 'hidden') {
        phase = 'shown';
        await ads.resumeBanner();
      }
    } else if (box && phase !== 'none') {
      if (!allowed || changingPrivacy || (phase === 'shown' && height === 0)) {
        // hideBanner only hides an attached view. removeBanner also cancels
        // the delegate of a pending load, before it can cover the sheet.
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
    const run = () => step().catch(async (error: unknown) => {
      // Ads are optional: a failure never affects the app.
      console.warn('Banner ad unavailable', error);
      phase = 'none';
      height = 0;
      publish();
      if (initialized) await box?.plugin.removeBanner().catch(() => {});
      if (canShow()) scheduleRetry();
    });
    chain = chain.then(run, run);
    return chain;
  };

  return {
    hasPrivacyOptions: () => optionsRequired,
    subscribePrivacy(listener: () => void) {
      privacyListeners.add(listener);
      return () => { privacyListeners.delete(listener); };
    },
    async showPrivacyOptions() {
      if (!optionsRequired || changingPrivacy || !box) return false;
      changingPrivacy = true;
      await enqueue();
      try {
        await box.plugin.showPrivacyOptionsForm();
        return true;
      } catch {
        return false;
      } finally {
        mayRequest = false;
        changingPrivacy = false;
        void enqueue();
      }
    },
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
  async () => {
    const unit = await getBannerUnit();
    if (!unit) return null;
    const { AdMob } = await import('@capacitor-community/admob');
    return { plugin: AdMob as unknown as BannerPlugin, unit };
  },
  documentHost,
);
