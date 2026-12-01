# Fire Task 1.1 の App Store 提出情報

Fire Task Plus を含む iPhone 版の提出情報です。App Store Connect に iOS 版 1.1 と買い切り商品を登録し、日本語の掲載文、サポート URL、App Review メモを保存しました。どちらも提出準備中です。[iOS 版 1.1 の下書き](https://appstoreconnect.apple.com/apps/6840262464/distribution/ios/version/inflight)

更新日 2026年12月1日

## アプリ情報

| 項目 | 入力内容 |
| --- | --- |
| アプリ名 | Fire Task |
| サブタイトル | やりたくないタスクを、燃やして終わらせる |
| Bundle ID | com.sunpotflower.sumplesfire |
| SKU | sumplesfire-ios |
| バージョンとビルド | 1.1 (3)。登録済みのビルド番号と重複する場合は番号を上げて再 Archive |
| 主言語 | 日本語 |
| 対応端末 | iPhone、縦画面、iOS 15.0 以降 |
| 価格と初回配信先 | アプリ本体は無料。日本で配信 |
| アプリ内購入 | Fire Task Plus（非消耗型の買い切り） |
| プライマリカテゴリ | 仕事効率化 |
| 年齢制限 | 質問票を保存済み。日本のストアで 4+ |
| 著作権 | 2026 に続けて正式な権利者名を入力。コンテンツ配信権は権利者の確認後に申告 |

### プロモーションテキスト

> 先延ばししていること、気が重いこと。書いておいて、終わったら「Fire」。燃やした分だけ炭が積み上がり、焚き火が育ちます。アカウント登録不要。基本機能は無料です。

### 説明文

    Fire Task は、やりたくないタスクを「燃やして終わらせる」ためのタスクアプリです。

    ■ 書く
    先延ばししていることや気が重いことを、名前だけでさっと追加。
    「最初の一歩」を書いて、次にすることを決めておけます。

    ■ 今日の火種を選ぶ
    緊急度と重要度でタスクを4象限に分類します。今日取りかかるタスクは「今日の火種」で確認できます。

    ■ 終わったら Fire
    「完了したら Fire」を押すと、燃焼の演出とともにタスクが炭ポイントになります。直後なら「元に戻す」で取り消せます。

    ■ 炭の記録を振り返る
    燃やしたタスク、炭ポイント、称号、連続日数を「炭」画面で確認できます。

    ■ Fire Task Plus（アプリ内購入・買い切り）
    22種類の炎から選び、固定、お気に入り、全種類シャッフルを使えます。
    9つの景色と6種類の環境音を組み合わせ、焚き火セットを使ったり、マイセットを4枠まで保存したりできます。
    端末に保存された記録は、月別・年間表示で振り返れます。購入前に炎や景色、セット、ふりかえりの表示例を試せます。
    タスクの追加、Fire、炭の記録は無料です。

    アカウント登録は不要です。タスクや設定は端末に保存されます。
    ライト／ダークモードに対応。効果音は設定からオフにできます。

### キーワード

    タスク管理,ToDo,先延ばし,やること,焚き火,優先順位,チェックリスト

### アップデートの内容

すでに App Store で旧版を配信している場合に入力します。

> 買い切りの Fire Task Plus を追加しました。炎の選択やシャッフル、景色と環境音を組み合わせた焚き火セット、月別と年間のふりかえりを使えます。設定から購入前に試すことができます。

[Apple の掲載情報と文字数の仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information)

## 公開 URL とプライバシー

| 項目 | URL |
| --- | --- |
| プライバシーポリシー | https://sumples-fire.vercel.app/privacy.html |
| サポート | https://sumples-fire.vercel.app/support.html |

両 URL とサポート先の GitHub Issues は 2026年11月28日に HTTP 200 を確認しました。StoreKit と購入の復元を説明する最新版を `main` の `7190610` で公開し、Vercel の本番 URL がリポジトリの HTML と一致することを確認しました。App Privacy の「データの収集なし」は下書きに保存済みです。公開時の確認は App Store Connect の所有者が行います。

| App Privacy | 入力案と根拠 |
| --- | --- |
| データの収集 | なし。タスク、完了履歴、設定は端末内に保存 |
| トラッキング | なし。広告・広告識別子・アクセス解析 SDK は同梱なし |
| 購入 | Apple の StoreKit が処理。アプリは端末上で商品情報と検証済みの利用権を扱う。入力したタスク、Apple Account の認証情報、支払い情報を開発者へ送信する実装はない |
| 輸出コンプライアンス | Info.plist の ITSAppUsesNonExemptEncryption は false。アプリ独自の暗号実装はなく、StoreKit など OS 標準機能を使用 |

[Apple の App Privacy 申告ガイド](https://developer.apple.com/app-store/app-privacy-details/) ・ [輸出コンプライアンスの説明](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance/)

## 年齢制限の回答資料

- 暴力、性的表現、薬物、ホラー、ギャンブル、コンテストはありません。炎はタスクの完了を表す演出です。
- 入力したタスクは私的な記録です。公開や共有、メッセージ、ユーザー間の交流機能はありません。
- 無制限の Web ブラウズ機能、広告、位置情報共有、デート・恋愛機能、年齢確認はありません。
- Apple の買い切りアプリ内購入があります。上記の回答から App Store Connect が算出した日本の年齢区分は 4+ です。

[Apple の年齢制限の定義](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/)

## In-App Purchase の登録情報

| 項目 | 入力内容 |
| --- | --- |
| 種類 | Non-Consumable（非消耗型） |
| Product ID | com.sunpotflower.sumplesfire.plus |
| 管理用参照名 | Fire Task Plus Lifetime Unlock |
| 日本語の表示名 | Fire Task Plus |
| 日本語の説明 | 22種の炎、焚き火セット、月別・年間ふりかえりを買い切りで。 |
| 価格・配信先 | 基準ストア・初期配信先は日本。800円 |
| ファミリー共有 | オフ（現行設計） |
| 審査用画像 | 購入画面と価格が見える画像を作成済み。App Store Connect への添付待ち |
| 審査メモ | 購入・復元の導線と利用できる機能を登録済み |

明示的な App ID を登録し、Paid Apps 契約、税務、銀行情報が有効であることを確認しました。初回の非消耗型商品は、アプリのバージョンと同じ審査提出に含めます。[Fire Task Plus の商品設定](https://appstoreconnect.apple.com/apps/6840262464/distribution/iaps/6840262963)

[Apple の商品情報の仕様](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-information) ・ [初回のアプリ内購入の提出手順](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/)

## App Review メモ

アプリのサインインは不要です。審査連絡先の氏名、国際形式の電話番号、メールアドレスを App Store Connect に登録してください。

    Fire Task is a Japanese-language task app. No app account or sign-in is required.

    Free task flow
    1. In Today (今日), tap 最初のタスクを書く or the plus button. Enter a title, then tap タスクを薪にする.
    2. Tap 完了したら Fire to complete the task. The animation is followed by a charcoal reward. Tap 元に戻す in the completion banner to undo it.
    3. Open 炭 to view completed tasks and Settings (設定) for sound preferences, privacy policy, and support.

    In-app purchase
    Fire Task Plus is a one-time non-consumable purchase with product ID com.sunpotflower.sumplesfire.plus.
    Open Settings (設定), then Fire Task Plus > くわしく見る. Scroll down within the Plus screen for the localized price, purchase button, and 購入を復元 (Restore Purchase).
    Before purchasing, you can preview the 22 flames, 9 campfire landscapes, 6 ambient sounds, 6 presets, and sample monthly and yearly reviews.
    The purchase unlocks flame selection, favorites and shuffle, saved scene audio mixes, campfire presets and four custom slots, and reviews of completion records on the device. Restore Purchase restores the Plus entitlement. Task records are stored on the device.

## スクリーンショット

2026年12月1日に Release アプリを iPhone シミュレータで起動して中・大サイズを撮り直し、PNG の寸法（透過なし）と表示内容を確認しました。App Store Connect で必須になるのは大サイズです（中サイズは任意）。iPhone 向けの設定であるため iPad 掲載画像は不要です。

- iPhone 17 Pro Max（Dynamic Island、大サイズ・必須）。1320 × 2868 px、下表の順に6枚。[iPhone 17 Pro Max の掲載画像](app-store-screenshots/1.1/iphone-17-pro-max/)
- iPhone 17 Pro（Dynamic Island、中サイズ・任意）。1206 × 2622 px、下表の順に6枚。[iPhone 17 Pro の掲載画像](app-store-screenshots/1.1/iphone-17-pro/)

| 掲載順 | 画像名 | 内容 |
| --- | --- | --- |
| 1 | 01-home | 今日の火種と優先度 |
| 2 | 02-fire-ritual | 完了時の燃焼演出 |
| 3 | 03-ash-archive | 炭ポイントと完了記録 |
| 4 | 04-capture | 名前でタスクを追加 |
| 5 | 05-settings | 設定と Fire Task Plus への入口 |
| 6 | 06-plus | Fire Task Plus の炎を購入前に試す画面 |

商品審査には、Plus の購入ボタンを表示した画像を App Review Screenshot に添付します。[iap-review.png](app-store-screenshots/1.1/iap-review.png)

[Apple のスクリーンショット仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)

## App Store Connect で確認する項目

1. App Privacy の回答を確認して公開する。
2. 権利者名、コンテンツ配信権、Apple 審査担当者向けの連絡先を入力する。
3. 掲載用 iPhone 画像と Fire Task Plus の商品審査用画像を添付する。
4. 配布署名と Xcode Organizer の検証を行い、ビルドをアップロードする。実機で Sandbox の価格、購入、復元を確認する。
5. アプリのバージョンと初回の Fire Task Plus 商品を同じ審査提出に追加する。

[Apple の App Review 提出手順](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/)
