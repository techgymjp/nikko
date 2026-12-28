## アイコン(2026-12-28 に差し替え。金色の月と写実的な鯉)
- 太い線のイラスト調のアイコン(2026-12-23 の絵)には戻さない。その絵の版の更新が、Google Play で「ターゲット ユーザーが正確ではない」として否認された(申告は 13 歳以上)。アイコンが子ども向けに見えたためと推測し、ユーザーがこの絵を選んで差し替えた。
- アイコン・スクリーンショット・説明文は、13 歳以上向けに見えるものにする。幼児向けに見える太い輪郭や、明るい単色の塗りは避ける。
- 作業を始める前に、既定ブランチの最新の状態を取り込む。古いブランチのアイコン画像で上書きしない。
- 元画像は `scripts/icon.js` が `assets/icon-only.png` と `assets/icon-background.png` に書き出し、`scripts/icons.py` が Android 用とストア用(`docs/store/play/icon-512.png`)を作る。アダプティブアイコンは背景に 1 枚絵を置き、前景 `icon-foreground.png` は透明のまま、monochrome は使わない。
- techgymjp/play-publisher の `store/icons-20261223/` にある nikko.png は否認された版の絵なので使わない。
- `scripts/store.js` のフィーチャーグラフィックは、昔のアイコンの背景と前景を重ねて作る仕組みのまま。いま実行すると絵が崩れるので、`docs/store/play/*/feature-graphic.png` は今あるものを使う。
