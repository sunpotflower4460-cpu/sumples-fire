# Fire Task

やりたくないタスクを、終わったらFireして炭に変えるタスクアプリです。

iPhone アプリ（Capacitor）として App Store 配布を目指しています。Web 版は https://sumples-fire.vercel.app で公開しています。

## アプリ概要

Fire Task は、先延ばししていること、面倒なこと、やりたくないことを短く書いておき、終わったら `Fire` ボタンで燃やすタスクアプリです。

タスクは緊急度と重要度で自動分類され、燃やしたタスクは炭になり、炭ポイントとして残ります。

## Fire Task Plus v1.1

iPhone の無料版では広告を表示します。Fire Task Plus は日本向けに 800 円の買い切りで、購入後は広告が消えます。Plus では、22種類の炎を固定・お気に入り・全種類シャッフルで使えます。9種類の焚き火の景色と6種類の環境音を調整でき、炎・景色・音量をまとめて切り替える焚き火セットも使えます。ふりかえりは月別カレンダー、日別一覧、年間表示で確認できます。資料は [docs/plus/README.md](docs/plus/README.md) にあります。

「設定」のFire Task Plus欄と購入ボタンのすぐ上にある「紹介ページを見る」から、2種類の炎を並べて比較したり、操作動画を見たりできます。紹介はアプリに同梱され、購入前からオフラインで開けます。同じページのWeb版は `npm run build:guide` で `build/plus-guide` に出力します。

## 主な機能

- 燃やしたいタスクの追加
- 緊急度 / 重要度の設定
- 緊急度重要度マトリクスによる自動分類
- 自動並び替え
- 最初の一歩の記録
- タスクの重さ選択
- Fireボタンで燃焼中演出を挟んで燃焼済みにする
- Web Audio APIによるFire SE
- 炭ポイントの加算
- 炭履歴の表示
- 未燃焼 / 今日やる / 燃焼済みの絞り込み
- 削除前の確認
- 保存 / 燃焼 / 削除のフィードバック
- 端末内保存（iOS: UserDefaults / Web: localStorage）
- スマホ対応UI

## Phase 15: Fireコンセプト導入

- メモ帳アプリからFireタスクアプリへコンセプトを変更
- `burned`, `burnedAt`, `ashPoints`, `difficulty` をデータ構造に追加
- 既存メモは未燃焼タスクまたは燃焼済みタスクとして安全に読み込み
- `Fire` ボタンでタスクを燃焼済みに変更
- タスクの重さに応じて炭ポイントを付与
- 炭ポイント合計と燃やした履歴を表示

## Phase 16: 緊急度重要度マトリクスと燃焼アニメーション土台

- アプリ名を `Fire Task` に変更
- `urgency`, `importance`, `quadrant` をデータ構造に追加
- 緊急度と重要度から4象限を自動判定
- 未燃焼タスクをマトリクス順に自動並び替え
- ホームに4象限サマリーを表示
- カードに分類ラベルを表示
- Fireボタン押下時に短い燃焼中状態を挟む
- CSSベースの燃焼アニメーション土台を追加

## Phase 17: Fire SE

- 外部音源なしでWeb Audio APIによりSEを合成
- Fire操作時に着火音、パチパチ音、炭化音、報酬音を鳴らす
- iPhone/スマホ制約を考慮し、ユーザー操作起点のFireボタンから再生
- 音量は控えめにし、耳に痛くない短い音に調整
- APIキー、外部音源、外部通信は使わない

## UI/UX強化: 立体的な質感とアニメーションの追加

- タスクカード・ボタン・下部ナビ・下からのシートに3Dの傾き/奥行きを追加
- カード出現やシート表示を、紙が持ち上がるような立体的な動きに変更
- 背景にごく控えめな熾火の粒子アニメーションを追加
- 炎アイコンにゆらぎ、Fireボタンにアンバー色の光沢アニメーションを追加
- `prefers-reduced-motion` 設定時は、これらの演出をすべて静的な表示に戻す

## UI/UX強化: 指に追従するモーションと画面遷移

- カードとフォームの選択肢が、カーソル位置に合わせてリアルタイムに3D傾斜（光沢も追従）
- 今日 / 炭 / 設定 のタブ切り替えを、奥行きのあるクロスフェードに（スクロール位置は保持）
- 入力シートを指で下げると、その分だけ実際に動いて離すと戻る
- スクロール量に連動してヘッダーが引き締まり、熾火の背景が視差で動く
- ご褒美の瞬間だけ華やかに: 称号アップ、焚き火のステージアップ、連続日数の更新、炭ポイントのカウントアップ
- 燃焼演出は構造とタイミングを変えず、周辺減光と奥行きの仕上げのみ追加

### 同時に直したもの

- ヘッダー / タブバー / 追加ボタン / シートの背景が `position: relative` に上書きされ、画面に固定されていなかった問題を修正
- 追加ボタンの「＋」アイコンが「−」に見えていた問題を修正（擬似要素の衝突）

## UI/UX強化: 見やすさ・わかりやすさの磨き込み

- 大きな見出し（ホームの導入文、燃え尽き後のメッセージ、炭アーカイブの空表示、今日の火種の見出し）で、日本語の複合語やことばの途中で改行されていた問題を修正
  - 固定文言は自然な切れ目（読点など）で明示的に改行するように変更
  - タスクのタイトルなど内容が読めない見出しでは、行の長さを揃えようとして単語を分断する `text-wrap: balance` を外し、単語が分断されにくい標準の折り返しに変更
