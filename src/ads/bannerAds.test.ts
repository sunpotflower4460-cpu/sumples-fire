import { describe, expect, it, vi } from 'vitest';
import { ADMOB_TEST_BANNER_UNIT } from './adConfig';
import { createBannerAds } from './bannerAds';
import type { BannerPlugin } from './bannerAds';

const setup = () => {
  const listeners = new Map<string, (info: { height?: number }) => void>();
  const plugin = {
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
  const ads = createBannerAds(async () => ({ plugin }), {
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
    const ads = createBannerAds(async () => ({ plugin: thenable }), { setInset: () => {}, setTimer: () => {} });
    await ads.sync(true);
    expect(plugin.showBanner).toHaveBeenCalledOnce();
  });

  it('requests a non-personalized test banner at the bottom', async () => {
    const { ads, plugin, insets, resize } = setup();
    await ads.sync(true);
    expect(plugin.initialize).toHaveBeenCalledWith({ maxAdContentRating: 'General' });
    expect(plugin.showBanner).toHaveBeenCalledWith(expect.objectContaining({
      adId: ADMOB_TEST_BANNER_UNIT,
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
