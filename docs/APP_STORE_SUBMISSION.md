# Fire Task 1.1 の App Store 提出情報

Fire Task Plus を含む iPhone 版の提出情報です。前回の作業記録では、App Store Connect に iOS 版 1.1 と買い切り商品を登録し、日本語の掲載文、サポート URL、App Review メモを保存しています。以下は広告追加後の入力案です。サインイン後に保存内容と照合してください。[iOS 版 1.1 の下書き](https://appstoreconnect.apple.com/apps/6840262464/distribution/ios/version/inflight)

更新日 2026年12月31日

> **ビルド 4 は提出保留です。** 無料版にバナーを表示し、Plus は広告なしの自動更新サブスクリプションに変更する方針です。以下の買い切り版の説明、商品、審査画像は旧資料です。購読プランと新しい商品 ID の登録、実装、検証が終わるまで提出に使わないでください。旧商品の購入者がいた場合は利用権の復元を維持します。

## 新しい料金体系への移行

- 無料版では iOS の画面下部にバナーを 1 枠表示します。アプリ内のタスク追加、Fire、炭の記録は引き続き無料です。
- Plus の有効期間中はバナーを出しません。月別・年間のふりかえりは、端末内の新しい完了記録に合わせて更新します。契約が終了してもタスクや記録を削除しません。
- 旧商品は復元専用です。新規契約には専用の商品 ID を使います。料金と期間の確定後に [App Store Connect で自動更新サブスクリプションを設定](https://developer.apple.com/help/app-store-connect/manage-subscriptions/offer-auto-renewable-subscriptions/) します。既存の買い切りを自動継続課金に移すことはありません。
- 登録画面には期間、ストアから取得した請求総額、提供内容、自動更新の条件、[利用規約](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)、[プライバシーポリシー](https://sumples-fire.vercel.app/privacy.html) を表示します。設定に契約管理と購入の復元を用意します。[Apple の登録画面要件](https://developer.apple.com/app-store/subscriptions/) と [審査ガイドライン 3.1.2](https://developer.apple.com/app-store/review/guidelines/#subscriptions) に沿って確認します。
- 提出時は新しい商品で取得した画像と申請文を使います。アーカイブの販売形態の検査と実機 Sandbox での更新・解約・満了・返金テストが終わるまで配布しません。

## アプリ情報

| 項目 | 入力内容 |
| --- | --- |
| アプリ名 | Fire Task |
| サブタイトル | やりたくないタスクを、燃やして終わらせる |
| Bundle ID | com.sunpotflower.sumplesfire |
| SKU | sumplesfire-ios |
| バージョンとビルド | 1.1 (4)。登録済みのビルド番号と重複する場合は番号を上げて再 Archive |
| 主言語 | 日本語 |
| 対応端末 | iPhone、縦画面、iOS 15.0 以降 |
| 価格と初回配信先 | アプリ本体は無料。日本で配信 |
| アプリ内購入 | Fire Task Plus（非消耗型の買い切り） |
| プライマリカテゴリ | 仕事効率化 |
| 年齢制限 | 質問票を保存済み。広告の追加に合わせて「広告」の回答を「はい」に変更が必要 |
| 著作権 | 2026 に続けて正式な権利者名を入力。コンテンツ配信権は権利者の確認後に申告 |

### プロモーションテキスト

> 先延ばししていること、気が重いこと。書いておいて、終わったら「Fire」。燃やした分だけ炭が積み上がり、焚き火が育ちます。アカウント登録不要。基本機能は無料です（広告付き）。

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
    タスクの追加、Fire、炭の記録は無料です（画面下部に広告が表示されます）。
    Plus を購入すると広告は表示されなくなります。

    アカウント登録は不要です。タスクや設定は端末に保存されます。
    ライト／ダークモードに対応。効果音は設定からオフにできます。

### キーワード

    タスク管理,ToDo,先延ばし,やること,焚き火,優先順位,チェックリスト

上記は UTF-8 で 91 バイトです。Apple の上限は 100 バイトです。

### アップデートの内容

すでに App Store で旧版を配信している場合に入力します。

> 買い切りの Fire Task Plus を追加しました。炎の選択やシャッフル、焚き火セット、月別と年間のふりかえりを設定から試せます。無料版では画面下部に広告が表示されます。Plus を購入すると広告は消えます。

[Apple の掲載情報と文字数の仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information)

## 公開 URL とプライバシー

| 項目 | URL |
| --- | --- |
| プライバシーポリシー | https://sumples-fire.vercel.app/privacy.html |
| サポート | https://sumples-fire.vercel.app/support.html |

サポートページには [Apple の Support URL の説明](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/) に沿って、メールで問い合わせできる窓口を掲載しました。公開での不具合報告には GitHub Issues も利用できます。審査専用の連絡先は App Store Connect で別途確認します。

マーケティング URL は https://sumples-fire.vercel.app/ を使用し、同じホストの /app-ads.txt が正しい販売者を返すことを確認します。広告追加前の App Privacy は「データの収集なし」でした。広告および同意管理 SDK の利用に合わせて再回答が必要です。

| App Privacy | 入力案と根拠 |
| --- | --- |
| データの収集 | あり（広告 SDK による）。タスク、完了履歴、設定は端末内に保存し、送信しない |
| 収集するデータ | Google Mobile Ads SDK 13.11.0 と Google User Messaging Platform 3.1.0 のプライバシーマニフェストと [Google の申告ガイド](https://developers.google.com/admob/ios/privacy/data-disclosure) による。下表のとおり |
| トラッキング | 実際のデータ利用と照合が必要。アプリは ATT 許可を求めず、広告のパーソナライズとパブリッシャーのファーストパーティ ID を無効にする |
| 購入 | Apple の StoreKit が処理。アプリは端末上で商品情報と検証済みの利用権を扱う。入力したタスク、Apple Account の認証情報、支払い情報を開発者へ送信する実装はない |
| 輸出コンプライアンス | Info.plist の ITSAppUsesNonExemptEncryption は false。アプリ独自の暗号実装はなく、StoreKit など OS 標準機能を使用 |

Google Mobile Ads の申告を下表にまとめました。クラッシュデータ以外の用途は「サードパーティ広告」「デベロッパの広告」「アナリティクス」です。**同意管理 SDK では、おおよその位置情報、製品の操作、パフォーマンスデータについて「アプリの機能」も申告しています。**

| データ | ユーザーに関連付け | トラッキング |
| --- | --- | --- |
| おおよその位置情報 | はい | いいえ |
| デバイス ID | はい | **はい（マニフェスト上）** |
| 広告データ | はい | いいえ |
| 製品の操作 | はい | いいえ |
| パフォーマンスデータ | いいえ | いいえ |
| その他の診断データ | いいえ | いいえ |
| クラッシュデータ（アナリティクスのみ） | いいえ | いいえ |

上表は SDK の申告です。Google の開示ガイドではパフォーマンスデータがユーザーに関連付けられる場合もあります。最終 Archive のプライバシーレポート、AdMob の配信設定、第三者データとの照合の有無を確認し、実際の利用に合わせて回答します。非パーソナライズ指定や IDFA の不使用だけではトラッキングの有無を判定できません。ATT 許可を取得する実装はないため、Apple の定義でトラッキングとなる配信は有効にしないでください。Google の同意画面だけで ATT 許可を代替することはできません。

[Apple の App Privacy 申告ガイド](https://developer.apple.com/app-store/app-privacy-details/) ・ [輸出コンプライアンスの説明](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance/)

## 年齢制限の回答資料

- 暴力、性的表現、薬物、ホラー、ギャンブル、コンテストはありません。炎はタスクの完了を表す演出です。
- 入力したタスクは私的な記録です。公開や共有、メッセージ、ユーザー間の交流機能はありません。
- 無制限の Web ブラウズ機能、位置情報共有、デート・恋愛機能、年齢確認はありません。
- **広告があります**（無料版の画面下部に Google AdMob のバナー）。広告の内容は「すべての年齢向け（General）」に制限して要求しています。
- Apple の買い切りアプリ内購入があります。変更前の回答で算出された日本の年齢区分は 4+ でした。広告の回答を変更したあと、算出結果を確認してください。

## 広告

| 項目 | 内容 |
| --- | --- |
| 配信 | Google AdMob（`@capacitor-community/admob` 8.5.1、Google Mobile Ads SDK 13.11） |
| 位置と形式 | 画面下部のアダプティブバナー 1 つ。タブバーとボタンはバナーの上に移動する |
| 表示しない場面 | Fire の演出中、タスク入力画面、削除の確認、Plus の各画面、オフライン、Plus 購入後 |
| 広告の種類 | 非パーソナライズ広告のみ（`npa`）。トラッキング許可（ATT）は求めない。内容は General に制限 |
| 現在の ID | AdMob の Fire Task（iOS）と Fire Task iOS Bottom Banner は登録済み。`ios/App/App/Info.plist` の `GADApplicationIdentifier` と `FireTaskBannerUnitID` に設定。Debug とシミュレータはテスト広告に限定。ストアへのリンクと AdMob の審査は公開後に実施 |
| 同意画面 | AdMob の「プライバシーとメッセージ」で地域別のメッセージを設定する。実機 Release では [Google UMP](https://developers.google.com/admob/ios/privacy) の確認後にリクエストする。必要な地域では「設定」→「広告のプライバシー設定」で選択を見直せる |
| app-ads.txt | [販売者情報](https://sumples-fire.vercel.app/app-ads.txt)を `public/app-ads.txt` に設定済み。[AdMob の案内](https://support.google.com/admob/answer/9363762?hl=ja) に従い公開後にストアとのリンクとクロール結果を確認する |

[Apple の年齢制限の定義](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/)

## In-App Purchase の登録情報

| 項目 | 入力内容 |
| --- | --- |
| 種類 | Non-Consumable（非消耗型） |
| Product ID | com.sunpotflower.sumplesfire.plus |
| 管理用参照名 | Fire Task Plus Lifetime Unlock |
| 日本語の表示名 | Fire Task Plus |
| 日本語の説明 | 22種の炎、焚き火セット、月別・年間ふりかえり、広告なしを買い切りで。 |
| 価格・配信先 | 基準ストア・初期配信先は日本。800円 |
| ファミリー共有 | オフ（現行設計） |
| 審査用画像 | 購入画面と価格が見える画像を作成済み。App Store Connect への添付待ち |
| 審査メモ | 下記の購入方法と広告削除の説明を商品側にも反映する |

### 商品の審査メモ

    Open 設定 (Settings) and tap くわしく見る under Fire Task Plus. Scroll to the one-time purchase button. The price comes from StoreKit. Tap 購入を復元 to restore a previous purchase.
    Fire Task Plus is a non-consumable unlock for flame styles, saved campfire scenes and sound mixes, and monthly and yearly reviews. It also removes the free version’s banner ad. There is no subscription or separate sign-in.

前回確認済みの明示的な App ID、Paid Apps 契約、税務、銀行情報が現在も有効か確認します。初回の非消耗型商品は、アプリのバージョンと同じ審査提出に含めます。[Fire Task Plus の商品設定](https://appstoreconnect.apple.com/apps/6840262464/distribution/iaps/6840262963)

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
    The purchase unlocks flame selection, favorites and shuffle, saved scene audio mixes, campfire presets and four custom slots, and reviews of completion records on the device, and removes the banner ad. Restore Purchase restores the Plus entitlement. Task records are stored on the device.

    Ads
    The free version shows one Google AdMob banner at the bottom of the screen. It is hidden during the Fire animation, while writing a task and on Plus screens, and removed after purchasing Plus. Only non-personalized ads are requested. The app does not request App Tracking Transparency permission. To report an inappropriate or age-inappropriate ad, open 設定 and select 不適切な広告を報告. Where applicable, the Google consent choices are available under 広告のプライバシー設定.

## スクリーンショット

2026年12月31日にビルド 4 の掲載画像を 2 サイズ、各 6 枚撮り直しました。どちらも iPhone シミュレータの画面を記録した透過なしの PNG です。ホーム画面は優先度別の件数と追加ボタンの重なりを修正した後に再撮影しました。撮影時はテスト広告を非表示にしています。同じ構成の小さい画面には Apple の自動縮小を使えます。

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

商品審査には、ローカル StoreKit の日本向け価格「¥800でPlusを購入」と「購入を復元」が見える [iap-review.png](app-store-screenshots/1.1/iap-review.png) を App Review Screenshot に添付します。1320 × 2868 px の透過なし PNG です。

[Apple のスクリーンショット仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)

## App Store Connect で確認する項目

1. AdMob にアプリを登録し、本番のアプリ ID と広告ユニット ID、app-ads.txt を設定する。iOS を再同期し、Archive に対して `npm run check:app-store -- <path.xcarchive>` を実行する。
2. App Privacy の回答を広告ありの内容に変更して公開する。年齢制限の「広告」を「はい」にする。Plus の商品説明に「広告なし」を足す。
3. 権利者名、コンテンツ配信権、Apple 審査担当者向けの連絡先を入力する。公開用の問い合わせ先と各 URL、日本語の説明、プロモーションテキスト、審査メモを更新する。
4. 掲載用 iPhone 画像と Fire Task Plus の商品審査用画像を添付する。
5. 配布署名と Xcode Organizer の検証を行い、ビルドをアップロードする。実機で Sandbox の価格、購入、復元を確認する。
6. アプリのバージョンと初回の Fire Task Plus 商品を同じ審査提出に追加する。

[Apple の App Review 提出手順](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/)
