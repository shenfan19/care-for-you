/* 小包后端：设置里 backend_provider 选 pack 时用。frontend/lm 是游戏与 LM 的接口文件夹，由 LM 参考引擎的 lm_pack 插件导出：
   HTTP 页面启动时直接读取 lm/slots.json、packs/、adapter.yaml 和 runtime/；本地构建仍可用 packs_packed.js 作为离线数据副本。
   本模块在浏览器里为每个 sim 槽建一个 lm-sim 核心，每个角色是其中一个主体，按 sim 合同第 2 版推进，用的是 LM 模型自己的变量名。
   游戏的状态与照护写进模型，模型的输出写回需求，测量动作会记录状态窗口使用的血糖读数。

   哪些角色进核心：adapter.yaml 的 species 里的物种，身上有 needs 里任何一项需求。
   起点：people.json 里的预设依次叠加，年龄段 stage_<阶段>，病情 <疾病>_<轻重>，再是与角色卡编号同名的人物主文件；
         然后按角色的病设开关参数，按个性速率倍数设 speed 参数。钟对到游戏当天的分钟数。
   照护：每项需求，游戏这一步把水平拉高了多少，就写进它的 relief 输入，凡是动了需求的动作、事件、来客都算；第一步把模型对齐到游戏的值。
   写入：另有动作写的输入，例如吃药、热敷、陪着说话；state 与 world 按快照字段每步写入，例如睡着、住院、钟点。小包不收的输入丢掉并记警告。
   读出：输出变量是需求的水平，1 满足，0 见底，直接成为需求指令，这些需求由核心驱动，游戏本体不再自己涨。

   事件、台词、谁向谁求助仍由内置后端管。HTTP 页面读取不到导出包或运行时没载入时，路由退回内置后端。 */
