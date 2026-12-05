/* opt 宿主：游戏里所有“下一步做什么”的决策都经这里，按 LM 的 opt 合同说话。适配层发 decide 消息，宿主按角色槽找到决策器，回 choices 消息。
   决策器不改任何状态，只给选择，执行仍由适配层负责。合同见 LM 参考引擎 game_bridge 插件的 docs/README_opt_interface.md。

   角色槽：
     dispatch   看护调度，一次决定整个家里谁去照看谁。快照放在 decide 的 world 里，分配放在 choices 的 world 里。
                默认是本文件夹的规则 dispatch_policy.js，参数取 templates/system.yaml 的 dispatch 段。
                小包文件夹 packs 的 slots.json 里 dispatch 槽装了 rule 类的 opt 包时，包里的 params 覆盖同名参数，用来换上离线调好的参数。

   规则类决策器是纯函数，这里直接调用，从本地文件夹打开网页时也能用。随机、试算、查表类的决策器在 lm_opt 运行时里，是 ES 模块，
   只在网页经由 http 打开时载入；载不进来时宿主退回规则，并记一条警告。 */
(function (CY) {
  const HERE = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : null;
  const O = CY.opt = { CONTRACT: 1, warnings: [], runtime: null };   /* const-ok 合同版本 */
  /* 规则：名字到函数，函数收 decide 消息和参数，回 { world } */
  O.rules = {
    dispatch: (msg, params) => { const P = CY.dispatchPolicy; return { world: P.plan(msg.world, P.config(params)) }; },
  };
  /* 每个槽的默认决策器与默认参数从哪里来 */
  const DEFAULTS = { dispatch: () => ({ kind: 'rule', rule: 'dispatch', params: CY.game.S('dispatch') }) };

  O.boot = async () => { if (!O.runtime && HERE) O.runtime = await import(new URL('lm_opt/index.js', HERE).href); };
  if (HERE) O.boot().catch(e => { O.warnings.push('lm_opt 运行时没有载入：' + (e && e.message || e)); });

  const note = w => { if (!O.warnings.includes(w)) O.warnings.push(w); };
  /* 槽里装的 opt 包：packs_packed.js 由 tools/build_packs.js 从 frontend/packs 打包 */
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
  /* decide：msg 是 opt 合同的 decide 消息，返回 choices 消息 */
  O.decide = (slot, msg) => {
    const s = O.spec(slot);
    if (!s) throw new Error('没有这个决策槽：' + slot);
    if (s.kind === 'rule') {
      const rule = O.rules[s.rule];
      if (!rule) throw new Error('没有这条规则：' + s.rule);
      const out = rule(msg, s.params || {});
      return { v: O.CONTRACT, kind: 'choices', subjects: out.subjects || [], world: out.world, warnings: out.warnings || [] };
    }
    if (O.runtime) return O.runtime.makeOpt(s, { rules: O.rules }).decide(msg);
    note(`${s.pack} 需要 lm_opt 运行时，没有载入，用默认决策器`);
    const base = DEFAULTS[slot]();
    const out = O.rules[base.rule](msg, base.params);
    return { v: O.CONTRACT, kind: 'choices', subjects: out.subjects || [], world: out.world, warnings: O.warnings.slice() };
  };
})(globalThis.CY = globalThis.CY || {});