- 設定画面で「Fireサウンドを切り替えられます」という同じ内容が3箇所で繰り返されていたのを1箇所に整理
- 保存先の説明（この端末に保存されます）が2箇所に分かれていたのを整理し、サウンド設定欄には保存件数のみを残す形に変更
- タスクの初期値（優先度・重さ）を説明する文言が折りたたみの見出しと本文で二重に書かれていたのを、本文側は「自動判定ではない」という新しい情報だけに絞る形に整理

## 保存仕様

- タスク・炭の記録・連続日数・効果音設定は、すべてこの端末内に保存されます。アカウント登録は不要です
- iOS アプリでは UserDefaults（`@capacitor/preferences`）に保存します。WebView の localStorage は OS に回収されることがあるためです
- Web 版ではブラウザの localStorage に保存します
- 旧バージョン（iOS でも localStorage 保存だった版）のデータは、初回起動時に自動で移行します
- 保存データは `sumples-fire-seeds-v2` キーで管理し、旧キー `sumples-fire-seeds-v1` からの読み込みにも対応します
- 保存データが壊れている場合は安全に空の状態で起動します
- 保存に失敗した場合は、成功したように見せずに通知します

注意: アプリを削除すると、端末内の保存データも削除されます。

詳細は `docs/IOS_RELEASE.md` を参照してください。

## PWA / iOS化準備で追加したこと

- manifest.webmanifest を追加
- theme-color / apple-mobile-web-app 系メタ情報を追加
- viewport-fit=cover と safe-area 対応を追加
- App Store 用を含む PNG アイコンセットを追加（`public/icons/`）
- プライバシーポリシー公開ページを追加（`/privacy.html`）
- サポート公開ページを追加（`/support.html`）
- Capacitor / iOS化の次ステップ文書を追加
- App Store提出前チェックリストを追加
- PRテンプレートを追加
- lint / test / typecheck / build の品質ゲートを追加

## 使用技術

- Vite
- React
- TypeScript
- CSS
- Web Audio API
- Capacitor 8（iOS）
- localStorage / UserDefaults
- Playwright
- GitHub Actions
- Vercel
- ESLint
- Vitest

## ローカル起動

1. npm install
2. npm run dev

## 品質チェック

```bash
npm run lint
npm run test
npm run typecheck
npm run build
npm run test:e2e   # Playwright WebKit（初回は npx playwright install webkit）
```

GitHub Actions CI でも同じチェックを実行します。

## iOS アプリ

Fire Task 1.1 (4) の提出準備状況と未確認の項目は [iOS リリース手順](docs/IOS_RELEASE.md) にまとめています。既存の Bundle ID は `com.sunpotflower.sumplesfire` です。App Store Connect では登録済みのアプリと非消耗型商品を照合してください。

```bash
npm run ios:sync   # iOS 用ビルド（vite --mode capacitor）+ cap sync
npm run ios:open   # Xcode で開く
npm run check:app-store -- /path/to/FireTask.xcarchive  # 実機向け Archive の検査
```

- `docs/IOS_RELEASE.md` — ビルド手順、設定の根拠、Privacy Manifest、提出までの手順
- `docs/APP_STORE_SUBMISSION.md` — App Store Connect に入力する情報
- `docs/RELEASE_MANUAL_TEST.md` — 実機での確認チェックリスト

## Vercel設定

- Framework Preset: Vite
- Build Command: npm run build
- Output Directory: dist

## 手動ゲート

以下は勝手に進めません。

- Apple Developer Program へのログイン
- Bundle ID作成
- 証明書 / 署名設定
- 配布用の署名付き Xcode Archive
- TestFlightアップロード
- App Store Connectでの新規アプリ作成
- App Store審査提出

詳しくは `docs/IOS_RELEASE.md` を参照してください。

## 安全方針

タスクと設定は端末内に保存します。アプリへのアカウント登録は不要です。iPhone 版のタスク管理と炭の記録はオフラインで使えます。

Fire Task Plus の価格取得、買い切り購入、復元は Apple の StoreKit が処理します。iPhone の無料版は Google AdMob のバナー広告に対応しています。タスクや記録を広告 SDK に渡しません。広告の同意管理と外部送信については [プライバシーポリシー](public/privacy.html) に記載しています。開発時はテスト広告に限定し、配布前には本番 ID と公開サイトの app-ads.txt を照合してください。

## Phase

- Phase 0.5: 空リポジトリ初期化
- Phase 1: アプリの器を作成
- Phase 2: モック版として完成
- Phase 2.5: 保存とコンポーネント分割
- Phase 3: CI / Vercel準備
- Phase 4: PRレビューと安全確認
- Phase 5: App Store品質UI polish
- Phase 6: 体験の深さを追加
- Phase 7: 安心感と完成度を改善
- Phase 8: PWA / Capacitor前提の準備
- Phase 9: lint / test / PRテンプレート追加
- Phase 10: App Store提出前チェックリスト作成
- Phase 11: Mobile App Shell化
- Phase 12: Global Usability Polish
- Phase 13: App Store提出前 UI/UX自然化
- Phase 14: 起動タイトルと保存信頼性の強化
- Phase 15: Fireコンセプト導入
- Phase 16: 緊急度重要度マトリクスと燃焼アニメーション土台
- Phase 17: Web Audio APIによるFire SE

## 次の候補

- 実機確認・TestFlight・App Store 審査提出（`docs/IOS_RELEASE.md` の「提出までの手順」）
