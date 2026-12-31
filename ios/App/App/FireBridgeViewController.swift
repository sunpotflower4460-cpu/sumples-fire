import UIKit
import Capacitor
import GoogleMobileAds

/// The Capacitor web view controller, with the app's own native plugins registered.
/// (SceneDelegate creates this instead of the stock CAPBridgeViewController.)
class FireBridgeViewController: CAPBridgeViewController {
    /// The app canvas (#f7f2eb / #0d0b0a). Anything the web view does not
    /// cover, such as the strip around the bottom banner ad or a page shifted
    /// by the keyboard, shows this instead of the window's default black.
    static let canvas = UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 13 / 255, green: 11 / 255, blue: 10 / 255, alpha: 1)
            : UIColor(red: 247 / 255, green: 242 / 255, blue: 235 / 255, alpha: 1)
    }

    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(PlusStorePlugin())
        bridge?.registerPluginInstance(FireAdConfigPlugin())
        view.backgroundColor = Self.canvas
        webView?.backgroundColor = Self.canvas
        webView?.scrollView.backgroundColor = Self.canvas
        if #available(iOS 15.0, *) {
            webView?.underPageBackgroundColor = Self.canvas
        }
    }
}

/// Keep both AdMob identifiers in the built Info.plist. Web assets are shared
/// by debug, simulator and distribution builds, so they cannot decide which
/// requests are safe. Only free users ask for a banner configuration.
@objc(FireAdConfigPlugin)
final class FireAdConfigPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "FireAdConfigPlugin"
    let jsName = "FireAdConfig"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "banner", returnType: CAPPluginReturnPromise)
    ]

    @objc func banner(_ call: CAPPluginCall) {
#if targetEnvironment(simulator)
        if ProcessInfo.processInfo.arguments.contains("-FireTaskScreenshots") {
            call.resolve(["enabled": false])
            return
        }
#endif
#if DEBUG || targetEnvironment(simulator)
        let adID = "ca-app-pub-3940256099942544/2934735716"
        let testing = true
#else
        let info = Bundle.main.infoDictionary
        guard let appID = info?["GADApplicationIdentifier"] as? String,
              let adID = info?["FireTaskBannerUnitID"] as? String,
              appID.range(of: #"^ca-app-pub-[0-9]{16}~[0-9]{10}$"#, options: .regularExpression) != nil,
              !appID.hasPrefix("ca-app-pub-3940256099942544"),
              adID.range(of: #"^ca-app-pub-[0-9]{16}/[0-9]{10}$"#, options: .regularExpression) != nil,
              appID.split(separator: "~").first == adID.split(separator: "/").first else {
            call.resolve(["enabled": false])
            return
        }
        let testing = false
#endif
        DispatchQueue.main.async {
            let configuration = MobileAds.shared.requestConfiguration
            configuration.setPublisherFirstPartyIDEnabled(false)
            configuration.publisherPrivacyPersonalizationState = .disabled
            call.resolve(["enabled": true, "adId": adID, "isTesting": testing])
        }
    }
}
