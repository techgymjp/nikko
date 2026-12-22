/* Google AdMob 広告。Android アプリのときだけ動き、Web 版では何もしない。
   バナー:トップ・遊び方・休憩・結果だけ / 全画面:開始・再開・もう一度・トップへ戻る のたび / リワード:落ちたときの復活 */
const Ads = (() => {
  const UNITS = {
    // Google 公式のテスト用広告ユニット
    test: { banner: 'ca-app-pub-3940256099942544/9214589741', interstitial: 'ca-app-pub-3940256099942544/1033173712', rewarded: 'ca-app-pub-3940256099942544/5224354917' },
    // 本番の広告ユニット(AdMob で作ったもの)。空にした種類は本番ビルドで出さない
    production: { banner: 'ca-app-pub-6411535997477460/1428627421', interstitial: 'ca-app-pub-6411535997477460/6489382413', rewarded: 'ca-app-pub-6411535997477460/1198040634' },
  };
  const RETRY_MS = 20000;
  const cap = window.Capacitor, native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  const testing = window.AD_MODE !== 'production', ids = UNITS[testing ? 'test' : 'production'];
  const AdMob = native && cap.Plugins && Object.values(ids).some(Boolean) ? cap.Plugins.AdMob : null;
  const sound = on => { if (window.KG && KG.audio) KG.audio.hold(!on); };
  let ready = false, showing = false, privacyRequired = false;
  const waiters = {};
  const slots = {
    inter: { id: ids.interstitial, loaded: false, pending: null, load: () => AdMob.prepareInterstitial({ adId: ids.interstitial, isTesting: testing }) },
    reward: { id: ids.rewarded, loaded: false, pending: null, load: () => AdMob.prepareRewardVideoAd({ adId: ids.rewarded, isTesting: testing }) },
  };
  /* 先読み。失敗したら少し待って再挑戦する */
  function prepare(kind) {
    const s = slots[kind];
    if (!ready || !s.id) return Promise.resolve(false);
    if (s.loaded) return Promise.resolve(true);
    if (!s.pending) s.pending = s.load().then(() => { s.loaded = true; return true; }).catch(() => { setTimeout(() => prepare(kind), RETRY_MS); return false; }).finally(() => { s.pending = null; });
    return s.pending;
  }
  const waitLoad = (kind, ms) => Promise.race([prepare(kind), new Promise(r => setTimeout(() => r(false), ms))]);
  function finish(kind, result) {
    showing = false; sound(true);
    const w = waiters[kind]; waiters[kind] = null; if (w) w(result);
    setTimeout(updateBanner, 50); // 次の画面に切り替わってからバナーを判断する
  }
  async function init() {
    try { await AdMob.initialize({ initializeForTesting: testing }); } catch (e) { return; }
    /* EU・英国などで必要な同意確認。確認自体が失敗したら、同意不要の地域とみなして続ける */
    try {
      let c = await AdMob.requestConsentInfo();
      if (c.status === 'REQUIRED' && c.isConsentFormAvailable) c = await AdMob.showConsentForm();
      ready = c.canRequestAds !== false; privacyRequired = c.privacyOptionsRequirementStatus === 'REQUIRED';
    } catch (e) { ready = true; }
    AdMob.addListener('bannerAdSizeChanged', i => { bannerHeight = (i && i.height) || 0; space(); });
    AdMob.addListener('bannerAdFailedToLoad', () => { bannerHeight = 0; space(); });
    let rewarded = false;
    AdMob.addListener('interstitialAdDismissed', () => finish('inter'));
    AdMob.addListener('interstitialAdFailedToShow', () => finish('inter'));
    AdMob.addListener('onRewardedVideoAdShowed', () => { rewarded = false; });
    AdMob.addListener('onRewardedVideoAdReward', () => { rewarded = true; });
    AdMob.addListener('onRewardedVideoAdDismissed', () => finish('reward', rewarded));
    AdMob.addListener('onRewardedVideoAdFailedToShow', () => finish('reward', false));
    prepare('inter'); prepare('reward'); updateBanner();
  }
  let wanted = false, created = false, visible = false, bannerHeight = 0;
  const space = () => document.documentElement.style.setProperty('--banner-h', (visible ? bannerHeight : 0) + 'px');
  function updateBanner() {
    if (!AdMob || !ready || !ids.banner) return;
    const want = wanted && !showing; if (want === visible) return;
    visible = want; space();
    if (want && !created) { created = true; AdMob.showBanner({ adId: ids.banner, adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: 0, isTesting: testing }).catch(() => { created = visible = false; space(); }); }
    else if (want) AdMob.resumeBanner().catch(() => {});
    else if (created) AdMob.hideBanner().catch(() => {});
  }
  /* 全画面広告。閉じたら resolve。読み込み中なら少しだけ待ち、だめなら出さずに進む */
  async function showInterstitial() {
    if (!AdMob || !ready || showing || !slots.inter.id) return;
    if (!slots.inter.loaded && !(slots.inter.pending && await waitLoad('inter', 2500))) return;
    if (showing) return;
    showing = true; slots.inter.loaded = false; updateBanner(); sound(false);
    return new Promise(done => { waiters.inter = () => { prepare('inter'); done(); }; AdMob.showInterstitial().catch(() => finish('inter')); });
  }
  /* リワード広告。'rewarded' 最後まで見た / 'skipped' 途中で閉じた / 'unavailable' 読み込めなかった */
  async function showRewarded() {
    if (!AdMob || showing) return 'unavailable';
    await initDone;
    if (!ready || !(slots.reward.loaded || await waitLoad('reward', 8000)) || showing) return 'unavailable';
    showing = true; slots.reward.loaded = false; updateBanner(); sound(false);
    return new Promise(done => { waiters.reward = ok => { prepare('reward'); done(ok ? 'rewarded' : 'skipped'); }; AdMob.showRewardVideoAd().catch(() => finish('reward', false)); });
  }
  const initDone = AdMob ? init() : Promise.resolve();
  return {
    native, initDone, showInterstitial, showRewarded,
    get available() { return !!AdMob; }, get showing() { return showing; }, get privacyOptionsRequired() { return privacyRequired; },
    get rewardable() { return !!AdMob && ready && !!slots.reward.id; },
    showPrivacyOptions: () => AdMob ? AdMob.showPrivacyOptionsForm().catch(() => {}) : Promise.resolve(),
    setBanner(on) { wanted = on; updateBanner(); },
  };
})();
