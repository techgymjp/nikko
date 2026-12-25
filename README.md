# 鯉の華厳の滝登り

日光・華厳の滝を3Dで再現した、鯉の滝登りゲームです。落差97m・幅7mの比率のまま、滝壺から落ち口までのタイムを競います。

遊ぶ: https://techgymjp.github.io/nikko/

## 遊び方

| 操作 | ボタン | キーボード |
| --- | --- | --- |
| 横へ動く | 左・右 | ← → / A D |
| 登る | 上がる | ↑ / W / スペース |

- 滝の中に**目に見えない上昇気流**があります。中にいる間は、スタミナが0でも沈みません。
- 「上がる」を押し続けると加速しますが、スタミナが急に減ります。気流の外では沈み続けるほど速くなり、力尽きて1.5秒以内に気流へ戻れないと滝壺へ落ちて終わりです。
- 気流の中で手を離すとスタミナが戻ります。湯波でも回復し、湯波は気流の中に浮かんでいます。湯波は15mから10mおき、宝珠は10mおきと95mに必ずあり、高さの目安になります。
- 宝珠を集めた数で、登り切ったときの龍の色が変わります。

## 構成

ビルド不要の静的サイトです。`index.html` を開けば動きます。

- `js/sim.js` ルールと難易度(`TUNE` の数値で調整)
- `js/textures.js` 岩・葉・樹皮・うろこの質感(すべて計算で生成)
- `js/world.js` 地形・滝・湖・季節 / `js/creatures.js` 鯉と龍 / `js/game.js` 画面と操作 / `js/audio.js` 合成音(ページを開いたときに全部作る)
- `js/i18n.js` 20言語の文言
- `tools/balance.js` 難易度の目安を測るボット(`node tools/balance.js 300`)

シェアには Web 版の URL(https://techgymjp.github.io/nikko/)と `#techgym` が付きます(Web・アプリ共通、`js/game.js` の `SHARE_URL`)。SNS のカード画像は `docs/og.jpg` で、`node scripts/og.js` で作り直せます。

自己ベストは遊んだ端末のブラウザに保存されます。中禅寺湖と男体山の位置は、見栄えのため実際より近づけています。

## Android 版

[Capacitor](https://capacitorjs.com/) でゲームのファイルをアプリに同梱しています。アプリ ID は `jp.techgym.nikko` です(Google Play に一度公開すると変えられません)。

動作確認用 APK: https://github.com/techgymjp/nikko/releases/latest/download/koi-kegon.apk

<img src="docs/apk-qr.png" alt="APK のダウンロードページの QR コード" width="180">

- 縦画面固定・全画面表示。プレイ中は画面が暗くなりません。
- Google Play へのリンク(`#storeLink`)は Web 版のタイトル画面だけに出します。アプリ用のビルドでは要素ごと取り除きます。
- 戻るボタン: プレイ中は休憩、トップと結果ではアプリを終了します。別のアプリに切り替えると休憩になり、音も止まります。
- バージョン、プライバシーポリシー、広告の設定(同意が必要な地域だけ)は遊び方ページの下にあります。

### 広告(アプリだけ。Web 版には出ません)

| 種類 | 出るとき |
| --- | --- |
| バナー | トップ・遊び方・休憩・結果の画面下。プレイ中は出しません |
| 全画面 | 開始、休憩からの再開、もう一度登る、トップへ戻る のたび |
| リワード | 滝壺に落ちたとき。最後まで見ると、いちばん高く登った気流から同じコースで再開(1回の挑戦で3回まで)。復活した回数は結果とシェア文に出て、自己ベストには残りません |

- 広告ユニット ID は `js/ads.js` の `production`、アプリ ID は `android/app/src/main/res/values/strings.xml` の `admob_app_id` に入れます。ユニット ID が空の種類は、本番ビルドでは出ません。
- Release の APK は常に Google のテスト広告です。Google Play 用の .aab だけ本番の広告になります。**本番の広告は自分でタップしないでください。**

### ビルド

`main` に push すると GitHub Actions(`.github/workflows/android.yml`)が APK を作り、Release `android-latest` に載せます。手元で作る場合は `npm ci` のあと `npm run android:sync`、`npm run android:open`。

次の Secrets を登録すると、署名済みの .aab(Actions の成果物 `koi-kegon-release-aab`)も作ります: `ANDROID_KEYSTORE_BASE64` / `ANDROID_KEYSTORE_PASSWORD` / `ANDROID_KEY_ALIAS` / `ANDROID_KEY_PASSWORD`

- `scripts/fonts.sh` 同梱フォントを文言に合わせて作り直す
- `scripts/icon.js` → `scripts/icons.py` アイコンと起動画面、`scripts/store.js` ストア用画像(20言語)
- ストアの文章は `docs/store/listings/source.json` を直して `node scripts/listings.js`(`listings.json` と `docs/store/release-notes.json` ができる)
- Google Play への登録と申請は techgymjp/play-publisher の Actions で行う(`app` は `nikko`)

## ライセンス

著作権は TECH GYM K.K. にあります。閲覧のための公開です。くわしくは [LICENSE](LICENSE) を見てください。3D描画は [three.js](https://threejs.org/) r160(MIT)、書体は Yuji Boku と Zen Kaku Gothic New(SIL OFL 1.1)です。
