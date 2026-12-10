/**
 * AdMob identifiers for the iOS app.
 *
 * Until the real ad unit from the AdMob console is filled in, Google's sample
 * banner unit is used and every request is marked as a test, so no real ads
 * (and no invalid traffic) can come from development builds. The matching
 * application ID lives in ios/App/App/Info.plist (GADApplicationIdentifier).
 */
export const ADMOB_BANNER_UNIT_IOS = '';

/** Google's public sample banner unit. Shows only "Test Ad" creatives. */
export const ADMOB_TEST_BANNER_UNIT = 'ca-app-pub-3940256099942544/2934735716';

export const bannerUnit = () => ({
  adId: ADMOB_BANNER_UNIT_IOS || ADMOB_TEST_BANNER_UNIT,
  isTesting: !ADMOB_BANNER_UNIT_IOS,
});
