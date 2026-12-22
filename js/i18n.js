/* 20言語の文言。並びは KEYS の順(1行1項目)。{t}=タイム {n}=高さ・残り {o}=宝珠 */
{
const KEYS = 'title intro spring autumn winter start best high stamina orbs on off rest left right up s0 s0b s1 s1b s2 s2b s3 s3b tired tiredIn tiredOut surge surgeB pauseT resume home gold red blue rec fell remain again share copied noShare shWin shLose err how hUp hRest hOut hAvoid hOrb hKey privacy adSet rvQ rvB rvGo rvN rvFail rvC getApp'.split(' ');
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
3Dを表示できません。WebGLが使えるブラウザで開いてください。
遊び方
「上がる」は押し続けるほど速くなり、スタミナの減りも速くなる。
気流の中で手を離すと、スタミナが戻る。湯波を取っても回復し、湯波はいつも気流の中に浮かんでいる。
気流の中では、スタミナが0でも落ちない。気流の外で力尽きると、滝壺まで落ちて終わり。
落石、流木、突き出た岩、鉄砲水は左右によける。
宝珠を集めた数で、最後に変わる龍の色が決まる。
キーボード:左右の矢印キーで移動、上矢印かスペースで上がる、Pで休む。
プライバシーポリシー
広告の設定
あの高さへ戻る?
広告を最後まで見ると、いちばん高く登った気流から再開できます
広告を見て復活
あきらめる
広告を読み込めませんでした
復活 {n}回
Android アプリ版を Google Play で入手`],
en: ['English', `Koi to Dragon: Climb the Great Waterfall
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
3D is unavailable. Please use a browser that supports WebGL.
How to play
The longer you hold Up, the faster you climb and the faster stamina drains.
Let go inside an updraft to recover stamina. Yuba rolls also restore it, and they always float inside an updraft.
In an updraft you never fall, even with no stamina. Run out anywhere else and you fall to the basin.
Dodge falling rocks, driftwood, jutting crags and flash floods.
The orbs you collect decide the colour of the dragon you become.
Keyboard: left and right arrows to move, up arrow or Space to climb, P to pause.
Privacy policy
Ad settings
Back to that height?
Watch an ad to the end to restart from the highest updraft you reached
Watch ad and revive
Give up
The ad could not be loaded
Revives: {n}
Get the Android app on Google Play`],
es: ['Español', `De carpa a dragón: sube la gran cascada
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
No se puede mostrar el 3D. Usa un navegador compatible con WebGL.
Cómo jugar
Cuanto más mantengas Subir, más rápido irás y más energía gastarás.
Suelta el botón dentro de una corriente para recuperar energía. Los rollos de yuba también la reponen y siempre flotan dentro de una corriente.
En una corriente no caes aunque no te quede energía. Si se agota fuera, caerás hasta la poza.
Esquiva rocas, troncos, salientes y crecidas repentinas.
Las perlas que reúnas deciden el color de tu dragón.
Teclado: flechas izquierda y derecha para moverte, flecha arriba o Espacio para subir, P para pausar.
Política de privacidad
Ajustes de anuncios
¿Volver a esa altura?
Mira un anuncio completo para seguir desde la corriente más alta que alcanzaste
Ver anuncio y revivir
Rendirse
No se pudo cargar el anuncio
Reapariciones: {n}
Descarga la app para Android en Google Play`],
pt: ['Português', `De carpa a dragão: suba a grande cachoeira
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
Não é possível exibir o 3D. Use um navegador com suporte a WebGL.
Como jogar
Quanto mais você segura Subir, mais rápido sobe e mais energia gasta.
Solte o botão dentro de uma corrente para recuperar energia. Os rolinhos de yuba também recuperam e sempre flutuam dentro de uma corrente.
Na corrente você não cai, mesmo sem energia. Se ela acabar fora dali, você cai até o poço.
Desvie de pedras, troncos, rochas salientes e enxurradas.
As pérolas que você junta definem a cor do seu dragão.
Teclado: setas esquerda e direita para mover, seta para cima ou Espaço para subir, P para pausar.
Política de privacidade
Configurações de anúncios
Voltar àquela altura?
Veja um anúncio até o fim para continuar da corrente mais alta que você alcançou
Ver anúncio e reviver
Desistir
Não foi possível carregar o anúncio
Retornos: {n}
Baixe o app para Android no Google Play`],
de: ['Deutsch', `Vom Koi zum Drachen: Den großen Wasserfall hinauf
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
3D kann nicht angezeigt werden. Bitte einen Browser mit WebGL verwenden.
Anleitung
Je länger du Hoch hältst, desto schneller steigst du und desto schneller sinkt die Ausdauer.
Lass in einer Aufströmung los, um dich zu erholen. Auch Yuba-Rollen geben Ausdauer und treiben immer in einer Aufströmung.
In einer Aufströmung fällst du auch ohne Ausdauer nicht. Geht sie dir außerhalb aus, stürzt du ins Becken.
Weiche Steinen, Treibholz, Felsvorsprüngen und Sturzfluten aus.
Die Zahl der Perlen bestimmt die Farbe deines Drachen.
Tastatur: Pfeil links und rechts zum Bewegen, Pfeil hoch oder Leertaste zum Steigen, P für Pause.
Datenschutz
Werbeeinstellungen
Zurück auf diese Höhe?
Sieh dir eine Werbung ganz an und starte in der höchsten erreichten Aufströmung neu
Werbung ansehen
Aufgeben
Werbung konnte nicht geladen werden
Fortsetzungen: {n}
Hol dir die Android-App bei Google Play`],
fr: ['Français', `De la carpe au dragon : remontez la grande cascade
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
Affichage 3D impossible. Utilisez un navigateur compatible WebGL.
Comment jouer
Plus vous maintenez Monter, plus vous allez vite et plus l’endurance baisse.
Relâchez dans un courant pour récupérer. Les rouleaux de yuba redonnent aussi de l’endurance et flottent toujours dans un courant.
Dans un courant, vous ne tombez pas, même sans endurance. À bout de forces ailleurs, vous tombez jusqu’au bassin.
Évitez les rochers, le bois flotté, les saillies et les crues soudaines.
Le nombre de perles détermine la couleur de votre dragon.
Clavier : flèches gauche et droite pour bouger, flèche haut ou Espace pour monter, P pour la pause.
Confidentialité
Réglages des pubs
Revenir à cette hauteur ?
Regardez une pub en entier pour repartir du plus haut courant atteint
Voir la pub et repartir
Abandonner
La pub n’a pas pu être chargée
Reprises : {n}
Télécharge l'appli Android sur Google Play`],
it: ['Italiano', `Da carpa a drago: risali la grande cascata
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
Impossibile mostrare il 3D. Usa un browser che supporti WebGL.
Come si gioca
Più tieni premuto Su, più sali veloce e più energia consumi.
Lascia il pulsante dentro una corrente per recuperare. Anche i rotolini di yuba ridanno energia e galleggiano sempre in una corrente.
In una corrente non cadi, nemmeno senza energia. Se finisce altrove, precipiti nella pozza.
Evita massi, tronchi, sporgenze e piene improvvise.
Le perle raccolte decidono il colore del tuo drago.
Tastiera: frecce sinistra e destra per muoverti, freccia su o Spazio per salire, P per la pausa.
Informativa sulla privacy
Impostazioni annunci
Tornare a quell’altezza?
Guarda un annuncio fino alla fine per ripartire dalla corrente più alta raggiunta
Guarda e riparti
Rinuncia
Impossibile caricare l’annuncio
Riprese: {n}
Scarica l'app Android su Google Play`],
ko: ['한국어', `잉어, 폭포를 올라 용이 되다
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
3D를 표시할 수 없습니다. WebGL을 지원하는 브라우저를 사용하세요.
플레이 방법
‘위로’를 오래 누를수록 빨라지지만 스태미나도 빨리 줄어듭니다.
기류 안에서 손을 떼면 스태미나가 회복됩니다. 유바를 먹어도 회복되며, 유바는 항상 기류 안에 떠 있습니다.
기류 안에서는 스태미나가 0이어도 떨어지지 않습니다. 기류 밖에서 힘이 다하면 폭호까지 떨어집니다.
낙석, 유목, 튀어나온 바위, 급류를 좌우로 피하세요.
모은 보주의 수에 따라 용의 색이 정해집니다.
키보드: 좌우 화살표로 이동, 위 화살표나 스페이스로 오르기, P로 쉬기.
개인정보처리방침
광고 설정
그 높이로 다시 갈까요?
광고를 끝까지 보면 가장 높이 오른 기류에서 다시 시작합니다
광고 보고 부활
포기하기
광고를 불러오지 못했습니다
부활 {n}회
Google Play에서 Android 앱 받기`],
'zh-Hant': ['繁體中文', `鯉魚躍瀑化龍
瀑布中藏著*看不見的上升氣流*。找到鯉魚不再下沉的位置，再按「上升」。你能用幾分幾秒登上97公尺高的瀑頂?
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
不再下沉的地方，就是上升氣流
十二瀑
許多細長的瀑布從岩壁中段湧出
柱狀節理
熔岩冷卻裂開，形成柱狀岩壁
瀑頂
中禪寺湖的水從這裡落下
筋疲力盡
氣流會托住你，放開手休息
即使正在墜落，回到氣流中就會停下
山洪
從正上方來襲，往旁邊閃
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
已複製，貼上即可分享
無法分享
我用{t}登上了日光華嚴瀑布的頂端!(寶珠{o}/10)你能打破這個時間嗎?
97公尺高的華嚴瀑布，我登到{n}公尺就墜落了。你能登頂嗎?
無法顯示3D。請使用支援WebGL的瀏覽器。
玩法
「上升」按得越久越快，體力也消耗得越快。
在氣流中放開手，體力就會恢復。吃到湯波也能恢復，而湯波總是漂在氣流之中。
在氣流中，即使體力為0也不會墜落。在氣流外耗盡體力，就會一路墜入瀑潭。
左右閃避落石、漂流木、突出的岩石和山洪。
收集的寶珠數量決定你化身之龍的顏色。
鍵盤:左右方向鍵移動，上方向鍵或空白鍵上升，P鍵休息。
隱私權政策
廣告設定
回到剛才的高度?
看完廣告，就能從到達過最高的氣流重新開始
看廣告復活
放棄
無法載入廣告
復活{n}次
在 Google Play 下載 Android 版`],
id: ['Bahasa Indonesia', `Dari Koi Menjadi Naga: Panjat Air Terjun Raksasa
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
3D tidak dapat ditampilkan. Gunakan browser yang mendukung WebGL.
Cara bermain
Makin lama Naik ditekan, makin cepat kamu naik dan makin cepat stamina habis.
Lepaskan tombol di dalam arus naik untuk memulihkan stamina. Gulungan yuba juga memulihkannya dan selalu mengapung di dalam arus.
Di dalam arus kamu tidak jatuh meski stamina habis. Jika habis di luar arus, kamu jatuh ke kolam.
Hindari batu jatuh, kayu hanyut, batu menonjol, dan banjir bandang.
Jumlah mutiara menentukan warna nagamu.
Keyboard: panah kiri dan kanan untuk bergerak, panah atas atau Spasi untuk naik, P untuk jeda.
Kebijakan privasi
Setelan iklan
Kembali ke ketinggian tadi?
Tonton iklan sampai selesai untuk mulai lagi dari arus tertinggi yang kamu capai
Tonton iklan dan bangkit
Menyerah
Iklan tidak dapat dimuat
Bangkit: {n}
Unduh aplikasi Android di Google Play`],
ru: ['Русский', `Из карпа в дракона: вверх по великому водопаду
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
Не удаётся показать 3D. Откройте игру в браузере с поддержкой WebGL.
Как играть
Чем дольше держите «Вверх», тем быстрее подъём и тем быстрее уходят силы.
Отпустите кнопку внутри потока, чтобы восстановить силы. Рулетики юба тоже их восполняют и всегда плавают внутри потока.
В потоке вы не упадёте даже без сил. Если силы кончатся вне потока, карп упадёт в чашу.
Уклоняйтесь от камней, брёвен, выступов и паводков.
От числа жемчужин зависит цвет вашего дракона.
Клавиатура: стрелки влево и вправо для движения, стрелка вверх или пробел для подъёма, P для паузы.
Конфиденциальность
Настройки рекламы
Вернуться на ту высоту?
Досмотрите рекламу до конца и продолжите с самого высокого достигнутого потока
Смотреть и вернуться
Сдаться
Не удалось загрузить рекламу
Возвращений: {n}
Скачай приложение для Android в Google Play`],
vi: ['Tiếng Việt', `Cá chép vượt thác hóa rồng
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
Không thể hiển thị 3D. Hãy dùng trình duyệt hỗ trợ WebGL.
Cách chơi
Giữ Lên càng lâu thì càng nhanh, và thể lực cũng giảm càng nhanh.
Thả tay khi ở trong luồng nâng để hồi thể lực. Cuộn yuba cũng giúp hồi và luôn trôi trong luồng nâng.
Trong luồng nâng, bạn không rơi dù hết thể lực. Kiệt sức ở ngoài thì sẽ rơi xuống hồ.
Tránh đá rơi, gỗ trôi, mỏm đá và lũ quét.
Số ngọc thu được quyết định màu rồng của bạn.
Bàn phím: mũi tên trái, phải để di chuyển, mũi tên lên hoặc phím cách để lên, P để nghỉ.
Chính sách quyền riêng tư
Cài đặt quảng cáo
Trở lại độ cao đó?
Xem hết quảng cáo để tiếp tục từ luồng nâng cao nhất bạn đã tới
Xem quảng cáo để hồi sinh
Bỏ cuộc
Không tải được quảng cáo
Hồi sinh: {n}
Tải ứng dụng Android trên Google Play`],
tr: ['Türkçe', `Balıktan Ejderhaya: Dev Şelaleye Tırman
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
3B görüntülenemiyor. WebGL destekleyen bir tarayıcı kullan.
Nasıl oynanır
Yukarı’yı ne kadar uzun basılı tutarsan o kadar hızlanırsın, gücün de o kadar çabuk azalır.
Akıntının içinde bırakınca gücün geri gelir. Yuba ruloları da güç verir ve hep akıntının içinde yüzer.
Akıntıda gücün bitse bile düşmezsin. Akıntı dışında tükenirsen havuza düşersin.
Düşen kayalardan, kütüklerden, çıkıntılardan ve ani sellerden kaç.
Topladığın inci sayısı ejderhanın rengini belirler.
Klavye: hareket için sol ve sağ ok, tırmanmak için yukarı ok veya Boşluk, mola için P.
Gizlilik politikası
Reklam ayarları
O yüksekliğe dönelim mi?
Ulaştığın en yüksek akıntıdan devam etmek için reklamı sonuna kadar izle
Reklam izle ve canlan
Vazgeç
Reklam yüklenemedi
Canlanma: {n}
Android uygulamasını Google Play'den indir`],
th: ['ไทย', `ปลาคาร์ปปีนน้ำตกกลายเป็นมังกร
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
แสดงภาพ 3 มิติไม่ได้ โปรดใช้เบราว์เซอร์ที่รองรับ WebGL
วิธีเล่น
ยิ่งกด “ขึ้น” ค้างนาน ยิ่งเร็ว และพลังก็ยิ่งหมดเร็ว
ปล่อยมือขณะอยู่ในกระแสน้ำเพื่อฟื้นพลัง ยูบะม้วนก็ช่วยฟื้นพลัง และจะลอยอยู่ในกระแสน้ำเสมอ
ในกระแสน้ำ แม้พลังเป็น 0 ก็ไม่ตก แต่ถ้าหมดแรงนอกกระแสน้ำจะตกลงไปถึงแอ่ง
หลบหินตก ท่อนไม้ โขดหิน และน้ำป่า
จำนวนลูกแก้วที่เก็บได้กำหนดสีของมังกร
คีย์บอร์ด: ลูกศรซ้ายขวาเพื่อเคลื่อนที่ ลูกศรขึ้นหรือ Space เพื่อขึ้น และ P เพื่อพัก
นโยบายความเป็นส่วนตัว
ตั้งค่าโฆษณา
กลับไปที่ความสูงเดิมไหม
ดูโฆษณาจนจบเพื่อเริ่มใหม่จากกระแสน้ำที่สูงที่สุดที่ไปถึง
ดูโฆษณาแล้วกลับมา
ยอมแพ้
โหลดโฆษณาไม่สำเร็จ
กลับมาเล่นต่อ {n} ครั้ง
รับแอป Android บน Google Play`],
ar: ['العربية', `من سمكة إلى تنين: تسلّق الشلال العظيم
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
تعذّر عرض الرسوم ثلاثية الأبعاد. استخدم متصفحًا يدعم WebGL.
طريقة اللعب
كلما أطلت الضغط على «صعود» زادت سرعتك وزاد استهلاك الطاقة.
ارفع يدك داخل التيار لتستعيد الطاقة. لفائف اليوبا تعيدها أيضًا، وهي تطفو دائمًا داخل التيار.
داخل التيار لا تسقط حتى لو نفدت طاقتك. أما إذا نفدت خارجه فستسقط إلى الحوض.
تفادَ الصخور المتساقطة والأخشاب والنتوءات والسيول.
عدد اللآلئ التي تجمعها يحدد لون التنين.
لوحة المفاتيح: السهمان الأيسر والأيمن للحركة، والسهم العلوي أو المسافة للصعود، وP للاستراحة.
سياسة الخصوصية
إعدادات الإعلانات
العودة إلى ذلك الارتفاع؟
شاهد الإعلان حتى نهايته لتبدأ من أعلى تيار وصلت إليه
شاهد الإعلان وعُد
استسلام
تعذّر تحميل الإعلان
مرات العودة: {n}
احصل على تطبيق Android من Google Play`],
hi: ['हिन्दी', `मछली से ड्रैगन: विशाल झरने की चढ़ाई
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
3D नहीं दिख सकता। WebGL वाला ब्राउज़र इस्तेमाल करें।
कैसे खेलें
“ऊपर” जितनी देर दबाएँगे, उतनी तेज़ी से चढ़ेंगे और ताक़त भी उतनी तेज़ी से घटेगी।
धारा के अंदर बटन छोड़ने पर ताक़त लौटती है। युबा रोल से भी ताक़त मिलती है और वे हमेशा धारा के अंदर तैरते हैं।
धारा के अंदर ताक़त शून्य होने पर भी आप नहीं गिरते। बाहर ताक़त ख़त्म हुई तो सीधे कुंड में गिरेंगे।
गिरते पत्थर, लकड़ी, उभरी चट्टान और अचानक बाढ़ से बचें।
जमा किए मोती आपके ड्रैगन का रंग तय करते हैं।
कीबोर्ड: चलने के लिए बायाँ और दायाँ तीर, चढ़ने के लिए ऊपर तीर या स्पेस, विराम के लिए P।
गोपनीयता नीति
विज्ञापन सेटिंग
फिर उसी ऊँचाई पर?
पूरा विज्ञापन देखें और अपनी सबसे ऊँची धारा से फिर शुरू करें
विज्ञापन देखकर लौटें
हार मानें
विज्ञापन लोड नहीं हो सका
वापसी: {n}
Google Play से Android ऐप पाएँ`],
bn: ['বাংলা', `মাছ থেকে ড্রাগন: বিশাল জলপ্রপাতে আরোহণ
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
3D দেখানো যাচ্ছে না। WebGL সমর্থিত ব্রাউজার ব্যবহার করুন।
কীভাবে খেলবেন
“উপরে” যত বেশি চেপে রাখবেন, তত দ্রুত উঠবেন আর শক্তিও তত দ্রুত কমবে।
স্রোতের ভেতরে বোতাম ছাড়লে শক্তি ফেরে। ইউবা রোলেও শক্তি বাড়ে, আর সেগুলো সবসময় স্রোতের ভেতরে ভাসে।
স্রোতের ভেতরে শক্তি শূন্য হলেও পড়বেন না। বাইরে শক্তি ফুরোলে কুণ্ড পর্যন্ত পড়ে যাবেন।
পড়ন্ত পাথর, কাঠ, বেরিয়ে থাকা শিলা আর হঠাৎ বন্যা এড়িয়ে চলুন।
কত মুক্তা জমালেন তা ড্রাগনের রং ঠিক করে।
কিবোর্ড: সরতে বাম ও ডান তীর, উঠতে উপরের তীর বা স্পেস, বিরতিতে P।
গোপনীয়তা নীতি
বিজ্ঞাপন সেটিংস
আবার সেই উচ্চতায়?
পুরো বিজ্ঞাপন দেখলে সবচেয়ে উঁচু যে স্রোতে পৌঁছেছিলেন সেখান থেকে শুরু হবে
বিজ্ঞাপন দেখে ফিরুন
হাল ছাড়ুন
বিজ্ঞাপন লোড হয়নি
ফিরে আসা: {n}
Google Play থেকে Android অ্যাপ নিন`],
ur: ['اردو', `مچھلی سے ڈریگن: عظیم آبشار کی چڑھائی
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
3D نہیں دکھایا جا سکتا۔ WebGL والا براؤزر استعمال کریں۔
کھیلنے کا طریقہ
”اوپر“ جتنی دیر دبائیں گے، اتنی تیزی سے چڑھیں گے اور طاقت بھی اتنی تیزی سے گھٹے گی۔
لہر کے اندر بٹن چھوڑنے سے طاقت لوٹتی ہے۔ یوبا رول سے بھی طاقت ملتی ہے اور وہ ہمیشہ لہر کے اندر تیرتے ہیں۔
لہر کے اندر طاقت صفر ہو تب بھی آپ نہیں گرتے۔ باہر طاقت ختم ہوئی تو سیدھا تالاب میں گریں گے۔
گرتے پتھروں، لکڑی، ابھری چٹانوں اور اچانک سیلاب سے بچیں۔
جمع کیے گئے موتی آپ کے ڈریگن کا رنگ طے کرتے ہیں۔
کی بورڈ: حرکت کے لیے بایاں اور دایاں تیر، چڑھنے کے لیے اوپر کا تیر یا اسپیس، وقفے کے لیے P۔
رازداری کی پالیسی
اشتہار کی ترتیبات
پھر اسی اونچائی پر؟
پورا اشتہار دیکھیں اور اپنی سب سے اونچی لہر سے دوبارہ شروع کریں
اشتہار دیکھ کر لوٹیں
ہار مانیں
اشتہار لوڈ نہیں ہو سکا
واپسی: {n}
Google Play سے Android ایپ حاصل کریں`],
sw: ['Kiswahili', `Kutoka Samaki Hadi Joka: Panda Maporomoko Makubwa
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
3D haiwezi kuonyeshwa. Tumia kivinjari kinachotumia WebGL.
Jinsi ya kucheza
Kadiri unavyoshikilia Juu, ndivyo unavyopanda haraka na nguvu kuisha haraka.
Achilia kitufe ndani ya mkondo ili kurudisha nguvu. Yuba pia hurudisha nguvu, na daima huelea ndani ya mkondo.
Ndani ya mkondo huanguki hata nguvu zikiisha. Zikiisha nje ya mkondo, utaanguka hadi bwawani.
Kwepa mawe, magogo, miamba iliyochomoza na mafuriko ya ghafla.
Idadi ya lulu huamua rangi ya joka lako.
Kibodi: mishale ya kushoto na kulia kusogea, mshale wa juu au Space kupanda, P kupumzika.
Sera ya faragha
Mipangilio ya matangazo
Rudi kwenye urefu ule?
Tazama tangazo hadi mwisho uanze tena kutoka mkondo wa juu zaidi uliofika
Tazama tangazo urudi
Kata tamaa
Tangazo halikupakiwa
Kurudi: {n}
Pata programu ya Android kwenye Google Play`],
ta: ['தமிழ்', `மீன் டிராகனாகும் கதை: பேரருவியில் ஏறு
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
3D காட்ட முடியவில்லை. WebGL ஆதரிக்கும் உலாவியைப் பயன்படுத்துங்கள்.
விளையாடும் முறை
“மேலே” பொத்தானை நீண்ட நேரம் அழுத்தினால் வேகம் கூடும், ஆற்றலும் விரைவாகக் குறையும்.
நீரோட்டத்திற்குள் பொத்தானை விட்டால் ஆற்றல் திரும்பும். யுபா சுருள்களும் ஆற்றல் தரும், அவை எப்போதும் நீரோட்டத்திற்குள் மிதக்கும்.
நீரோட்டத்திற்குள் ஆற்றல் தீர்ந்தாலும் விழமாட்டீர்கள். வெளியே தீர்ந்தால் குளம் வரை விழுவீர்கள்.
விழும் பாறைகள், மரக்கட்டைகள், நீட்டிய பாறைகள், திடீர் வெள்ளம் ஆகியவற்றைத் தவிர்க்கவும்.
சேகரிக்கும் முத்துகளின் எண்ணிக்கை உங்கள் டிராகனின் நிறத்தைத் தீர்மானிக்கும்.
விசைப்பலகை: நகர இடது, வலது அம்புகள், ஏற மேல் அம்பு அல்லது Space, இடைவேளைக்கு P.
தனியுரிமைக் கொள்கை
விளம்பர அமைப்புகள்
மீண்டும் அந்த உயரத்திற்கா?
விளம்பரத்தை முழுவதும் பார்த்தால், நீங்கள் அடைந்த மிக உயர்ந்த நீரோட்டத்திலிருந்து தொடரலாம்
விளம்பரம் பார்த்துத் தொடர்
கைவிடு
விளம்பரத்தை ஏற்ற முடியவில்லை
மீட்பு: {n}
Google Play-இல் Android செயலியைப் பெறுங்கள்`],
};
const LANGS = {}; for (const k in RAW) { const l = RAW[k][1].split('\n'); if (l.length !== KEYS.length) throw new Error('i18n ' + k + ': ' + l.length + '/' + KEYS.length); LANGS[k] = { name: RAW[k][0] }; KEYS.forEach((q, i) => { LANGS[k][q] = l[i]; }); }
const guess = list => { for (const l of list) { const b = l.toLowerCase().split('-')[0]; if (b === 'zh') return 'zh-Hant'; if (b === 'in') return 'id'; if (LANGS[b]) return b; } return 'en'; };
const I = globalThis.KGI18n = { LANGS, KEYS, lang: 'ja', guess, t: (k, v) => LANGS[I.lang][k].replace(/\{(\w)\}/g, (m, a) => v && a in v ? v[a] : m),
  /* 分秒の書き方。日中韓は「1分23秒45」、ほかは 1:23.45 */
  time(sec, full) { const c = Math.floor(sec * 100 + 1e-6), m = Math.floor(c / 6000), s = String(Math.floor(c / 100) % 60).padStart(2, '0'), d = String(c % 100).padStart(2, '0'); return I.lang === 'ja' || I.lang === 'zh-Hant' ? `${m}分${s}秒${full ? d : ''}` : I.lang === 'ko' ? `${m}분 ${s}초${full ? ' ' + d : ''}` : `${m}:${s}${full ? '.' + d : ''}`; } };
}
