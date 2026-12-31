"""Check an iOS .xcarchive offline, including the actual bundle, before distribution."""
import json
import plistlib
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BUNDLE = "com.sunpotflower.sumplesfire"


def check_ads(info, public):
    problems = []
    app = re.fullmatch(r"ca-app-pub-(\d{16})~\d{10}", info.get("GADApplicationIdentifier", ""))
    banner = re.fullmatch(r"ca-app-pub-(\d{16})/\d{10}", info.get("FireTaskBannerUnitID", ""))
    if not app or app[1] == "3940256099942544":
        problems.append("Configure the production AdMob iOS app ID in Info.plist")
    if not banner or banner[1] == "3940256099942544":
        problems.append("Configure the production banner unit in Info.plist")
    if app and banner and app[1] != banner[1]:
        problems.append("AdMob publisher IDs do not match")
    sellers = public / "app-ads.txt"
    if not sellers.is_file():
        problems.append("Missing app-ads.txt for the developer site")
    elif app:
        rows = [line.replace(" ", "").lower() for line in sellers.read_text().splitlines()]
        if f"google.com,pub-{app[1]},direct,f08c47fec0942fa0" not in rows:
            problems.append("app-ads.txt does not list the app's AdMob publisher")
    return problems


def check_subscriptions(app, public):
    """A legacy lifetime receipt may be restored, but cannot be the new offer."""
    fixture = json.loads((ROOT / "ios/App/Configuration.storekit").read_text())
    plans = [item for group in fixture.get("subscriptionGroups", []) for item in group["subscriptions"]]
    if not plans:
        return ["Plus still uses a one-time purchase. Configure and test auto-renewable subscriptions before distribution"]
    problems = []
    js = "\n".join(file.read_text() for file in (public / "assets").glob("*.js"))
    binary = (app / "App").read_bytes()
    for plan in plans:
        sku = plan["productID"]
        if (plan["type"] != "RecurringSubscription" or not plan.get("recurringSubscriptionPeriod")
                or not sku.startswith(BUNDLE + ".plus.") or sku not in js or sku.encode() not in binary):
            problems.append(f"Verify StoreKit subscription ID, period and compiled product: {sku}")
    for required in ("自動更新", "利用規約", "/privacy.html", "apps.apple.com/account/subscriptions"):
        if required not in js:
            problems.append(f"Missing subscription disclosure or link: {required}")
    if "月額料金はかかりません" in js or "一度の購入で使える" in js:
        problems.append("Remove legacy one-time purchase claims from the subscription offer")
    return problems


def check_profile(app):
    """StoreKit needs an explicit App ID, even for on-device Sandbox tests."""
    profile = app / "embedded.mobileprovision"
    if not profile.is_file():
        return ["No embedded provisioning profile in the device archive"]
    decoded = subprocess.run(["security", "cms", "-D", "-i", str(profile)], capture_output=True)
    if decoded.returncode:
        return ["Cannot read the embedded provisioning profile"]
    data = plistlib.loads(decoded.stdout)
    entitlements = data["Entitlements"]
    app_id = entitlements.get("application-identifier", "").partition(".")[2]
    expires = data["ExpirationDate"].replace(tzinfo=timezone.utc)
    development = entitlements.get("get-task-allow") is True
    print(f"Profile: {'development' if development else 'device'}, app ID {app_id}, expires {expires.date()}")
    problems = []
    if app_id != BUNDLE:
        problems.append("Use an explicit Fire Task provisioning profile for StoreKit, not a wildcard")
    if expires <= datetime.now(timezone.utc):
        problems.append("The embedded provisioning profile has expired")
    return problems


