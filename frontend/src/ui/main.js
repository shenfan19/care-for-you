/* 启动：先确定数据放在哪里，再载入、开始心跳、画界面。 */
(function (CY) {
  const { game: G, store, ui: U, ini } = CY;
  const $ = id => document.getElementById(id);
  const t = (k, v) => CY.t(k, v);

  async function run() {
    $('gate').style.display = 'none';
    $('app').style.display = 'block';
    /* Resolve direct frontend/lm exports before the first tick. */
    if (CY.packs && CY.packs.boot) { try { await CY.packs.boot(); } catch (_) {} }
    if (CY.opt && CY.opt.boot) { try { await CY.opt.boot(); } catch (_) {} }
    await G.load();
    const q = new URLSearchParams(location.search);
    if (q.get('freq')) G.cfg.interrupt.frequency = q.get('freq');
    if (q.get('lang')) { G.cfg.ui.language = q.get('lang'); await G.saveCfg(); CY.i18n.set(CY.i18n.detect(q.get('lang'))); await G.reloadContent(); }
    G.start();
    CY.i18n.set(CY.i18n.detect(ini.get(G.cfg, 'ui', 'language')));
    CY.i18n.applyDom(document);
    document.title = U.pageTitle();
    U.renderBrand();
    U.startTagline();
    U.applyTheme();
    if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => U.applyTheme());
    CY.onSprites = () => { if (U.renderRoom) { U.renderRoom(true); U.renderBar && U.renderBar(); } };
    U.buildRoom($('room'));
    /* 设置和关于始终收在游戏窗体的右上角，整个游戏就是一个窗体，上传到 itch.io 的内嵌框、别人的网站、单独打开都是同一个样子。
       嵌在别的页面里（宿主页面已经有标题）时，页面头部的品牌和一句话也不放；网址带 embed=1 强制这样，embed=0 强制不这样 */
    const embed = q.get('embed') === '1' || (q.get('embed') !== '0' && window.self !== window.top);
    document.body.classList.toggle('embed', embed);
    { const tools = document.querySelector('header .tools'), box = $('room').querySelector('.cornerbox'); if (tools && box) box.appendChild(tools); }
    U.layoutNarrow();
    G.ensurePlayer().then(made => { if (made) U.afterPeopleChange(); });
    U.renderBar(); U.renderFeed(true); U.renderClock(); U.renderControls(); U.renderLife();
    let lastFeed = 0;
    G.on(() => {
      U.renderRoom(false);
      U.renderClock();
      U.renderBar();
      U.renderLife();
      if (Date.now() - lastFeed > 1500) { lastFeed = Date.now(); U.renderFeed(false); }
    });
    G.backendError = () => U.flash(t('backend.error'));
    CY.world.enforce = true;
    $('shareBtn').setAttribute('aria-label', t('settle.share'));
    $('shareBtn').onclick = e => { e.stopPropagation(); U.sharePopover(e.currentTarget); };
    $('gearBtn').onclick = () => U.settingsDialog();
    if (G.DEVTOOLS) { const b = document.createElement('button'); b.id = 'devBtn'; b.className = 'icon'; b.textContent = '🛠'; b.title = '开发者面板'; $('gearBtn').parentNode.insertBefore(b, $('gearBtn')); b.onclick = () => U.devDialog(); }
    $('aboutBtn').onclick = () => U.aboutDialog();
    document.addEventListener('visibilitychange', () => { if (document.hidden) G.save(true); });
    window.addEventListener('pagehide', () => G.save(true));
    if (!G.people.length && q.get('onboard') !== '0') U.onboard();
    else if (G.people.length && !G.world.intro_done && q.get('onboard') !== '0') U.introDialog();
    else if (U.afterStart) U.afterStart();
  }

  async function boot() {
    let state;
    /* 语言包要在存储之前能用，所以先按浏览器语言设一次 */
    CY.i18n.set(CY.i18n.detect('auto'));
    try { state = await store.init(); } catch (e) { $('gate').style.display = 'block'; $('gate').innerHTML = '<h1>' + t('gate.fail') + '</h1><p class="mute">' + e.message + '</p>'; return; }
    if (state === 'need-permission') {
      const g = $('gate'); g.style.display = 'block';
      g.innerHTML = `<h1>Care for You</h1><p>${t('gate.perm', { name: store.pendingHandle.name })}</p>
        <div class="row"><button id="g1" class="primary">${t('gate.continue')}</button><button id="g2">${t('gate.browser')}</button></div>`;
      $('g1').onclick = async () => { try { await store.restoreFolder(); run(); } catch (e) { alert(e.message); } };
      $('g2').onclick = async () => { await store.useBrowserStorage(); run(); };
      return;
    }
    run();
  }
  boot();
})(globalThis.CY);
