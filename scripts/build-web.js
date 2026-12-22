// アプリと Web に使うファイルを www/ にまとめる。アプリ用は --app を付ける
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
for (const item of ['index.html', 'style.css', 'js', 'vendor', 'fonts']) fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
// Google Play 用のビルドでは本番の広告を使う
const mode = process.env.ADMOB_MODE === 'production' ? 'production' : 'test';
fs.writeFileSync(path.join(out, 'js', 'ads-config.js'), `// ビルド時に生成\nwindow.AD_MODE = '${mode}';\n`);
// 遊び方ページに出すバージョン(CI では VERSION_NAME / VERSION_CODE を使う)
const version = process.env.VERSION_CODE ? `v${process.env.VERSION_NAME || require('../package.json').version} (build ${process.env.VERSION_CODE})` : 'dev';
fs.writeFileSync(path.join(out, 'js', 'build-info.js'), `// ビルド時に生成\nwindow.APP_VERSION = '${version}';\n`);
// アプリには Web 版だけの要素(キーボードの説明、Google Play へのリンク、テスト用の入口)を入れない。目印のある行を取り除く
const app = process.argv.includes('--app');
if (app) for (const [file, marker] of [['index.html', 'data-t="hKey"'], ['index.html', 'id="storeLink"'], ['js/game.js', '@web-only']]) {
  const f = path.join(out, file), lines = fs.readFileSync(f, 'utf8').split('\n'), kept = lines.filter(l => !l.includes(marker));
  if (kept.length === lines.length) throw new Error(`${marker} not found in ${file}`);
  fs.writeFileSync(f, kept.join('\n'));
}
console.log(`built www/ (${app ? 'app' : 'web'}, ads: ${mode}, version: ${version})`);
