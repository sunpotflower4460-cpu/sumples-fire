# Fire Task 1.1 の App Store 提出情報

Fire Task Plus を含む iPhone 版の提出情報です。App Store Connect に iOS 版 1.1 と買い切り商品を登録し、日本語の掲載文、サポート URL、App Review メモを保存しました。どちらも提出準備中です。[iOS 版 1.1 の下書き](https://appstoreconnect.apple.com/apps/6840262464/distribution/ios/version/inflight)

更新日 2026年12月10日

> **広告を追加しました（未提出）。** 無料版の画面下部に Google AdMob のバナーを 1 つ表示し、Plus で消えます。下の「広告」「App Privacy」「年齢制限」を App Store Connect に反映してから提出してください。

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

### アップデートの内容

すでに App Store で旧版を配信している場合に入力します。

> 買い切りの Fire Task Plus を追加しました。炎の選択やシャッフル、景色と環境音を組み合わせた焚き火セット、月別と年間のふりかえりを使えます。設定から購入前に試すことができます。

[Apple の掲載情報と文字数の仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information)

## 公開 URL とプライバシー

| 項目 | URL |
| --- | --- |
| プライバシーポリシー | https://sumples-fire.vercel.app/privacy.html |
| サポート | https://sumples-fire.vercel.app/support.html |

広告を説明するプライバシーポリシーとサポートページは、`main` にマージすると Vercel で公開されます。**App Store Connect の App Privacy は「データの収集なし」で保存済みのため、下の内容への変更が必要です。**

| App Privacy | 入力案と根拠 |
| --- | --- |
| データの収集 | あり（広告 SDK による）。タスク、完了履歴、設定は端末内に保存し、送信しない |
| 収集するデータ | Google Mobile Ads SDK 13.11 のプライバシーマニフェストと [Google の申告ガイド](https://developers.google.com/admob/ios/privacy/data-disclosure) による。下表のとおり |
| トラッキング | 要判断（下記）。アプリはトラッキング許可を求めず、非パーソナライズ広告のみを要求する |
| 購入 | Apple の StoreKit が処理。アプリは端末上で商品情報と検証済みの利用権を扱う。入力したタスク、Apple Account の認証情報、支払い情報を開発者へ送信する実装はない |
| 購入 | Apple の StoreKit が処理。アプリは端末上で商品情報と検証済みの利用権を扱う。入力したタスク、Apple Account の認証情報、支払い情報を開発者へ送信する実装はない |
| 輸出コンプライアンス | Info.plist の ITSAppUsesNonExemptEncryption は false。アプリ独自の暗号実装はなく、StoreKit など OS 標準機能を使用 |

SDK のマニフェストが申告しているデータ（用途はいずれも「サードパーティ広告」「デベロッパの広告」「アナリティクス」の範囲）:

| データ | ユーザーに関連付け | トラッキング |
| --- | --- | --- |
| おおよその位置情報 | はい | いいえ |
| デバイス ID | はい | **はい（マニフェスト上）** |
| 広告データ | はい | いいえ |
| 製品の操作 | はい | いいえ |
| パフォーマンスデータ | いいえ | いいえ |
| その他の診断データ | いいえ | いいえ |
| クラッシュデータ（アナリティクスのみ） | いいえ | いいえ |

デバイス ID の「トラッキング」は、広告識別子（IDFA）を使う場合を想定した申告です。このアプリは許可を求めないため IDFA は取得されませんが、申告をマニフェストに合わせて「はい」とするか、「いいえ」とするかは App Store Connect の所有者が判断してください。「はい」にすると、App Store の表示が「ユーザーのトラッキングに使用されるデータ」となり、Apple の規約上トラッキング許可の確認画面が必要になる点に注意してください。迷う場合は「はい」にせず、審査メモで「非パーソナライズ広告のみ、ATT 未使用」と説明する方法もあります。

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
| 現在の ID | **Google のテスト用 ID**（テスト広告しか出ない）。提出前に、AdMob で作成した本番のアプリ ID を `ios/App/App/Info.plist` の `GADApplicationIdentifier` に、バナーの広告ユニット ID を `src/ads/adConfig.ts` に入れる |
| 同意画面 | 日本のみの配信のため、EU・英国向けの同意画面（UMP）は表示しない。配信国を広げる場合は対応が必要 |
| app-ads.txt | AdMob の指示に従い、開発者サイト（App Store Connect のマーケティング URL のドメイン）に置く |

[Apple の年齢制限の定義](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/)

## In-App Purchase の登録情報

| 項目 | 入力内容 |
| --- | --- |
| 種類 | Non-Consumable（非消耗型） |
| Product ID | com.sunpotflower.sumplesfire.plus |
| 管理用参照名 | Fire Task Plus Lifetime Unlock |
| 日本語の表示名 | Fire Task Plus |
| 日本語の説明 | 22種の炎、焚き火セット、月別・年間ふりかえり、広告なしを買い切りで。（35 文字。保存済みの説明からの変更が必要） |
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
    The purchase unlocks flame selection, favorites and shuffle, saved scene audio mixes, campfire presets and four custom slots, and reviews of completion records on the device, and removes the banner ad. Restore Purchase restores the Plus entitlement. Task records are stored on the device.

    Ads
    The free version shows one Google AdMob banner at the bottom of the screen. It is hidden during the Fire animation, while writing a task and on Plus screens, and removed after purchasing Plus. Only non-personalized ads are requested; the app does not request App Tracking Transparency permission.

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

1. AdMob にアプリを登録し、本番のアプリ ID と広告ユニット ID をアプリに入れてビルドし直す（テスト用 ID のままでは収益が出ない）。
2. App Privacy の回答を広告ありの内容に変更して公開する。年齢制限の「広告」を「はい」にする。Plus の商品説明に「広告なし」を足す。
3. 権利者名、コンテンツ配信権、Apple 審査担当者向けの連絡先を入力する。
4. 掲載用 iPhone 画像と Fire Task Plus の商品審査用画像を添付する。
5. 配布署名と Xcode Organizer の検証を行い、ビルドをアップロードする。実機で Sandbox の価格、購入、復元を確認する。
6. アプリのバージョンと初回の Fire Task Plus 商品を同じ審査提出に追加する。

[Apple の App Review 提出手順](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/)
