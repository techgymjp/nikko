#!/bin/sh
# 同梱フォントを、ゲームで使う文字だけに絞って作り直す(js/i18n.js の文言を変えたら実行)。要 pip install fonttools brotli
set -e; cd "$(dirname "$0")/.."; T=$(mktemp -d); B=https://raw.githubusercontent.com/google/fonts/main/ofl
curl -sfL $B/yujiboku/YujiBoku-Regular.ttf -o $T/a.ttf; curl -sfL $B/zenkakugothicnew/ZenKakuGothicNew-Medium.ttf -o $T/b.ttf; curl -sfL $B/zenkakugothicnew/ZenKakuGothicNew-Bold.ttf -o $T/c.ttf
curl -sfL $B/yujiboku/OFL.txt -o fonts/OFL-YujiBoku.txt; curl -sfL $B/zenkakugothicnew/OFL.txt -o fonts/OFL-ZenKakuGothicNew.txt
sub() { python3 -m fontTools.subset "$1" --text-file=js/i18n.js --unicodes=U+20-7E,U+A0-FF,U+3000-30FF --layout-features='*' --flavor=woff2 --output-file="$2"; }
sub $T/a.ttf fonts/yuji-boku.woff2; sub $T/b.ttf fonts/zen-kaku-500.woff2; sub $T/c.ttf fonts/zen-kaku-700.woff2; ls -la fonts
