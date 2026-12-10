/* opt 宿主：游戏里所有“下一步做什么”的决策都经这里，按 LM 的 opt 合同第 2 版说话。适配层发 decide 消息，宿主按槽找到决策器，回 choices 消息。
   决策器不改任何状态，只给选择，执行仍由适配层负责。合同见 LM 参考引擎 lm_pack 插件的 README_lm_pack.md。

   槽：
     dispatch   看护调度，一次决定整个家里谁去照看谁。快照放在 decide 的 world 里，分配放在 choices 的 world 里。
                默认是本文件夹的规则 dispatch_policy.js，参数取 templates/system.yaml 的 dispatch 段。
                frontend/lm 的 slots.json 里 dispatch 槽装了 rule 类的 opt 包时，包里的 params 覆盖同名参数，用来换上离线调好的参数。
     diet       晚饭吃什么。frontend/lm 里装的 opt 包来自模型库主模型的优化块，目标是选定之后一天的平均血糖；
                advise 把事件的几个选项经 adapter.yaml 写成输入，借这个角色的身体核心逐个试算，回每个选项的得分。

   规则类决策器是纯函数，这里直接调用，从本地文件夹打开网页时也能用。加权、试算、查表类的决策器在 lm/runtime/opt 的 lm-opt 运行时里，
   是 ES 模块，只在网页经由 http 打开时载入；载不进来时宿主退回规则，并记一条警告。 */
(function (CY) {
  const HERE = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : null;
  const O = CY.opt = { CONTRACT: 2, warnings: [], runtime: null };   /* const-ok 合同版本 */
  /* 规则：名字到函数，函数收 decide 消息和参数，回 { world } */
  O.rules = {
    dispatch: (msg, params) => { const P = CY.dispatchPolicy; return { world: P.plan(msg.world, P.config(params)) }; },
  };
  /* 每个槽的默认决策器与默认参数从哪里来 */
  const DEFAULTS = { dispatch: () => ({ kind: 'rule', rule: 'dispatch', params: CY.game.S('dispatch') }) };

  O.boot = async () => { if (!O.runtime && HERE) O.runtime = await import(new URL('../../lm/runtime/opt/index.js', HERE).href); };
  if (HERE) O.boot().catch(e => { O.warnings.push('lm-opt 运行时没有载入：' + (e && e.message || e)); });

  const note = w => { if (!O.warnings.includes(w)) O.warnings.push(w); };
  /* 槽里装的 opt 包：packs_packed.js 由 tools/build_packs.js 从 frontend/lm 打包 */
  O.packOf = slot => {
    const L = CY.lmPacks, id = L && L.slots && L.slots[slot], p = id && L.packs[id];
    if (!p) return null;
    if (p.pack.kind !== 'opt') { note(`槽 ${slot} 装的 ${id} 不是 opt 包，用默认决策器`); return null; }
    if (p.pack.versions.contract !== O.CONTRACT) { note(`${id} 是 opt 合同 ${p.pack.versions.contract}，这里说 ${O.CONTRACT}，用默认决策器`); return null; }
    return p;
  };
  /* 这个槽现在用的决策器说明 */
  O.spec = slot => {
    const base = DEFAULTS[slot] ? DEFAULTS[slot]() : null, p = O.packOf(slot);
    if (!p) return base;
    if (p.opt.kind === 'rule') return Object.assign({}, base, p.opt, { params: Object.assign({}, base && base.params, p.opt.params || {}), pack: p.pack.pack_id });
    return Object.assign({}, p.opt, { pack: p.pack.pack_id });
  };
  O.hello = slot => {
    const s = O.spec(slot);
    return s ? { v: O.CONTRACT, kind: 'hello', name: s.pack || ('builtin:' + slot), opt_kind: s.kind, deterministic: true, snapshot: false } : null;
  };
  /* decide：msg 是 opt 合同的 decide 消息，返回 choices 消息。ports.forecast 是试算类决策器要的预测口 */
  O.decide = (slot, msg, ports) => {
    const s = O.spec(slot);
    if (!s) throw new Error('没有这个决策槽：' + slot);
    if (s.kind === 'rule') {
      const rule = O.rules[s.rule];
      if (!rule) throw new Error('没有这条规则：' + s.rule);
      const out = rule(msg, s.params || {});
      return { v: O.CONTRACT, kind: 'choices', subjects: out.subjects || [], world: out.world, warnings: out.warnings || [] };
    }
    if (O.runtime) return O.runtime.makeOpt(s, Object.assign({ rules: O.rules }, ports || {})).decide(msg);
    note(`${s.pack} 需要 lm-opt 运行时，没有载入，用默认决策器`);
    const base = DEFAULTS[slot] && DEFAULTS[slot]();
    if (!base) return { v: O.CONTRACT, kind: 'choices', subjects: [], warnings: O.warnings.slice() };
    const out = O.rules[base.rule](msg, base.params);
    return { v: O.CONTRACT, kind: 'choices', subjects: out.subjects || [], world: out.world, warnings: O.warnings.slice() };
  };
  /* advise：给一个角色的几个选项打分。choices 是 [{ id, actions: [动作或选择的编号] }]，动作经 adapter.yaml 写成小包的输入。
     回 { choice, scores }，scores 每个选项一个目标值向量，越小越好；这个槽没装 opt 包、角色没有身体核心或运行时没载入时回 null。 */
  O.advise = (slot, pid, choices) => {
    const p = O.packOf(slot), body = p && CY.packs && CY.packs.coreFor(pid);
    if (!p || !body || !O.runtime) return null;
    if (p.pack.for_signature !== body.sim.pack.signature) { note(`${p.pack.pack_id} 是给 ${p.pack.for_sim} 做的，身体槽装的是 ${body.sim.id}`); return null; }
    const candidates = choices.map(c => ({ id: c.id, writes: CY.packs.writesFor({ actions: (c.actions || []).map(id => ({ id, source: 'opt' })) }, body.sim, false) }));
    const outputs = body.core.read([pid]).subjects[0].outputs;
    const r = O.decide(slot, { v: O.CONTRACT, kind: 'decide', t: CY.game.world.game_minutes, seed: 0, subjects: [{ id: pid, outputs, candidates }] },
      { forecast: O.runtime.forecastFromCore(body.core) });
    for (const w of r.warnings || []) note(w);
    const s = r.subjects[0] || {};
    return { choice: s.choice, scores: s.scores || {} };
  };
})(globalThis.CY = globalThis.CY || {});
