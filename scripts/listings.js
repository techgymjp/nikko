// docs/store/listings/source.json とゲーム内の文言(js/i18n.js)から、Google Play の掲載文とリリースノートを作り、文字数を確かめる
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), d = path.join(root, 'docs/store/');
require('../js/i18n.js');
const src = JSON.parse(fs.readFileSync(d + 'listings/source.json', 'utf8')), out = {}, notes = {}; let bad = 0;
for (const c in src) {
  const s = src[c], L = KGI18n.LANGS[s.k], b = c === 'ja-JP' || c === 'zh-TW' ? '・' : '• ';
  const sec = (i, ...l) => `■ ${s.h[i]}\n` + l.map(x => b + x).join('\n');
  const full = [s.lead, sec(0, L.hUp, L.hRest), sec(1, L.s0b, L.hOut), sec(2, L.hAvoid), sec(3, s.goal, L.hOrb), sec(4, L.s1b, L.s2b, L.s3b), s.close].join('\n\n');
  out[c] = { title: s.title, short: s.short, full }; notes[c] = s.note;
  for (const [n, v, m] of [['title', s.title, 30], ['short', s.short, 80], ['full', full, 4000], ['note', s.note, 500]]) if ([...v].length > m || v.length > m) { bad++; console.log('長すぎ', c, n, v.length, '/', m); }
  if (s.c.length !== 6 || s.h.length !== 5) throw new Error(c);
}
fs.writeFileSync(d + 'listings/listings.json', JSON.stringify(out, null, 1) + '\n'); fs.writeFileSync(d + 'release-notes.json', JSON.stringify(notes, null, 1) + '\n');
console.log(Object.keys(out).length + ' 言語'); process.exit(bad ? 1 : 0);