def inspect_archive(archive):
    app = archive / "Products/Applications/App.app"
    public = app / "public"
    info = plistlib.loads((app / "Info.plist").read_bytes())
    problems = check_ads(info, public)
    problems.extend(check_subscriptions(app, public))
    source = plistlib.loads((ROOT / "ios/App/App/Info.plist").read_bytes())
    for key in ("GADApplicationIdentifier", "FireTaskBannerUnitID", "SKAdNetworkItems"):
        if info.get(key) != source.get(key):
            problems.append(f"Stale {key}. Archive the current iOS target again")
    networks = [item["SKAdNetworkIdentifier"] for item in info.get("SKAdNetworkItems", [])]
    if "cstr6suwn9.skadnetwork" not in networks or len(set(networks)) != len(networks):
        problems.append("Missing Google SKAdNetwork ID or duplicate entries")
    print(f"{info['CFBundleIdentifier']} {info['CFBundleShortVersionString']} ({info['CFBundleVersion']}) "
          f"{info['DTSDKName']}", flush=True)
    problems.extend(check_profile(app))
    if info["CFBundleIdentifier"] != BUNDLE or info["UIDeviceFamily"] != [1]:
        problems.append("Unexpected bundle ID or device family")
    if info["DTPlatformName"] != "iphoneos" or int(info["DTPlatformVersion"].split(".")[0]) < 26:
        problems.append("Expected a device archive built with the iOS 26 SDK or later")
    if int(info["MinimumOSVersion"].split(".")[0]) < 15:
        problems.append("Target is below the minimum supported by this project's SDKs")
    if info.get("ITSAppUsesNonExemptEncryption") is not False or info.get("GADDelayAppMeasurementInit") is not True:
        problems.append("Check encryption declaration and delayed ad initialization")
    config = json.loads((app / "capacitor.config.json").read_text())
    if config.get("server", {}).get("url") or config.get("appId") != BUNDLE:
        problems.append("Unexpected Capacitor server or app ID")
    if not {"AdMobPlugin", "PreferencesPlugin"}.issubset(config.get("packageClassList", [])):
        problems.append("Missing Capacitor plugins")
    for path in app.rglob("*"):
        if path.suffix in {".storekit", ".xctest", ".map"} or path.name in {"wrangler.json", ".assetsignore"}:
            problems.append(f"Unexpected development file: {path.relative_to(app)}")
    for name in ("privacy.html", "support.html", "third-party-notices.txt", "app-ads.txt"):
        if name == "app-ads.txt" and not (public / name).is_file():
            continue  # check_ads already reported the missing seller file.
        if (public / name).read_bytes() != (ROOT / "public" / name).read_bytes():
            problems.append(f"Stale {name}. Run npm run ios:sync and archive again")
    for name in ("", "Frameworks/Capacitor.framework", "Frameworks/Cordova.framework",
                 "CapacitorCommunityAdmob_AdMobPlugin.bundle", "Frameworks/GoogleMobileAds.framework",
                 "Frameworks/UserMessagingPlatform.framework"):
        manifest = app / name / "PrivacyInfo.xcprivacy"
        if not manifest.is_file():
            problems.append(f"Missing {manifest.relative_to(app)}")
            continue
        privacy = plistlib.loads(manifest.read_bytes())
        types = privacy.get("NSPrivacyCollectedDataTypes", [])
        print(f"Privacy manifest: {name or 'App'} ({len(types)} data types)")
        if not name and not any(
            api["NSPrivacyAccessedAPIType"] == "NSPrivacyAccessedAPICategoryUserDefaults"
            and "CA92.1" in api["NSPrivacyAccessedAPITypeReasons"]
            for api in privacy.get("NSPrivacyAccessedAPITypes", [])
        ):
            problems.append("UserDefaults reason CA92.1 is missing")
    if subprocess.run(["node", str(ROOT / "scripts/check-release-bundle.mjs"), str(public)]).returncode:
        problems.append("Release JavaScript check failed")
    if subprocess.run(["codesign", "--verify", "--deep", "--strict", str(app)]).returncode:
        problems.append("Missing or invalid archive signature")
    return problems


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].endswith(".xcarchive"):
        sys.exit("Usage: npm run check:app-store -- <path.xcarchive>")
    try:
        issues = inspect_archive(Path(sys.argv[1]))
    except (KeyError, OSError, ValueError, plistlib.InvalidFileException) as error:
        sys.exit(f"Cannot verify archive: {error}")
    for issue in issues:
        print(f"FAIL: {issue}", file=sys.stderr)
    if issues:
        sys.exit(1)
    print("Offline checks passed. Distribution signing and Apple validation are separate.")
