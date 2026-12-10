/* 发生的事。记录在游戏窗体下面的页面里，一直展开，新的在上，往下排，列表有高度上限，在框里滚动；说过的话仍然记在人物文件夹里，不在页面上单列。
   标签可以注册：U.registerLogTab({ id, label, visible, render, bind, sig })，别的模块自己挂上来，记录本身不知道它们是谁，没有它们也完整；
   U.logView 是记录当前的选择（看谁的），挂上来的标签可以读，也可以用 U.logGo(标签, 谁) 把记录切过去，这是记录和统计联动的唯一接口。 */
(function (CY) {
  const G = CY.game, ini = CY.ini, store = CY.store, C = CY.content, A = CY.archive, I = CY.i18n;
  const t = (k, v) => CY.t(k, v);
  const U = CY.ui = CY.ui || {};
  const esc = U.esc;
  const $ = id => document.getElementById(id);
  const TYPES = ['care', 'talk', 'missed', 'cares_back', 'glance', 'event', 'frail', 'recovered', 'reveal', 'picked', 'nudge', 'cry', 'self'];
  const typeName = k => (TYPES.includes(k) ? t('type.' + k) : k);
  U.typeName = typeName;
  const fmtT = ts => { const d = new Date(ts); return t('fmt.datetime', { m: d.getMonth() + 1, d: d.getDate(), hh: String(d.getHours()).padStart(2, '0'), mm: String(d.getMinutes()).padStart(2, '0') }); };
  const fmtC = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');   /* 游戏里的几点 */
  /* 记录一次显示多少条，“再看一些”每次多加多少条；存档里的记录全部保留，这里只管界面 */
  const FIRST = 200, MORE = 200;
  const view = { who: '', more: FIRST, tab: 'events', cwho: '', off: {} };
  U.logView = view; U.logTabs = [];
  U.registerLogTab = tab => { U.logTabs.push(tab); };
  /* 记录面板一直展开：logOpen 恒为真，留着给别的模块读 */
  U.logOpen = true;
  const applyOpen = () => { const w = $('logwin'); if (w) w.classList.add('open', 'below'); };
  /* 列表撑到浏览器窗口底部：高度是窗口底边减去列表顶端在页面里的位置，再留出面板下边的空白，所以页面不用再往下滚；
     窗体下面剩的地方不够 ROWS_MIN 行时按 ROWS_MIN 行算，比如手机上游戏窗体几乎占满一屏。超出的在框里滚动，重画时保持滚到的位置 */
  const ROWS_MIN = 5;
  let keepScroll = 0;
  U.sizeLog = () => {
    const w = $('logwin'), sc = w && w.querySelector('.logscroll'); if (!sc) return;
    const rows = [...sc.querySelectorAll('.tl')].slice(0, 8).map(r => r.offsetHeight).filter(h => h > 0), rowH = rows.length ? Math.min(...rows) : 22;   /* 单行的高度，折成两行的不算 */
    const below = w.getBoundingClientRect().bottom - sc.getBoundingClientRect().bottom;   /* 列表下面到面板底边的空白 */
    const top = sc.getBoundingClientRect().top + window.scrollY;
    sc.style.maxHeight = Math.max(ROWS_MIN * rowH, Math.floor(window.innerHeight - top - Math.max(0, below) - 12)) + 'px';
    sc.scrollTop = keepScroll; sc.onscroll = () => { keepScroll = sc.scrollTop; };
  };
  U.setLogOpen = () => { applyOpen(); U.renderFeed(true); };
  U.logGo = (tab, who) => { if (who !== undefined) { view.who = who; view.more = FIRST; } if (tab) view.tab = tab; U.setLogOpen(true); const w = $('logwin'); if (w && w.scrollIntoView) w.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const SERIES_COLORS = ['#c8794a', '#4f9bb3', '#7aa05a', '#b36ab0', '#d1a23b', '#6f7fc4', '#c4566b', '#4aa08a', '#8a7a66', '#e0864f'];
  const QUIET_HIDES = ['event', 'self'];

  /* ---------- 发生的事 ---------- */
  function entries() {
    const out = [];
    for (const pid in G.journal) for (const mk in G.journal[pid]) G.journal[pid][mk].forEach(e => out.push({ pid: pid === 'you' ? G.youId() : pid, e }));   /* 旧存档里记在"你"名下的事，归到操纵对象身上 */
    return out.sort((a, b) => (a.e.t < b.e.t ? 1 : a.e.t > b.e.t ? -1 : (b.e.seq || 0) - (a.e.seq || 0)));   /* 新的在上；同一时刻的，后写的在上 */
  }
  const nameOf = pid => (G.get(pid) ? G.get(pid).person.name : pid === 'you' ? t('player.name') : pid);
  /* ---------- 状态曲线：和发生的事并列的一个标签，现在只在开发者模式里看得到 ----------
     二级是人，三级是这个人的每一条曲线，需求，心情，虚弱度，点一下开关。横轴是游戏时间，纵轴 0 到 1 */
  const curvesOn = () => !!G.DEVTOOLS;
  function renderCurves(root) {
    const people = G.people.filter(p => p.person.active !== false);
    if (!people.some(p => p.id === view.cwho)) view.cwho = people.length ? people[0].id : '';
    const p = G.get(view.cwho), h = p ? G.hourlyCurve(p.id) : [];
    const keys = p ? Object.keys(G.needsOf(p)).concat(['mood', 'frailty']) : [];
    const label = k => (k === 'mood' || k === 'frailty' ? t('curves.' + k) : CY.tOr('need.' + k, (G.needsOf(p)[k] || {}).label || k));
    const pchips = people.map(q => `<button class="chip ${view.cwho === q.id ? 'on' : ''}" data-cw="${q.id}">${esc(q.person.name)}</button>`).join('');
    const schips = keys.map((k, i) => `<button class="chip ${view.off[k] ? '' : 'on'}" data-ck="${k}" style="${view.off[k] ? '' : 'border-color:' + SERIES_COLORS[i % SERIES_COLORS.length]}"><span style="color:${SERIES_COLORS[i % SERIES_COLORS.length]}">●</span> ${esc(label(k))}</button>`).join('');
    let svg = '';
    if (h.length < 2) svg = `<div class="mute" style="margin:10px 0">${esc(t('curves.empty'))}</div>`;
    else {
      const W = 720, H = 220, L = 30, R = 8, T = 8, B = 22, t0 = h[0].t, t1 = Math.max(h[h.length - 1].t, t0 + 360), X = x => L + (W - L - R) * (x - t0) / Math.max(1, t1 - t0), Y = v => T + (H - T - B) * (1 - Math.max(0, Math.min(1, v)));
      let g = '';
      for (let v = 0; v <= 1.001; v += 0.25) g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" opacity=".12"/><text x="${L - 4}" y="${Y(v) + 3}" font-size="9" text-anchor="end" fill="currentColor" opacity=".5">${v.toFixed(2)}</text>`;
      const clk = m => { const dm = ((m + (G.world.clock_shift ?? G.E('clock').default_shift)) % 1440 + 1440) % 1440; return String(Math.floor(dm / 60)).padStart(2, '0') + ':' + String(Math.floor(dm % 60)).padStart(2, '0'); };
      const interval = 360 * Math.max(1, Math.ceil((t1 - t0) / (4 * 360)));
      const shift = G.world.clock_shift ?? G.E('clock').default_shift;
      for (let m = Math.ceil((t0 + shift) / interval) * interval - shift; m <= t1; m += interval) {
        const day = Math.floor((m + shift) / 1440) + 1;
        g += `<text x="${X(m)}" y="${H - 6}" font-size="9" text-anchor="${X(m) > W - 65 ? 'end' : X(m) < L + 25 ? 'start' : 'middle'}" fill="currentColor" opacity=".55">D${day} ${clk(m)}</text>`;
      }
      const lines = keys.map((k, i) => {
        if (view.off[k]) return '';
        const pts = h.map(e => [X(e.t), Y(k === 'mood' || k === 'frailty' ? e[k] : e.needs[k])]).filter(q => !isNaN(q[1]));
        return pts.length > 1 ? `<polyline fill="none" stroke="${SERIES_COLORS[i % SERIES_COLORS.length]}" stroke-width="1.6" points="${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}"/>` : '';
      }).join('');
      svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;display:block;margin-top:8px;color:var(--ink)">${g}${lines}</svg>`;
    }
    const allBtns = `<button class="chip" data-call="1">${esc(t('curves.all'))}</button><button class="chip" data-call="0">${esc(t('curves.none'))}</button>`;
    return `<div class="chips" style="margin-top:8px">${pchips}</div><div class="chips" style="margin-top:6px">${allBtns}${schips}</div>${svg}`;
  }
  U.renderFeed = function (force) {
    const all = entries(), list = all.filter(x => !view.who || x.pid === view.who);
    const sig = view.tab + view.cwho + JSON.stringify(view.off) + Object.values(G.hist).map(h => h.length).join() + view.who + view.more + all.length + I.lang + G.people.map(p => p.id + p.person.name + p.story.care_total).join() + U.logTabs.map(x => (x.visible() && x.sig ? x.sig() : '')).join('|');
    const root = $('feed'), bar = $('logBar');
    /* 收起时窗体底部的一行：最新的一件事 */
    if (bar) {
      const last = all.find(x => !QUIET_HIDES.includes(x.e.type)) || all[0];
      bar.innerHTML = `<span class="lgi">📜</span>` + (last ? `<span class="t">${last.e.cm !== undefined ? fmtC(last.e.cm) : fmtT(last.e.t)}</span><span class="who">${esc(nameOf(last.pid))}</span><span class="x">${U.entryHtml(last.e, true)}</span>` : `<span class="mute">${esc(t('feed.empty'))}</span>`) + `<span class="chev">${U.logOpen ? '▾' : '▴'}</span>`;
      if (!bar.dataset.bound) { bar.dataset.bound = '1'; const tog = e => { if (e.target.closest && e.target.closest('a.pl')) return; U.setLogOpen(!U.logOpen); U.renderFeed(true); }; bar.onclick = tog; bar.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(e); } }; applyOpen(); }
    }
    if (!force && root.dataset.sig === sig) return;
    root.dataset.sig = sig;
    const chips = [`<button class="chip ${view.who ? '' : 'on'}" data-w="">${esc(t('feed.all'))}</button>`].concat(G.people.map(p => `<button class="chip ${view.who === p.id ? 'on' : ''}" data-w="${p.id}">${esc(p.person.name)}</button>`)).join('');
    const stat = view.who && G.get(view.who) ? (() => {
      const p = G.get(view.who), n = ty => all.filter(x => x.pid === p.id && x.e.type === ty).length;
      return `<div class="mute stat">${esc(t('feed.stat', { care: p.story.care_total, talk: n('talk'), missed: n('missed') }))}${p.story.revealed ? esc(t('feed.stat_back', { name: p.person.name, n: p.story.cares_back_total })) : ''}</div>`;
    })() : '';
    const extra = U.logTabs.filter(x => x.visible());
    const ids = ['events'].concat(curvesOn() ? ['curves'] : [], extra.map(x => x.id));
    if (!ids.includes(view.tab)) view.tab = 'events';
    const tabBtn = (id, label) => `<button class="chip ${view.tab === id ? 'on' : ''}" data-tab="${id}">${esc(label)}</button>`;
    const tabBtns = ids.length > 1 ? `${tabBtn('events', t('feed.title'))}${curvesOn() ? tabBtn('curves', t('feed.tab_curves')) : ''}${extra.map(x => tabBtn(x.id, x.label())).join('')}` : '';
    /* 上面是标签与看谁的选择，下面是列表 */
    const row = inner => `<div class="logrow"><div class="chips scrollx">${inner}</div></div>`;
    const head = chipsInner => `<div class="loghead">${tabBtns ? row(tabBtns) : ''}${chipsInner ? row(chipsInner) : ''}</div>`;
    const wireFold = () => { applyOpen(); U.sizeLog(); };
    const goTab = () => root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { view.tab = b.dataset.tab; keepScroll = 0; U.renderFeed(true); });
    const cur = extra.find(x => x.id === view.tab);
    if (cur) { root.innerHTML = head('') + '<div class="logscroll">' + cur.render(view) + '</div>'; goTab(); wireFold(); if (cur.bind) cur.bind(root, view); return; }
    if (view.tab === 'curves') {
      root.innerHTML = head('') + '<div class="logscroll">' + renderCurves(root) + '</div>';
      goTab(); wireFold();
      root.querySelectorAll('[data-cw]').forEach(b => b.onclick = () => { view.cwho = b.dataset.cw; U.renderFeed(true); });
      root.querySelectorAll('[data-call]').forEach(b => b.onclick = () => { const p = G.get(view.cwho); const ks = p ? Object.keys(G.needsOf(p)).concat(['mood', 'frailty']) : []; for (const k of ks) view.off[k] = b.dataset.call === '0'; U.renderFeed(true); });
      root.querySelectorAll('[data-ck]').forEach(b => b.onclick = () => { view.off[b.dataset.ck] = !view.off[b.dataset.ck]; U.renderFeed(true); });
      return;
    }
    const rows = list.slice(0, view.more).map(x => `<div class="tl"><span class="t">${x.e.cm !== undefined ? fmtC(x.e.cm) : fmtT(x.e.t)} ${esc(t('feed.day', { n: x.e.day || '?' }))}</span><span class="who">${U.nameLink(x.pid)}</span><span class="pill">${esc(typeName(x.e.type))}</span><span class="x">${U.entryHtml(x.e)}</span></div>`).join('') || `<div class="mute">${esc(t('feed.empty'))}</div>`;
    root.innerHTML = head(chips) +
      `<div class="logscroll">${stat}<div class="tlbox">${rows}` + (list.length > view.more ? `<div class="row" style="margin-top:8px"><button id="moreBtn">${esc(t('feed.more'))}</button></div>` : '') + '</div></div>';
    wireFold();
    goTab();
    root.querySelectorAll('.chip[data-w]').forEach(b => b.onclick = () => { view.who = b.dataset.w; view.more = FIRST; keepScroll = 0; U.renderFeed(true); });
    const mb = $('moreBtn'); if (mb) mb.onclick = () => { view.more += MORE; U.renderFeed(true); };
  };

})(globalThis.CY = globalThis.CY || {});
