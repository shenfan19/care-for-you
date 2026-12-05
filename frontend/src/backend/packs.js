/* 小包后端：设置里 backend_provider 选 pack 时用。frontend/packs 里每个 sim 槽装一个 LM 小包，由 LM 参考引擎的导出页安装，
   打包进 src/data/packs_packed.js。本模块在浏览器里为每个角色、每个槽建一个 LM 核心实例，按 sim 合同推进，和远程后端说的是同一套合同，
   只是传输换成了页面里的函数调用。

   哪些角色用哪个槽：小包的读数经 data/lm/concepts.yaml 对到需求，角色身上有其中任何一项需求，这个槽就为他建核心。
   例如糖尿病小包的读数 glycemic_level 对到需求 sugar，只有得了糖尿病的角色有 sugar。
   写入：角色这一步做过的动作经同一份 concepts.yaml 写成手柄，核心不收的手柄由 core_remote.handlesFor 丢掉。
   读出：读数经 core_remote.fromReadouts 变成需求指令，这些需求由核心驱动，游戏本体不再自己涨。
   钟：核心建好时按游戏当天的分钟数对钟，小包里的默认预设，例如三餐，按这个钟发生。

   事件、台词、谁向谁求助仍由内置后端管。小包没打包、核心没载入或网页从本地文件夹打开时，ready 为 false，路由退回内置后端。
   旧的积分后端 lm.js 和内置后端 local.js 原样保留，设置里可以随时切回去对比。 */
(function (CY) {
  const HERE = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : null;
  const K = CY.packs = { error: null, cores: {}, sims: null, warnings: [], CONTRACT: 1 };   /* const-ok 合同版本 */
  K.boot = async () => { if (!CY.LMCore && HERE) CY.LMCore = (await import(new URL('lm_sim/index.js', HERE).href)).LMCore; };
  if (HERE) K.boot().catch(e => { K.error = String(e && e.message || e); });

  const note = w => { if (!K.warnings.includes(w)) K.warnings.push(w); };
  /* 槽里的 sim 小包，核对合同版本，算出每个小包管哪些需求 */
  K.load = () => {
    if (K.sims) return K.sims;
    const L = CY.lmPacks || { slots: {}, packs: {} }, T = CY.game.T(), cfg = jsyaml.load(T['templates/lm/concepts.yaml']);
    const byConcept = {}; for (const n in cfg.needs) byConcept[cfg.needs[n]] = n;
    K.sims = [];
    for (const [slot, id] of Object.entries(L.slots || {})) {
      const p = L.packs[id];
      if (!p || p.pack.kind !== 'sim') continue;
      if (p.pack.versions.contract !== K.CONTRACT) { note(`${id} 是 sim 合同 ${p.pack.versions.contract}，这里说 ${K.CONTRACT}，不用`); continue; }
      const caps = { readouts: p.pack.readouts, handles: Object.fromEntries(Object.entries(p.pack.handles).map(([c, h]) => [c, { mode: h.mode }])) };
      K.sims.push({ slot, id, model: p.model, bridge: p.bridge, caps, needs: p.pack.readouts.map(c => byConcept[c]).filter(Boolean) });
    }
    return K.sims;
  };
  K.ready = () => !!(CY.LMCore && !K.error && CY.lmPacks && K.load().length);

  const coreFor = (sim, pid, dayMinutes) => {
    const key = sim.slot + '|' + pid;
    let c = K.cores[key];
    if (!c) {
      c = K.cores[key] = new CY.LMCore({ model: sim.model, bridge: sim.bridge });
      const r = c.init({ v: 1, kind: 'init', vocabulary_version: sim.bridge.vocabulary_version, subjects: [{ id: pid, clock: { minute_of_day: dayMinutes } }] });
      for (const w of (r.subjects[0] || {}).warnings || []) note(w);
    }
    return c;
  };

  /* req 是 tick 的 drive 请求；返回 { directives, drives }，格式和远程后端一样 */
  K.drive = req => {
    const G = CY.game, out = { directives: [], drives: {} };
    if (!K.ready() || req.trigger !== 'tick') return out;
    for (const sim of K.load()) {
      const readouts = {};
      for (const s of req.people || []) {
        const p = G.get(s.id);
        if (!p || !sim.needs.some(n => n in p.state.needs)) continue;
        const core = coreFor(sim, s.id, req.world.day_minutes);
        const handles = CY.coreRemote.handlesFor(s.actions || [], sim.caps);
        const r = core.step({ v: 1, kind: 'step', minutes: req.minutes, subjects: [{ id: s.id, handles }] });
        const sub = r.subjects[0] || {};
        for (const w of sub.warnings || []) note(w);
        readouts[s.id] = sub.readouts || {};
      }
      const cr = CY.coreRemote.fromReadouts(readouts, sim.caps);
      out.directives.push(...cr.directives);
      for (const pid in cr.drives) out.drives[pid] = (out.drives[pid] || []).concat(cr.drives[pid]);
    }
    return out;
  };
  K.forget = pid => { for (const k of Object.keys(K.cores)) if (k.endsWith('|' + pid)) delete K.cores[k]; };
  K.reset = () => { K.cores = {}; K.sims = null; };
})(globalThis.CY = globalThis.CY || {});
