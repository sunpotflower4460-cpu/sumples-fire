import UIKit
import Capacitor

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
        view.backgroundColor = Self.canvas
        webView?.backgroundColor = Self.canvas
        webView?.scrollView.backgroundColor = Self.canvas
        if #available(iOS 15.0, *) {
            webView?.underPageBackgroundColor = Self.canvas
        }
    }
}
