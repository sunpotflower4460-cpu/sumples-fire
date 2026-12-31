import { describe, expect, it, vi } from 'vitest';
import { createBannerAds } from './bannerAds';
import type { BannerPlugin } from './bannerAds';

const testUnit = { adId: 'test-only', isTesting: true };
const consent = { status: 'NOT_REQUIRED', canRequestAds: true, isConsentFormAvailable: false, privacyOptionsRequirementStatus: 'NOT_REQUIRED' };
const setup = (unit = testUnit) => {
  const listeners = new Map<string, (info: { height?: number }) => void>();
  const plugin = {
    requestConsentInfo: vi.fn(async () => consent),
    showConsentForm: vi.fn(async () => consent),
    showPrivacyOptionsForm: vi.fn(async () => {}),
    initialize: vi.fn(async () => {}),
    showBanner: vi.fn(async () => {}),
    hideBanner: vi.fn(async () => {}),
    resumeBanner: vi.fn(async () => {}),
    removeBanner: vi.fn(async () => {}),
    addListener: vi.fn(async (event: string, listener: (info: { height?: number }) => void) => {
      listeners.set(event, listener);
      return { remove: async () => {} };
    }),
  } satisfies BannerPlugin;
  const insets: number[] = [];
  const timers: (() => void)[] = [];
  const ads = createBannerAds(async () => ({ plugin, unit }), {
    setInset: (height) => insets.push(height),
    setTimer: (run) => timers.push(run),
  });
  const resize = (height: number) => listeners.get('bannerAdSizeChanged')?.({ height });
  const fail = () => listeners.get('bannerAdFailedToLoad')?.({});
  return { ads, plugin, insets, timers, resize, fail };
};

describe('bottom banner', () => {
  it('never awaits the plugin itself (a Capacitor proxy answers `then`)', async () => {
    const { plugin } = setup();
    const thenable = new Proxy(plugin, {
      get: (target, key) => (key === 'then' ? () => new Promise(() => {}) : target[key as keyof typeof target]),
    });
    const ads = createBannerAds(async () => ({ plugin: thenable, unit: testUnit }), { setInset: () => {}, setTimer: () => {} });
    await ads.sync(true);
    expect(plugin.showBanner).toHaveBeenCalledOnce();
  });

  it('requests a non-personalized test banner at the bottom', async () => {
    const { ads, plugin, insets, resize } = setup();
    await ads.sync(true);
    expect(plugin.initialize).toHaveBeenCalledWith({ maxAdContentRating: 'General' });
    expect(plugin.showBanner).toHaveBeenCalledWith(expect.objectContaining({
      adId: testUnit.adId,
      isTesting: true,
      npa: true,
      position: 'BOTTOM_CENTER',
    }));
    resize(50);
    expect(insets[insets.length - 1]).toBe(50);
  });

  it('hides while something covers the screen and comes back without reloading', async () => {
    const { ads, plugin, insets, resize } = setup();
    await ads.sync(true);
    resize(50);
    await ads.sync(false);
    expect(plugin.hideBanner).toHaveBeenCalledOnce();
    expect(insets[insets.length - 1]).toBe(0);
    await ads.sync(true);
    expect(plugin.resumeBanner).toHaveBeenCalledOnce();
    expect(plugin.showBanner).toHaveBeenCalledOnce();
    expect(insets[insets.length - 1]).toBe(50);
  });

  it('removes the banner for good once Plus is verified', async () => {
    const { ads, plugin, insets, resize } = setup();
    await ads.sync(true);
    resize(50);
    await ads.sync(true, false);
    expect(plugin.removeBanner).toHaveBeenCalledOnce();
    expect(insets[insets.length - 1]).toBe(0);
  });

  it('cancels an in-flight native load when opening a sheet before the banner has a view', async () => {
    const { ads, plugin, insets, resize } = setup();
    await ads.sync(true);
    await ads.sync(false);
    expect(plugin.removeBanner).toHaveBeenCalledOnce();
    expect(plugin.hideBanner).not.toHaveBeenCalled();
    resize(52); // A stale native event must not reserve space.
    await ads.sync(true);
    expect(plugin.showBanner).toHaveBeenCalledTimes(2);
    expect(insets[insets.length - 1]).toBe(0);
  });

  it('does not start a request after initialization if the user has already left', async () => {
    const { ads, plugin } = setup();
    plugin.initialize.mockImplementationOnce(async () => { void ads.sync(false, false); });
    await ads.sync(true);
    expect(plugin.showBanner).not.toHaveBeenCalled();
  });

  it('does not lose a failure delivered before showBanner resolves or retry for a Plus owner', async () => {
    const { ads, plugin, timers, fail, resize, insets } = setup();
    plugin.showBanner.mockImplementationOnce(async () => { fail(); });
    await ads.sync(true);
    timers[0]();
    await ads.sync(true);
    expect(plugin.showBanner).toHaveBeenCalledTimes(2);
    resize(55);
    await ads.sync(true, false);
    resize(55);
    expect(insets[insets.length - 1]).toBe(0);
    expect(plugin.removeBanner).toHaveBeenCalledOnce();
  });

  it('removes a visible banner if the native hide fails', async () => {
    const { ads, plugin, resize } = setup();
    await ads.sync(true);
    resize(55);
    plugin.hideBanner.mockRejectedValueOnce(new Error('hide failed'));
    await ads.sync(false);
    expect(plugin.removeBanner).toHaveBeenCalledOnce();
  });

  it('never loads anything for someone who never sees a banner', async () => {
    const { ads, plugin } = setup();
    await ads.sync(false);
    await ads.sync(true, false);
    expect(plugin.initialize).not.toHaveBeenCalled();
  });

  it('gives the space back when an ad fails, and retries later', async () => {
    const { ads, plugin, insets, timers, resize, fail } = setup();
    await ads.sync(true);
    resize(50);
    fail();
    expect(insets[insets.length - 1]).toBe(0);
    expect(timers).toHaveLength(1);
    timers[0]();
    await ads.sync(true);
    expect(plugin.showBanner).toHaveBeenCalledTimes(2);
  });

  it('keeps the app working when the ad SDK throws', async () => {
    const { ads, plugin, insets, timers } = setup();
    plugin.showBanner.mockRejectedValueOnce(new Error('no fill'));
    await expect(ads.sync(true)).resolves.toBeUndefined();
    expect(insets[insets.length - 1]).toBe(0);
    expect(timers).toHaveLength(1);
  });
});

