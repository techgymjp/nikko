# assets/ の元画像から、Android のアイコンと起動画面、ストア用アイコンを作る(python3 scripts/icons.py)。要 Pillow
from PIL import Image, ImageDraw
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
A = lambda n: Image.open(f'assets/{n}.png').convert('RGBA')
res = 'android/app/src/main/res/'
only, bg, fg, sp = A('icon-only'), A('icon-background'), A('icon-foreground'), A('splash')
for d, k in dict(ldpi=.75, mdpi=1, hdpi=1.5, xhdpi=2, xxhdpi=3, xxxhdpi=4).items():
    p = f'{res}mipmap-{d}/'; os.makedirs(p, exist_ok=True); n, m = round(48 * k), round(108 * k)
    only.resize((n, n), Image.LANCZOS).save(p + 'ic_launcher.png')
    mask = Image.new('L', (n * 4, n * 4)); ImageDraw.Draw(mask).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255)
    r = only.resize((n, n), Image.LANCZOS); r.putalpha(mask.resize((n, n), Image.LANCZOS)); r.save(p + 'ic_launcher_round.png')
    bg.resize((m, m), Image.LANCZOS).save(p + 'ic_launcher_background.png'); fg.resize((m, m), Image.LANCZOS).save(p + 'ic_launcher_foreground.png')
for d, (w, h) in dict(ldpi=(240, 320), mdpi=(320, 480), hdpi=(480, 800), xhdpi=(720, 1280), xxhdpi=(960, 1600), xxxhdpi=(1280, 1920)).items():
    p = f'{res}drawable-port-{d}/'; os.makedirs(p, exist_ok=True); s = h; im = sp.resize((s, s), Image.LANCZOS); x = (s - w) // 2
    im.crop((x, 0, x + w, h)).convert('RGB').save(p + 'splash.png')
sp.resize((960, 960), Image.LANCZOS).crop((240, 0, 720, 960)).convert('RGB').save(res + 'drawable/splash.png')
os.makedirs('docs/store/play', exist_ok=True); only.convert('RGB').resize((512, 512), Image.LANCZOS).save('docs/store/play/icon-512.png')
