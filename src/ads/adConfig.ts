import { registerPlugin } from '@capacitor/core';
import type { PlusState } from '../plus/plusStore';

export const canShowFreeBanner = ({ store, verifiedFree }: PlusState) =>
  verifiedFree && store.entitlement === 'notEntitled'
  && store.restore !== 'restoring' && store.purchase !== 'purchasing'
  && store.purchase !== 'pending' && store.purchase !== 'unverified';

export type BannerUnit = { adId: string; isTesting: boolean };
type Configuration = { enabled: false } | ({ enabled: true } & BannerUnit);

// Only the native target knows whether this is a distribution build.
const config = registerPlugin<{ banner(): Promise<Configuration> }>('FireAdConfig');

export const getBannerUnit = async (): Promise<BannerUnit | null> => {
  const result = await config.banner();
  return result.enabled ? { adId: result.adId, isTesting: result.isTesting } : null;
};

type ConsentInfo = {
  status: string;
  canRequestAds: boolean;
  isConsentFormAvailable?: boolean;
  privacyOptionsRequirementStatus: string;
};

export type ConsentPlugin = {
  requestConsentInfo(): Promise<ConsentInfo>;
  showConsentForm(): Promise<ConsentInfo>;
  showPrivacyOptionsForm(): Promise<void>;
};

// UMP determines whether a message is required for the user's current region.
// Never infer consent from the App Store country or a previous locally saved flag.
export const checkConsent = async (
  plugin: ConsentPlugin,
  canPresent: () => boolean,
  setPrivacyOptions: (required: boolean) => void,
) => {
  let info = await plugin.requestConsentInfo();
  setPrivacyOptions(info.privacyOptionsRequirementStatus === 'REQUIRED');
  if (info.status === 'REQUIRED') {
    if (!canPresent() || !info.isConsentFormAvailable) return false;
    info = await plugin.showConsentForm();
    setPrivacyOptions(info.privacyOptionsRequirementStatus === 'REQUIRED');
  }
  return info.canRequestAds === true && (info.status === 'NOT_REQUIRED' || info.status === 'OBTAINED');
};