describe('ad privacy on device', () => {
  const deviceUnit = { adId: 'device-unit', isTesting: false };
  const required = { status: 'REQUIRED', canRequestAds: false, privacyOptionsRequirementStatus: 'REQUIRED', isConsentFormAvailable: true };

  it('disables ads when the native target has no valid configuration', async () => {
    const inset = vi.fn();
    const timer = vi.fn();
    const ads = createBannerAds(async () => null, { setInset: inset, setTimer: timer });
    await ads.sync(true);
    expect(inset).toHaveBeenLastCalledWith(0);
    expect(timer).not.toHaveBeenCalled();
  });

  it('does not initialize the SDK until UMP allows a request', async () => {
    const { plugin, ads } = setup(deviceUnit);
    plugin.requestConsentInfo.mockResolvedValueOnce(required);
    plugin.showConsentForm.mockResolvedValueOnce({ ...required, status: 'UNKNOWN' });
    await ads.sync(true);
    expect(plugin.showConsentForm).toHaveBeenCalledOnce();
    expect(plugin.initialize).not.toHaveBeenCalled();
    expect(plugin.showBanner).not.toHaveBeenCalled();
  });

  it('keeps ads off when UMP is unavailable, with no consent UI after opening a sheet', async () => {
    const { plugin, ads } = setup(deviceUnit);
    plugin.requestConsentInfo.mockRejectedValueOnce(new Error('offline'));
    await ads.sync(true);
    plugin.requestConsentInfo.mockImplementationOnce(async () => {
      void ads.sync(false);
      return required;
    });
    await ads.sync(true);
    expect(plugin.showConsentForm).not.toHaveBeenCalled();
    expect(plugin.initialize).not.toHaveBeenCalled();
  });

  it('offers the privacy form, drops the old banner and rechecks before serving another ad', async () => {
    const { ads, plugin } = setup(deviceUnit);
    const listener = vi.fn();
    const unsubscribe = ads.subscribePrivacy(listener);
    plugin.requestConsentInfo.mockResolvedValueOnce(required);
    plugin.showConsentForm.mockResolvedValueOnce({ ...required, status: 'OBTAINED', canRequestAds: true });
    await ads.sync(true);
    expect(ads.hasPrivacyOptions()).toBe(true);
    expect(listener).toHaveBeenCalledOnce();
    expect(plugin.showBanner).toHaveBeenCalledWith(expect.objectContaining({ ...deviceUnit, npa: true }));
    plugin.requestConsentInfo.mockResolvedValue({ ...required, isConsentFormAvailable: false });
    expect(await ads.showPrivacyOptions()).toBe(true);
    await ads.sync(true);
    expect(plugin.removeBanner).toHaveBeenCalledOnce();
    expect(plugin.showPrivacyOptionsForm).toHaveBeenCalledOnce();
    expect(plugin.showBanner).toHaveBeenCalledOnce();
    unsubscribe();
  });
});
