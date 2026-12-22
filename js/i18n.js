/* 20言語の文言。並びは KEYS の順(1行1項目)。{t}=タイム {n}=高さ・残り {o}=宝珠 */
{
const KEYS = 'title intro spring autumn winter start best high stamina orbs on off rest left right up s0 s0b s1 s1b s2 s2b s3 s3b tired tiredIn tiredOut surge surgeB pauseT resume home gold red blue rec fell remain again share copied noShare shWin shLose err'.split(' ');
const RAW = {
ja: ['日本語', `鯉の華厳の滝登り
滝の中には、*目に見えない上昇気流*があります。鯉が沈まなくなる場所を探し、そこで「上がる」。97メートル上の落ち口まで、何分何秒で行けるか。
新緑
紅葉
氷瀑
滝を登る
自己ベスト
これまでの最高
スタミナ
宝珠
音あり
音なし
休む
左
右
上がる
滝壺
沈まない場所が、上昇気流です
十二滝
岩の中ほどから、幾筋もの細い滝が湧き出す
柱状節理
溶岩が冷えて割れた、柱のような岩壁
落ち口
中禅寺湖の水が、ここから落ちる
力尽きた
気流の中なら落ちない。手を離して休め
落ちながらでも、気流に戻れば止まる
鉄砲水
真上から来る。横へよけろ
ひと休み
つづける
はじめに戻る
黄金の龍になった
紅の龍になった
蒼き龍になった
自己ベスト更新!
滝壺へ落ちた
落ち口まであと{n}m
もう一度登る
シェア
コピーしました。貼り付けてシェアできます
シェアできませんでした
日光・華厳の滝のてっぺんに{t}で到達!(宝珠{o}/10)このタイムを破れる?
高さ97mの華厳の滝を{n}mまで登って滝壺へ…。てっぺんまで行ける?
3Dを表示できません。WebGLが使えるブラウザで開いてください。`],
en: ['English', `Koi Climb: Kegon Falls
*Invisible updrafts* hide inside the waterfall. Find the spot where your koi stops sinking, then press Up. How fast can you reach the top, 97 metres above?
Spring
Autumn
Frozen
Climb the falls
Personal best
Highest so far
Stamina
Orbs
Sound on
Sound off
Pause
Left
Right
Up
The basin
Where you stop sinking, there is an updraft
The Twelve Falls
Thin cascades spring from the middle of the cliff
Columnar rock
Lava cooled and cracked into these pillars
The lip
Here the water of Lake Chuzenji begins its fall
Exhausted
The updraft is holding you. Let go and rest
Get back into an updraft and you will stop falling
Flash flood
It comes from straight above. Move aside
Paused
Continue
Back to start
You became a golden dragon
You became a crimson dragon
You became an azure dragon
New personal best!
You fell into the basin
{n} m short of the top
Climb again
Share
Copied. Paste it to share
Could not share
I reached the top of Kegon Falls in {t}! (Orbs {o}/10) Can you beat my time?
I climbed {n} m of the 97 m Kegon Falls, then fell. Can you reach the top?
3D is unavailable. Please use a browser that supports WebGL.`],
es: ['Español', `La carpa de Kegon
En la cascada se esconden *corrientes ascendentes invisibles*. Busca el punto donde la carpa deja de hundirse y pulsa Subir. ¿Cuánto tardarás en llegar a la cima, a 97 metros?
Primavera
Otoño
Hielo
Subir la cascada
Mejor marca
Máxima altura
Energía
Perlas
Con sonido
Sin sonido
Pausa
Izq.
Der.
Subir
La poza
Donde dejas de hundirte hay una corriente
Las Doce Cascadas
Finos saltos de agua brotan en mitad de la pared
Columnas de roca
La lava se enfrió y se agrietó en pilares
El borde
Aquí empieza a caer el agua del lago Chuzenji
Sin fuerzas
La corriente te sostiene. Suelta y descansa
Vuelve a una corriente y dejarás de caer
Crecida repentina
Viene de arriba. Apártate
Pausa
Continuar
Volver al inicio
Te has convertido en un dragón dorado
Te has convertido en un dragón carmesí
Te has convertido en un dragón azul
¡Nueva mejor marca!
Has caído a la poza
Faltaban {n} m para la cima
Subir otra vez
Compartir
Copiado. Pégalo para compartir
No se pudo compartir
¡Llegué a la cima de la cascada Kegon en {t}! (Perlas {o}/10) ¿Puedes superarlo?
Subí {n} m de los 97 m de la cascada Kegon y caí. ¿Llegarás a la cima?
No se puede mostrar el 3D. Usa un navegador compatible con WebGL.`],
pt: ['Português', `A carpa de Kegon
Há *correntes ascendentes invisíveis* na cachoeira. Encontre o ponto onde a carpa para de afundar e aperte Subir. Em quanto tempo você chega ao topo, 97 metros acima?
Primavera
Outono
Gelo
Subir a cachoeira
Melhor tempo
Maior altura
Energia
Pérolas
Com som
Sem som
Pausa
Esq.
Dir.
Subir
O poço
Onde você para de afundar há uma corrente
As Doze Quedas
Finas quedas brotam do meio do paredão
Colunas de rocha
A lava esfriou e rachou em pilares
A borda
Aqui a água do lago Chuzenji começa a cair
Sem forças
A corrente segura você. Solte e descanse
Volte a uma corrente e você para de cair
Enxurrada
Vem de cima. Desvie para o lado
Pausa
Continuar
Voltar ao início
Você virou um dragão dourado
Você virou um dragão carmesim
Você virou um dragão azul
Novo recorde pessoal!
Você caiu no poço
Faltaram {n} m para o topo
Subir de novo
Compartilhar
Copiado. Cole para compartilhar
Não foi possível compartilhar
Cheguei ao topo da cachoeira Kegon em {t}! (Pérolas {o}/10) Você consegue superar?
Subi {n} m dos 97 m da cachoeira Kegon e caí. Você chega ao topo?
Não é possível exibir o 3D. Use um navegador com suporte a WebGL.`],
de: ['Deutsch', `Koi am Kegon-Wasserfall
Im Wasserfall verbergen sich *unsichtbare Aufströmungen*. Finde die Stelle, an der dein Koi nicht mehr sinkt, und drücke Hoch. Wie schnell schaffst du die 97 Meter bis nach oben?
Frühling
Herbst
Eis
Wasserfall erklimmen
Bestzeit
Größte Höhe
Ausdauer
Perlen
Ton an
Ton aus
Pause
Links
Rechts
Hoch
Das Becken
Wo du nicht mehr sinkst, ist eine Aufströmung
Die Zwölf Fälle
Schmale Fälle entspringen mitten aus der Felswand
Felssäulen
Lava kühlte ab und zerbrach zu Säulen
Die Kante
Hier stürzt das Wasser des Chuzenji-Sees hinab
Erschöpft
Die Strömung trägt dich. Loslassen und ausruhen
Zurück in eine Aufströmung, dann fällst du nicht weiter
Sturzflut
Sie kommt von oben. Weich zur Seite aus
Pause
Weiter
Zum Anfang
Du bist ein goldener Drache geworden
Du bist ein purpurroter Drache geworden
Du bist ein blauer Drache geworden
Neuer Rekord!
Ins Becken gestürzt
Noch {n} m bis nach oben
Noch einmal
Teilen
Kopiert. Zum Teilen einfügen
Teilen nicht möglich
Ich war in {t} oben am Kegon-Wasserfall! (Perlen {o}/10) Schlägst du meine Zeit?
Ich kam am 97 m hohen Kegon-Wasserfall {n} m hoch, dann fiel ich. Schaffst du es nach oben?
3D kann nicht angezeigt werden. Bitte einen Browser mit WebGL verwenden.`],
fr: ['Français', `La carpe de Kegon
La cascade cache des *courants ascendants invisibles*. Trouvez l’endroit où la carpe cesse de couler, puis appuyez sur Monter. En combien de temps atteindrez-vous le sommet, 97 mètres plus haut ?
Printemps
Automne
Glace
Remonter la cascade
Record personnel
Plus haut atteint
Endurance
Perles
Son activé
Son coupé
Pause
Gauche
Droite
Monter
Le bassin
Là où vous ne coulez plus, il y a un courant
Les Douze Chutes
De fins filets jaillissent au milieu de la falaise
Colonnes de roche
La lave s’est fissurée en piliers en refroidissant
Le rebord
Ici l’eau du lac Chuzenji commence sa chute
À bout de forces
Le courant vous porte. Relâchez et reposez-vous
Rejoignez un courant pour arrêter la chute
Crue soudaine
Elle arrive d’en haut. Écartez-vous
Pause
Continuer
Retour au début
Vous êtes devenu un dragon d’or
Vous êtes devenu un dragon pourpre
Vous êtes devenu un dragon d’azur
Nouveau record !
Tombé dans le bassin
Encore {n} m jusqu’au sommet
Recommencer
Partager
Copié. Collez pour partager
Partage impossible
J’ai atteint le sommet de la cascade de Kegon en {t} ! (Perles {o}/10) Ferez-vous mieux ?
J’ai remonté {n} m des 97 m de la cascade de Kegon, puis je suis tombé. Atteindrez-vous le sommet ?
Affichage 3D impossible. Utilisez un navigateur compatible WebGL.`],
it: ['Italiano', `La carpa di Kegon
Nella cascata si nascondono *correnti ascensionali invisibili*. Trova il punto in cui la carpa smette di affondare e premi Su. In quanto tempo arriverai in cima, 97 metri più in alto?
Primavera
Autunno
Ghiaccio
Risali la cascata
Record personale
Altezza massima
Energia
Perle
Audio sì
Audio no
Pausa
Sinistra
Destra
Su
La pozza
Dove smetti di affondare c’è una corrente
Le Dodici Cascate
Sottili cascate sgorgano a metà della parete
Colonne di roccia
La lava si è raffreddata e spaccata in pilastri
Il ciglio
Qui l’acqua del lago Chuzenji comincia a cadere
Senza forze
La corrente ti sostiene. Lascia e riposa
Torna in una corrente e smetterai di cadere
Piena improvvisa
Arriva dall’alto. Spostati di lato
Pausa
Continua
Torna all’inizio
Sei diventato un drago dorato
Sei diventato un drago cremisi
Sei diventato un drago azzurro
Nuovo record personale!
Sei caduto nella pozza
Mancavano {n} m alla cima
Risali ancora
Condividi
Copiato. Incolla per condividere
Condivisione non riuscita
Ho raggiunto la cima della cascata Kegon in {t}! (Perle {o}/10) Sai fare di meglio?
Ho risalito {n} m dei 97 m della cascata Kegon, poi sono caduto. Arriverai in cima?
Impossibile mostrare il 3D. Usa un browser che supporti WebGL.`],
ko: ['한국어', `잉어의 게곤 폭포 오르기
폭포 속에는 *보이지 않는 상승 기류*가 있습니다. 잉어가 가라앉지 않는 곳을 찾아 ‘위로’를 누르세요. 97미터 위 꼭대기까지 몇 분 몇 초 만에 오를 수 있을까요?
신록
단풍
빙폭
폭포 오르기
최고 기록
최고 높이
스태미나
보주
소리 켬
소리 끔
쉬기
왼쪽
오른쪽
위로
폭호
가라앉지 않는 곳이 상승 기류입니다
열두 폭포
절벽 중턱에서 가느다란 폭포들이 솟아납니다
주상절리
용암이 식으며 갈라진 기둥 모양의 절벽
폭포 꼭대기
주젠지 호수의 물이 여기서 떨어집니다
힘이 다했다
기류 안에서는 떨어지지 않습니다. 손을 떼고 쉬세요
떨어지는 중에도 기류로 돌아가면 멈춥니다
급류
바로 위에서 옵니다. 옆으로 피하세요
잠시 쉬기
계속하기
처음으로
황금 용이 되었다
붉은 용이 되었다
푸른 용이 되었다
최고 기록 경신!
폭호로 떨어졌다
꼭대기까지 {n}m 남았습니다
다시 오르기
공유
복사했습니다. 붙여넣어 공유하세요
공유하지 못했습니다
닛코 게곤 폭포 꼭대기에 {t} 만에 도착! (보주 {o}/10) 이 기록을 깰 수 있나요?
97m 게곤 폭포를 {n}m까지 오르고 떨어졌습니다. 꼭대기까지 갈 수 있나요?
3D를 표시할 수 없습니다. WebGL을 지원하는 브라우저를 사용하세요.`],
'zh-Hant': ['繁體中文', `鯉魚躍華嚴瀑布
瀑布中藏著*看不見的上升氣流*。找到鯉魚不再下沉的位置,再按「上升」。你能用幾分幾秒登上97公尺高的瀑頂?
新綠
紅葉
冰瀑
挑戰瀑布
個人最佳
最高紀錄
體力
寶珠
有聲
靜音
休息
左
右
上升
瀑潭
不再下沉的地方,就是上升氣流
十二瀑
許多細長的瀑布從岩壁中段湧出
柱狀節理
熔岩冷卻裂開,形成柱狀岩壁
瀑頂
中禪寺湖的水從這裡落下
筋疲力盡
氣流會托住你,放開手休息
即使正在墜落,回到氣流中就會停下
山洪
從正上方來襲,往旁邊閃
休息一下
繼續
回到開頭
化為黃金之龍
化為赤紅之龍
化為蒼藍之龍
刷新個人最佳!
墜入瀑潭
距離瀑頂還有{n}公尺
再挑戰一次
分享
已複製,貼上即可分享
無法分享
我用{t}登上了日光華嚴瀑布的頂端!(寶珠{o}/10)你能打破這個時間嗎?
97公尺高的華嚴瀑布,我登到{n}公尺就墜落了。你能登頂嗎?
無法顯示3D。請使用支援WebGL的瀏覽器。`],
id: ['Bahasa Indonesia', `Koi Air Terjun Kegon
Ada *arus naik tak terlihat* di dalam air terjun. Temukan tempat ikan koi berhenti tenggelam, lalu tekan Naik. Secepat apa kamu mencapai puncak, 97 meter di atas?
Musim semi
Musim gugur
Beku
Panjat air terjun
Rekor pribadi
Tertinggi
Stamina
Mutiara
Suara nyala
Suara mati
Jeda
Kiri
Kanan
Naik
Kolam bawah
Tempat kamu berhenti tenggelam adalah arus naik
Dua Belas Air Terjun
Air terjun tipis memancar dari tengah tebing
Tiang batuan
Lava mendingin dan retak menjadi pilar
Bibir air terjun
Di sini air Danau Chuzenji mulai jatuh
Kehabisan tenaga
Arus menahanmu. Lepaskan dan istirahat
Kembali ke arus naik agar berhenti jatuh
Banjir bandang
Datang dari atas. Menghindar ke samping
Jeda
Lanjutkan
Kembali ke awal
Kamu menjadi naga emas
Kamu menjadi naga merah
Kamu menjadi naga biru
Rekor pribadi baru!
Jatuh ke kolam
Kurang {n} m lagi ke puncak
Panjat lagi
Bagikan
Tersalin. Tempel untuk membagikan
Gagal membagikan
Aku mencapai puncak Air Terjun Kegon dalam {t}! (Mutiara {o}/10) Bisa lebih cepat?
Aku memanjat {n} m dari 97 m Air Terjun Kegon, lalu jatuh. Bisakah kamu sampai puncak?
3D tidak dapat ditampilkan. Gunakan browser yang mendukung WebGL.`],
ru: ['Русский', `Карп и водопад Кэгон
В водопаде скрыты *невидимые восходящие потоки*. Найдите место, где карп перестаёт тонуть, и жмите «Вверх». За сколько вы подниметесь на вершину, на 97 метров?
Весна
Осень
Лёд
Подняться
Личный рекорд
Лучшая высота
Силы
Жемчуг
Звук вкл.
Звук выкл.
Пауза
Влево
Вправо
Вверх
Чаша водопада
Где вы не тонете, там восходящий поток
Двенадцать водопадов
Тонкие струи бьют из середины скалы
Каменные столбы
Лава остыла и растрескалась на колонны
Кромка
Отсюда падает вода озера Тюдзендзи
Силы кончились
Поток держит вас. Отпустите и отдохните
Вернитесь в поток, и падение прекратится
Паводок
Он идёт сверху. Уходите в сторону
Пауза
Продолжить
В начало
Карп стал золотым драконом
Карп стал алым драконом
Карп стал лазурным драконом
Новый личный рекорд!
Падение в чашу
До вершины оставалось {n} м
Ещё раз
Поделиться
Скопировано. Вставьте, чтобы поделиться
Не удалось поделиться
Вершина водопада Кэгон за {t}! (Жемчуг {o}/10) Сможете быстрее?
Высота водопада Кэгон 97 м. Мой результат: {n} м и падение. Доберётесь до вершины?
Не удаётся показать 3D. Откройте игру в браузере с поддержкой WebGL.`],
vi: ['Tiếng Việt', `Cá chép vượt thác Kegon
Trong thác có những *luồng nước nâng vô hình*. Hãy tìm nơi cá chép ngừng chìm rồi nhấn Lên. Bạn mất bao lâu để lên tới đỉnh, cao 97 mét?
Mùa xuân
Mùa thu
Thác băng
Vượt thác
Kỷ lục cá nhân
Cao nhất
Thể lực
Ngọc
Bật tiếng
Tắt tiếng
Nghỉ
Trái
Phải
Lên
Hồ chân thác
Nơi bạn ngừng chìm chính là luồng nâng
Mười hai thác
Nhiều dòng thác mảnh tuôn ra từ giữa vách đá
Cột đá
Dung nham nguội và nứt thành những cột đá
Miệng thác
Nước hồ Chuzenji bắt đầu đổ xuống từ đây
Kiệt sức
Luồng nước đang nâng bạn. Thả tay và nghỉ
Trở lại luồng nâng thì sẽ ngừng rơi
Lũ quét
Lũ từ ngay phía trên. Hãy tránh sang bên
Tạm nghỉ
Tiếp tục
Về đầu
Bạn đã hóa rồng vàng
Bạn đã hóa rồng đỏ
Bạn đã hóa rồng xanh
Kỷ lục cá nhân mới!
Rơi xuống hồ
Còn {n} m nữa là tới đỉnh
Vượt lại
Chia sẻ
Đã sao chép. Dán để chia sẻ
Không thể chia sẻ
Tôi đã lên đỉnh thác Kegon trong {t}! (Ngọc {o}/10) Bạn có nhanh hơn không?
Tôi leo được {n} m trên thác Kegon cao 97 m rồi rơi. Bạn lên tới đỉnh được không?
Không thể hiển thị 3D. Hãy dùng trình duyệt hỗ trợ WebGL.`],
tr: ['Türkçe', `Koi Kegon Şelalesi’nde
Şelalenin içinde *görünmez yükselen akıntılar* var. Koinin batmadığı yeri bul ve Yukarı’ya bas. 97 metre yukarıdaki tepeye ne kadar sürede çıkarsın?
İlkbahar
Sonbahar
Buz
Şelaleye tırman
Kişisel rekor
En yüksek
Güç
İnci
Ses açık
Ses kapalı
Mola
Sol
Sağ
Yukarı
Şelale havuzu
Batmadığın yerde yükselen akıntı vardır
On İki Şelale
Kayalığın ortasından ince şelaleler fışkırır
Kaya sütunları
Lav soğuyup çatlayarak sütunlara dönüştü
Şelalenin ağzı
Chuzenji Gölü’nün suyu buradan dökülür
Gücün tükendi
Akıntı seni tutuyor. Bırak ve dinlen
Bir akıntıya dönersen düşüşün durur
Ani sel
Tam yukarıdan geliyor. Yana kaç
Mola
Devam et
Başa dön
Altın ejderha oldun
Kızıl ejderha oldun
Mavi ejderha oldun
Yeni kişisel rekor!
Havuza düştün
Tepeye {n} m kalmıştı
Yeniden tırman
Paylaş
Kopyalandı. Paylaşmak için yapıştır
Paylaşılamadı
Kegon Şelalesi’nin tepesine {t} sürede çıktım! (İnci {o}/10) Geçebilir misin?
97 m’lik Kegon Şelalesi’nde {n} m tırmanıp düştüm. Sen tepeye çıkabilir misin?
3B görüntülenemiyor. WebGL destekleyen bir tarayıcı kullan.`],
th: ['ไทย', `ปลาคาร์ปพิชิตน้ำตกเคกอน
ในน้ำตกมี*กระแสน้ำพุ่งขึ้นที่มองไม่เห็น* หาจุดที่ปลาคาร์ปหยุดจม แล้วกด “ขึ้น” คุณจะไปถึงยอดน้ำตกสูง 97 เมตรได้ในเวลาเท่าไร
ใบไม้ผลิ
ใบไม้ร่วง
น้ำแข็ง
ปีนน้ำตก
สถิติส่วนตัว
สูงที่สุด
พลัง
ลูกแก้ว
เปิดเสียง
ปิดเสียง
พัก
ซ้าย
ขวา
ขึ้น
แอ่งน้ำตก
จุดที่ไม่จมคือกระแสน้ำพุ่งขึ้น
น้ำตกสิบสองสาย
น้ำตกสายเล็กพุ่งออกจากกลางหน้าผา
เสาหิน
ลาวาเย็นตัวและแตกเป็นแท่งเสา
ปากน้ำตก
น้ำจากทะเลสาบชูเซ็นจิตกลงมาจากตรงนี้
หมดแรง
กระแสน้ำพยุงคุณอยู่ ปล่อยมือแล้วพัก
กลับเข้ากระแสน้ำได้ก็จะหยุดตก
น้ำป่า
มาจากด้านบนตรง ๆ หลบไปด้านข้าง
พักก่อน
เล่นต่อ
กลับหน้าแรก
กลายเป็นมังกรทอง
กลายเป็นมังกรแดง
กลายเป็นมังกรฟ้า
ทำลายสถิติส่วนตัว!
ตกลงไปในแอ่ง
เหลืออีก {n} ม. ถึงยอด
ปีนอีกครั้ง
แชร์
คัดลอกแล้ว วางเพื่อแชร์ได้เลย
แชร์ไม่สำเร็จ
ฉันขึ้นถึงยอดน้ำตกเคกอนใน {t}! (ลูกแก้ว {o}/10) คุณทำได้เร็วกว่านี้ไหม
ฉันปีนน้ำตกเคกอนสูง 97 ม. ได้ {n} ม. แล้วตกลงมา คุณจะไปถึงยอดได้ไหม
แสดงภาพ 3 มิติไม่ได้ โปรดใช้เบราว์เซอร์ที่รองรับ WebGL`],
ar: ['العربية', `كوي وشلال كيغون
في الشلال *تيارات صاعدة غير مرئية*. ابحث عن الموضع الذي تتوقف فيه السمكة عن الغرق، ثم اضغط «صعود». كم ستستغرق لبلوغ القمة على ارتفاع 97 مترًا؟
الربيع
الخريف
الجليد
تسلّق الشلال
أفضل وقت
أعلى ارتفاع
الطاقة
اللآلئ
الصوت يعمل
الصوت مغلق
استراحة
يسار
يمين
صعود
حوض الشلال
حيث لا تغرق يوجد تيار صاعد
الشلالات الاثنا عشر
شلالات رفيعة تنبع من منتصف الجرف
أعمدة صخرية
بردت الحمم وتشققت على شكل أعمدة
حافة الشلال
من هنا تسقط مياه بحيرة تشوزنجي
نفدت القوة
التيار يحملك. ارفع يدك واسترح
عد إلى التيار الصاعد ليتوقف السقوط
سيل جارف
يأتي من الأعلى مباشرة. ابتعد جانبًا
استراحة
متابعة
العودة إلى البداية
أصبحت تنينًا ذهبيًا
أصبحت تنينًا قرمزيًا
أصبحت تنينًا أزرق
رقم شخصي جديد!
سقطت في الحوض
بقي {n} م للوصول إلى القمة
تسلّق مرة أخرى
مشاركة
تم النسخ. الصقه للمشاركة
تعذّرت المشاركة
بلغتُ قمة شلال كيغون في {t}! (اللآلئ {o}/10) هل يمكنك التفوق على وقتي؟
تسلقتُ {n} م من شلال كيغون البالغ 97 م ثم سقطت. هل تصل إلى القمة؟
تعذّر عرض الرسوم ثلاثية الأبعاد. استخدم متصفحًا يدعم WebGL.`],
hi: ['हिन्दी', `कोई मछली और केगोन झरना
झरने में *अदृश्य ऊपर उठती धाराएँ* हैं। वह जगह खोजें जहाँ मछली डूबना बंद कर दे, फिर “ऊपर” दबाएँ। 97 मीटर ऊँची चोटी तक आप कितने समय में पहुँचेंगे?
वसंत
पतझड़
बर्फ़
झरना चढ़ें
सर्वश्रेष्ठ समय
सबसे ऊँचा
ताक़त
मोती
आवाज़ चालू
आवाज़ बंद
विराम
बाएँ
दाएँ
ऊपर
झरने का कुंड
जहाँ डूबना रुके, वहीं ऊपर उठती धारा है
बारह झरने
चट्टान के बीच से पतले झरने फूटते हैं
पत्थर के स्तंभ
लावा ठंडा होकर स्तंभों में चटक गया
झरने का मुहाना
चुज़ेन्जी झील का पानी यहीं से गिरता है
ताक़त ख़त्म
धारा आपको थामे है। छोड़ें और आराम करें
धारा में लौटते ही गिरना रुक जाएगा
अचानक बाढ़
ठीक ऊपर से आ रही है। बगल में हटें
विराम
जारी रखें
शुरुआत पर लौटें
आप सुनहरे ड्रैगन बन गए
आप लाल ड्रैगन बन गए
आप नीले ड्रैगन बन गए
नया निजी रिकॉर्ड!
कुंड में गिर गए
चोटी {n} मी दूर थी
फिर से चढ़ें
साझा करें
कॉपी हो गया। साझा करने के लिए पेस्ट करें
साझा नहीं हो सका
मैं {t} में केगोन झरने की चोटी पर! (मोती {o}/10) क्या आप यह समय तोड़ सकते हैं?
97 मी ऊँचे केगोन झरने पर {n} मी तक चढ़ाई, फिर गिरावट। क्या आप चोटी तक पहुँचेंगे?
3D नहीं दिख सकता। WebGL वाला ब्राउज़र इस्तेमाल करें।`],
bn: ['বাংলা', `কোই মাছ ও কেগন জলপ্রপাত
জলপ্রপাতে আছে *অদৃশ্য ঊর্ধ্বমুখী স্রোত*। যেখানে মাছ আর ডোবে না সেই জায়গা খুঁজে “উপরে” চাপুন। ৯৭ মিটার উঁচু চূড়ায় পৌঁছাতে কত সময় লাগবে?
বসন্ত
শরৎ
বরফ
জলপ্রপাতে উঠুন
সেরা সময়
সর্বোচ্চ উচ্চতা
শক্তি
মুক্তা
শব্দ চালু
শব্দ বন্ধ
বিরতি
বামে
ডানে
উপরে
জলপ্রপাতের কুণ্ড
যেখানে ডোবা থামে, সেখানেই ঊর্ধ্বমুখী স্রোত
বারো জলপ্রপাত
পাহাড়ের মাঝখান থেকে সরু ধারা বেরিয়ে আসে
পাথরের স্তম্ভ
লাভা ঠান্ডা হয়ে ফেটে স্তম্ভ হয়েছে
জলপ্রপাতের মুখ
চুজেনজি হ্রদের জল এখান থেকেই পড়ে
শক্তি শেষ
স্রোত আপনাকে ধরে আছে। ছেড়ে বিশ্রাম নিন
স্রোতে ফিরলে পড়া থেমে যাবে
হঠাৎ বন্যা
ঠিক উপর থেকে আসছে। পাশে সরে যান
বিরতি
চালিয়ে যান
শুরুতে ফিরুন
আপনি সোনালি ড্রাগন হয়েছেন
আপনি লাল ড্রাগন হয়েছেন
আপনি নীল ড্রাগন হয়েছেন
নতুন ব্যক্তিগত রেকর্ড!
কুণ্ডে পড়ে গেছেন
চূড়া আর {n} মি দূরে ছিল
আবার উঠুন
শেয়ার
কপি হয়েছে। পেস্ট করে শেয়ার করুন
শেয়ার করা যায়নি
আমি {t} সময়ে কেগন জলপ্রপাতের চূড়ায় পৌঁছেছি! (মুক্তা {o}/10) আপনি কি আরও দ্রুত পারবেন?
৯৭ মি উঁচু কেগন জলপ্রপাতে {n} মি উঠে পড়ে গেছি। আপনি কি চূড়ায় পৌঁছাতে পারবেন?
3D দেখানো যাচ্ছে না। WebGL সমর্থিত ব্রাউজার ব্যবহার করুন।`],
ur: ['اردو', `کوئی مچھلی اور کیگون آبشار
آبشار میں *نظر نہ آنے والی اوپر اٹھتی لہریں* ہیں۔ وہ جگہ ڈھونڈیں جہاں مچھلی ڈوبنا بند کر دے، پھر ”اوپر“ دبائیں۔ 97 میٹر اونچی چوٹی تک آپ کتنی دیر میں پہنچیں گے؟
بہار
خزاں
برف
آبشار چڑھیں
بہترین وقت
سب سے اونچا
طاقت
موتی
آواز آن
آواز بند
وقفہ
بائیں
دائیں
اوپر
آبشار کا تالاب
جہاں ڈوبنا رکے، وہیں اوپر اٹھتی لہر ہے
بارہ آبشاریں
چٹان کے بیچ سے پتلی آبشاریں پھوٹتی ہیں
پتھر کے ستون
لاوا ٹھنڈا ہو کر ستونوں میں چٹخ گیا
آبشار کا دہانہ
چوزینجی جھیل کا پانی یہیں سے گرتا ہے
طاقت ختم
لہر آپ کو تھامے ہوئے ہے۔ چھوڑیں اور آرام کریں
لہر میں واپس آتے ہی گرنا رک جائے گا
اچانک سیلاب
سیدھا اوپر سے آ رہا ہے۔ ایک طرف ہٹیں
وقفہ
جاری رکھیں
شروع پر واپس
آپ سنہری ڈریگن بن گئے
آپ سرخ ڈریگن بن گئے
آپ نیلے ڈریگن بن گئے
نیا ذاتی ریکارڈ!
تالاب میں گر گئے
چوٹی {n} میٹر دور تھی
دوبارہ چڑھیں
شیئر کریں
کاپی ہو گیا۔ شیئر کرنے کے لیے پیسٹ کریں
شیئر نہیں ہو سکا
میں {t} میں کیگون آبشار کی چوٹی پر! (موتی {o}/10) کیا آپ یہ وقت توڑ سکتے ہیں؟
97 میٹر اونچی کیگون آبشار پر {n} میٹر تک چڑھائی، پھر گراوٹ۔ کیا آپ چوٹی تک پہنچیں گے؟
3D نہیں دکھایا جا سکتا۔ WebGL والا براؤزر استعمال کریں۔`],
sw: ['Kiswahili', `Koi wa Maporomoko ya Kegon
Ndani ya maporomoko kuna *mikondo ya kupanda isiyoonekana*. Tafuta mahali ambapo samaki haendelei kuzama, kisha bonyeza Juu. Utafika kileleni, mita 97 juu, kwa muda gani?
Masika
Vuli
Barafu
Panda maporomoko
Muda bora
Juu zaidi
Nguvu
Lulu
Sauti ipo
Bila sauti
Pumzika
Kushoto
Kulia
Juu
Bwawa la chini
Usipozama, hapo pana mkondo wa kupanda
Maporomoko Kumi na Mawili
Maporomoko membamba hutoka katikati ya mwamba
Nguzo za mwamba
Lava ilipoa na kupasuka kuwa nguzo
Ukingo
Maji ya Ziwa Chuzenji huanguka kutoka hapa
Umeishiwa nguvu
Mkondo unakushikilia. Achilia upumzike
Rudi kwenye mkondo na utaacha kuanguka
Mafuriko ya ghafla
Yanatoka juu moja kwa moja. Sogea pembeni
Mapumziko
Endelea
Rudi mwanzo
Umekuwa joka la dhahabu
Umekuwa joka jekundu
Umekuwa joka la buluu
Rekodi mpya!
Umeanguka bwawani
Zilibaki mita {n} kufika kileleni
Panda tena
Shiriki
Imenakiliwa. Bandika ili kushiriki
Imeshindwa kushiriki
Nimefika kilele cha Maporomoko ya Kegon kwa {t}! (Lulu {o}/10) Unaweza kunishinda?
Nimepanda mita {n} kati ya 97 za Maporomoko ya Kegon, kisha nikaanguka. Utafika kileleni?
3D haiwezi kuonyeshwa. Tumia kivinjari kinachotumia WebGL.`],
ta: ['தமிழ்', `கெகோன் அருவியில் கோய் மீன்
அருவிக்குள் *கண்ணுக்குத் தெரியாத மேல்நோக்கு நீரோட்டங்கள்* உள்ளன. மீன் மூழ்காத இடத்தைக் கண்டுபிடித்து “மேலே” அழுத்துங்கள். 97 மீட்டர் உயர உச்சியை எவ்வளவு நேரத்தில் அடைவீர்கள்?
வசந்தம்
இலையுதிர்
பனி
அருவியில் ஏறு
சிறந்த நேரம்
அதிக உயரம்
ஆற்றல்
முத்து
ஒலி உண்டு
ஒலி இல்லை
இடைவேளை
இடது
வலது
மேலே
அருவிக் குளம்
மூழ்காத இடமே மேல்நோக்கு நீரோட்டம்
பன்னிரண்டு அருவிகள்
பாறையின் நடுவிலிருந்து மெல்லிய அருவிகள் பாய்கின்றன
பாறைத் தூண்கள்
எரிமலைக் குழம்பு குளிர்ந்து தூண்களாகப் பிளந்தது
அருவியின் விளிம்பு
சுசென்ஜி ஏரியின் நீர் இங்கிருந்து விழுகிறது
ஆற்றல் தீர்ந்தது
நீரோட்டம் உங்களைத் தாங்குகிறது. விட்டுவிட்டு ஓய்வெடுங்கள்
நீரோட்டத்திற்குத் திரும்பினால் விழுவது நிற்கும்
திடீர் வெள்ளம்
நேர் மேலிருந்து வருகிறது. பக்கவாட்டில் விலகுங்கள்
இடைவேளை
தொடர்க
தொடக்கத்திற்குச் செல்
தங்க டிராகன் ஆனீர்கள்
சிவப்பு டிராகன் ஆனீர்கள்
நீல டிராகன் ஆனீர்கள்
புதிய சாதனை!
குளத்தில் விழுந்தீர்கள்
உச்சிக்கு இன்னும் {n} மீ இருந்தது
மீண்டும் ஏறு
பகிர்
நகலெடுக்கப்பட்டது. ஒட்டிப் பகிருங்கள்
பகிர முடியவில்லை
கெகோன் அருவியின் உச்சியை {t} நேரத்தில் அடைந்தேன்! (முத்து {o}/10) இதை முறியடிக்க முடியுமா?
97 மீ உயரக் கெகோன் அருவியில் {n} மீ ஏறி விழுந்தேன். உங்களால் உச்சியை அடைய முடியுமா?
3D காட்ட முடியவில்லை. WebGL ஆதரிக்கும் உலாவியைப் பயன்படுத்துங்கள்.`],
};
const LANGS = {}; for (const k in RAW) { const l = RAW[k][1].split('\n'); if (l.length !== KEYS.length) throw new Error('i18n ' + k + ': ' + l.length + '/' + KEYS.length); LANGS[k] = { name: RAW[k][0] }; KEYS.forEach((q, i) => { LANGS[k][q] = l[i]; }); }
const guess = list => { for (const l of list) { const b = l.toLowerCase().split('-')[0]; if (b === 'zh') return 'zh-Hant'; if (b === 'in') return 'id'; if (LANGS[b]) return b; } return 'en'; };
const I = globalThis.KGI18n = { LANGS, KEYS, lang: 'ja', guess, t: (k, v) => LANGS[I.lang][k].replace(/\{(\w)\}/g, (m, a) => v && a in v ? v[a] : m),
  /* 分秒の書き方。日中韓は「1分23秒45」、ほかは 1:23.45 */
  time(sec, full) { const c = Math.floor(sec * 100 + 1e-6), m = Math.floor(c / 6000), s = String(Math.floor(c / 100) % 60).padStart(2, '0'), d = String(c % 100).padStart(2, '0'); return I.lang === 'ja' || I.lang === 'zh-Hant' ? `${m}分${s}秒${full ? d : ''}` : I.lang === 'ko' ? `${m}분 ${s}초${full ? ' ' + d : ''}` : `${m}:${s}${full ? '.' + d : ''}`; } };
}