(function (CY) {
  const HERE = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : null;
  const K = CY.packs = { error: null, cores: {}, sims: null, adapter: null, emitted: {}, warnings: [], CONTRACT: 2 };   /* const-ok 合同版本 */
  const note = w => { if (!K.warnings.includes(w)) K.warnings.push(w); };
  K.loadFromFolder = async () => {
    if (!HERE || typeof location === 'undefined' || !/^https?:$/.test(location.protocol)) return false;
    const lm = new URL('../../lm/', HERE);
    const slotsResponse = await fetch(new URL('slots.json', lm), { cache: 'no-store' });
    if (!slotsResponse.ok) return false;
    const slotData = await slotsResponse.json(), slots = slotData.slots || {};
    if (!Object.keys(slots).length) return false;
    const adapterResponse = await fetch(new URL('adapter.yaml', lm), { cache: 'no-store' });
    if (!adapterResponse.ok) throw new Error(`adapter.yaml: HTTP ${adapterResponse.status}`);
    const packs = {};
    for (const id of new Set(Object.values(slots))) {
      if (typeof id !== 'string' || !/^[A-Za-z0-9_.@-]+$/.test(id)) throw new Error(`invalid LM pack id: ${id}`);
      const packUrl = new URL(`packs/${encodeURIComponent(id)}/`, lm);
      const packResponse = await fetch(new URL('pack.json', packUrl), { cache: 'no-store' });
      if (!packResponse.ok) throw new Error(`${id}/pack.json: HTTP ${packResponse.status}`);
      const pack = await packResponse.json(), entry = { pack };
      const files = pack.kind === 'sim' ? { model: 'model.json', people: 'people.json' }
        : pack.kind === 'opt' ? { opt: 'opt.json' } : null;
      if (!files) throw new Error(`${id}: unknown pack kind ${pack.kind}`);
      for (const [key, file] of Object.entries(files)) {
        const response = await fetch(new URL(file, packUrl), { cache: 'no-store' });
        if (!response.ok) throw new Error(`${id}/${file}: HTTP ${response.status}`);
        entry[key] = await response.json();
      }
      packs[id] = entry;
    }
    CY.lmPacks = { slots, packs, adapter: await adapterResponse.text() };
    K.sims = null;
    K.adapter = null;
    K.cores = {};
    return true;
  };
  K.boot = () => {
    if (K.bootPromise) return K.bootPromise;
    K.bootPromise = (async () => {
      try { await K.loadFromFolder(); }
      catch (e) {
        const warning = `读取 frontend/lm 失败，使用页面内嵌包：${e && e.message || e}`;
        note(warning);
        if (typeof console !== 'undefined' && console.warn) console.warn(warning);
      }
      if (!CY.lmSim && HERE) CY.lmSim = await import(new URL('../../lm/runtime/sim/index.js', HERE).href);
    })();
    return K.bootPromise;
  };
  if (HERE) K.boot().catch(e => { K.error = String(e && e.message || e); });

  const clamp01 = x => Math.min(1, Math.max(0, x));
  const at = (obj, path) => String(path).split('.').reduce((o, k) => (o === undefined || o === null ? undefined : o[k]), obj);
  const asNumber = x => (typeof x === 'number' ? x : x ? 1 : 0);
  K.config = () => {
    if (!K.adapter) {
      const a = (CY.lmPacks && CY.lmPacks.adapter) ? jsyaml.load(CY.lmPacks.adapter) : null;
      K.adapter = Object.assign({ species: [], relief_min: 0, needs: {}, actions: {}, state: {}, world: {}, conditions: {}, rates: {} }, a || {});
    }
    return K.adapter;
  };
  // Reuse the game's labels, measurement actions and bands for the same glucose outputs.
  let glucoseSpecs;
  const glucoseReadouts = pid => {
    const p = CY.game.get(pid), body = K.coreFor(pid, 'body');
    if (!p || !(p.person.conditions || []).includes('diabetes') || !body) return [];
    if (!glucoseSpecs) {
      const adapter = CY.game.T()['templates/lm/adapter/cond_diabetes.yaml'];
      glucoseSpecs = jsyaml.load(adapter).care.readouts;
    }
    return glucoseSpecs.filter(r => Object.hasOwn(body.sim.pack.outputs, r.value));
  };
  K.measure = (pid, action) => {
    const specs = glucoseReadouts(pid).filter(r => r.reveal_by.includes(action));
    if (!specs.length) return;
    const { core } = K.coreFor(pid, 'body');
    const outputs = core.read([pid]).subjects[0].outputs;
    const state = CY.game.get(pid).state;
    for (const r of specs) {
      const value = outputs[r.value];
      if (Number.isFinite(value)) (state.pack_measurements ||= {})[r.id] = value;
    }
  };
  K.readouts = pid => {
    const specs = glucoseReadouts(pid);
    if (!specs.length) return [];
    const measured = CY.game.get(pid).state.pack_measurements || {};
    return specs.map(r => {
      const value = Number.isFinite(measured[r.id]) ? measured[r.id] : null;
      const band = value === null ? null : r.bands.find(b => b.upto === undefined || value <= b.upto);
      return {
        id: r.id, label: r.label, label_en: r.label_en, unit: r.unit, decimals: r.decimals ?? 0,
        reveal_by: r.reveal_by, value, tone: band?.tone, word: band?.word, word_en: band?.word_en,
      };
    });
  };

  /* 槽里的 sim 小包，核对合同版本，算出每个小包管哪些需求 */
  K.load = () => {
    if (K.sims) return K.sims;
    const L = CY.lmPacks || { slots: {}, packs: {} }, A = K.config();
    K.sims = [];
    for (const [slot, id] of Object.entries(L.slots || {})) {
      const p = L.packs[id];
      if (!p || p.pack.kind !== 'sim') continue;
      if (p.pack.versions.contract !== K.CONTRACT) { note(`${id} 是 sim 合同 ${p.pack.versions.contract}，这里说 ${K.CONTRACT}，不用`); continue; }
      const needs = {};
      for (const [n, m] of Object.entries(A.needs)) {
        if (!(m.out in p.pack.outputs)) { note(`需求 ${n} 对到的 ${m.out} 不是 ${id} 的输出`); continue; }
        if (m.relief && !(m.relief in p.pack.inputs)) { note(`需求 ${n} 的照护输入 ${m.relief} 不是 ${id} 的输入`); continue; }
        needs[n] = m;
      }
      K.sims.push({ slot, id, pack: p.pack, model: p.model, people: p.people || {}, needs });
    }
    return K.sims;
  };
  K.ready = () => !!(CY.lmSim && !K.error && CY.lmPacks && K.load().length);

  const coreOf = sim => K.cores[sim.slot] || (K.cores[sim.slot] = new CY.lmSim.LMCore({ model: sim.model, pack: sim.pack }));
  /* 这个角色进不进这个槽的核心，管哪几项需求 */
  const needsOf = (sim, s, p) => {
    const A = K.config();
    if (A.species.length && !A.species.includes(s.species)) return [];
    return Object.keys(sim.needs).filter(n => n in p.state.needs);
  };
  /* 角色的起点：预设叠加，再按病与个性设参数 */
  K.subjectFor = (sim, s, dayMinutes) => {
    const A = K.config(), P = sim.people, overrides = {};
    let seed = null;
    const use = name => { const e = P[name]; if (!e) return; Object.assign(overrides, e.overrides || {}); if (e.seed !== undefined && e.seed !== null) seed = e.seed; };
    use('stage_' + s.stage);
    for (const c of s.conditions || []) { const sev = ((s.cond_set || {})[c] || {}).severity; if (sev) use(c + '_' + sev); }
    use(s.card);
    for (const [c, v] of Object.entries(A.conditions)) if (v in sim.model.variables) overrides[v] = (s.conditions || []).includes(c) ? 1 : 0;
    for (const [n, v] of Object.entries(A.rates)) if (v in sim.model.variables && s.rate_mult && typeof s.rate_mult[n] === 'number') overrides[v] = s.rate_mult[n];
    return { id: s.id, overrides, seed, clock: { minute_of_day: dayMinutes } };
  };
  /* 一个角色这一次推进的写入：照护、动作，加按快照字段每步写的输入。withState 为 false 时只写动作，给 opt 试算候选用 */
  K.writesFor = (s, sim, withState, world) => {
    const A = K.config(), out = [], inputs = sim.pack.inputs;
    for (const a of s.actions || []) for (const w of A.actions[a.id] || []) {
      if (!(w.var in inputs)) { note(`动作 ${a.id} 写的 ${w.var} 不是 ${sim.id} 的输入`); continue; }
      out.push({ var: w.var, value: w.value, source: a.source || 'player' });
    }
    if (withState === false) return out;
    for (const [v, spec] of Object.entries(A.state)) {
      const x = at(s, spec.from);
      if (!(v in inputs) || x === undefined || x === null) continue;
      out.push({ var: v, value: spec.flip ? 1 - asNumber(x) : asNumber(x), source: 'event' });
    }
    for (const [v, path] of Object.entries(A.world)) { const x = at(world || {}, path); if (v in inputs && typeof x === 'number') out.push({ var: v, value: x, source: 'event' }); }
    /* 照护量记下后就算交给了模型，基准改成游戏现在的值，模型这次没走一步时也不会重复计入 */
    const last = K.emitted[s.id] = K.emitted[s.id] || {};
    for (const n of needsOf(sim, s, CY.game.get(s.id) || { state: { needs: s.needs || {} } })) {
      const m = sim.needs[n], now = (s.needs || {})[n];
      if (!m.relief || typeof now !== 'number' || typeof last[n] !== 'number') continue;
      const d = now - last[n];
      if (Math.abs(d) > A.relief_min) { out.push({ var: m.relief, value: d, source: 'player' }); last[n] = now; }
    }
    return out;
  };

  /* 仿真与正常游玩用同一个身体时钟，需求提醒频率不改变身体的增长速率。 */
  /* req 是 tick 的 drive 请求；返回 { directives, drives }，格式和远程后端一样 */
  K.drive = req => {
    const G = CY.game, out = { directives: [], drives: {} };
    if (!K.ready() || req.trigger !== 'tick') return out;
    for (const sim of K.load()) {
      const core = coreOf(sim), subjects = [], mine = {};
      for (const s of req.people || []) {
        const p = G.get(s.id);
        if (!p) continue;
        const needs = needsOf(sim, s, p);
        if (!needs.length) continue;
        mine[s.id] = needs;
        if (!core.subjects.has(String(s.id))) {
          const r = core.add(K.subjectFor(sim, s, req.world.day_minutes));
          for (const w of r.warnings || []) note(w);
          K.emitted[s.id] = Object.fromEntries(needs.map(n => [n, r.outputs[sim.needs[n].out]]));
        }
        subjects.push({ id: s.id, writes: K.writesFor(s, sim, true, req.world) });
      }
      if (!subjects.length) continue;
      const before = Object.fromEntries(subjects.map(x => [x.id, core.read([x.id]).subjects[0].t]));
      const r = core.step({ v: K.CONTRACT, kind: 'step', minutes: req.minutes, subjects });
      for (const sub of r.subjects) {
        for (const w of sub.warnings || []) note(w);
        const emitted = K.emitted[sub.id] = K.emitted[sub.id] || {};
        /* 模型这次没走满一步时输出还是旧的，不写回需求，游戏刚做的照护不被盖掉；需求仍算由核心驱动，游戏不自己涨 */
        const moved = sub.t !== before[sub.id];
        for (const n of mine[sub.id] || []) {
          (out.drives[sub.id] = out.drives[sub.id] || []).push(n);
          const x = sub.outputs[sim.needs[n].out];
          if (!moved || typeof x !== 'number' || !isFinite(x)) continue;
          emitted[n] = clamp01(x);
          out.directives.push({ op: 'need_set', person: sub.id, need: n, value: emitted[n] });
        }
      }
    }
    return out;
  };
  /* 某个 sim 槽里这个角色的核心，给 opt 的预测口用；角色还没有主体时为 null */
  K.coreFor = (pid, slot) => {
    for (const sim of K.load()) if ((!slot || sim.slot === slot) && K.cores[sim.slot] && K.cores[sim.slot].subjects.has(String(pid))) return { core: K.cores[sim.slot], sim };
    return null;
  };
  K.forget = pid => { for (const c of Object.values(K.cores)) c.remove(pid); delete K.emitted[pid]; };
  K.reset = () => { K.cores = {}; K.sims = null; K.adapter = null; K.emitted = {}; };
})(globalThis.CY = globalThis.CY || {});
