/* LM 小包与 opt 宿主。用法：node tests/packs_test.js
   一，小包后端：设置选 pack，一户人家里得糖尿病的爷爷由 frontend/packs 里装的糖尿病小包推进血糖，别的人不建核心；
       血糖这项需求由核心驱动，一天里随小包的三餐预设起落，始终在 0 到 1 之间。
   二，opt 宿主：看护调度经 opt 合同决策，同一份快照和直接调用规则得到同一个分配；槽里装 rule 类 opt 包时包里的参数覆盖配置；
       需要 lm_opt 运行时的包在运行时没载入时退回规则并记警告。 */
const { ctx, CY, G } = require('./harness');
let failed = 0;
const check = (name, ok, detail) => { console.log((ok ? '通过 ' : '失败 ') + name + (detail === undefined ? '' : '  ' + detail)); if (!ok) failed++; };

let a = 2026 >>> 0;
ctx.Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
Math.random = ctx.Math.random;

(async () => {
  let fake = Date.UTC(2026, 9, 28, 0, 0, 0) + 8 * 3600e3; const Real = Date;
  ctx.Date = class extends Real { static now() { return fake; } constructor(...x) { if (x.length) super(...x); else super(fake); } };
  CY.i18n.set('zh-CN'); await G.load();
  for (const [arch, name, cond] of [['paternal_grandpa', '爷爷', ['diabetes']], ['mom', '妈妈'], ['baby', '宝宝']]) await G.createPerson({ arch, name, conditions: cond });
  await G.load(); G.world.intro_done = true; G.cfg.play.condition_models = 'false';
  G.cfg.play.backend_provider = 'pack';
  const lead = G.people.find(p => G.canLead(p)); if (lead) G.setProtagonist(lead.id);
  G.cfg.time.speed = '1'; G.cfg.time.daynight = 'system'; G.DAY.enabled = false; G.lastTick = fake;

  check('小包已打包，槽 diabetes 装着糖尿病小包', CY.lmPacks && CY.lmPacks.slots.diabetes === 'diabetes_care@1');
  check('小包后端就绪', CY.packs.ready(), CY.packs.error || '');
  const gp = G.people.find(p => p.person.name === '爷爷'), mom = G.people.find(p => p.person.name === '妈妈');
  const sugar = [];
  for (let i = 0; i < 1440; i++) { fake += 60000; G.advance(1, false); if (i % 30 === 29) sugar.push(gp.state.needs.sugar); }
  const keys = Object.keys(CY.packs.cores);
  check('只为有血糖需求的角色建核心', keys.length === 1 && keys[0] === 'diabetes|' + gp.id, keys.join(','));
  check('妈妈没有核心', !keys.some(k => k.endsWith('|' + mom.id)));
  check('血糖需求由小包驱动', CY.backend.isDriven(gp.id, 'sugar'));
  const lo = Math.min(...sugar), hi = Math.max(...sugar);
  check('血糖需求一天里有起落，始终在 0 到 1', sugar.every(x => x >= 0 && x <= 1) && hi - lo > 0.01, `最低 ${lo.toFixed(3)} 最高 ${hi.toFixed(3)}`);
  check('小包没有警告', !CY.packs.warnings.length, CY.packs.warnings.join('; '));

  const D = G.dispatch, S = D.snapshot(), C = D.cfg();
  const direct = CY.dispatchPolicy.plan(S, C), viaOpt = CY.opt.decide('dispatch', { v: 1, kind: 'decide', t: S.t, world: S }).world;
  check('经 opt 宿主的分配与直接调用规则相同', JSON.stringify(direct) === JSON.stringify(viaOpt));
  check('默认决策器是内置规则', CY.opt.hello('dispatch').name === 'builtin:dispatch' && CY.opt.hello('dispatch').opt_kind === 'rule');
  const saved = CY.lmPacks;
  CY.lmPacks = { slots: Object.assign({}, saved.slots, { dispatch: 'dispatch_tuned@1' }), packs: Object.assign({}, saved.packs, {
    'dispatch_tuned@1': { pack: { pack_id: 'dispatch_tuned@1', kind: 'opt', versions: { contract: 1 } }, opt: { kind: 'rule', rule: 'dispatch', params: { stick: 0.5 } } } }) };
  const spec = CY.opt.spec('dispatch');
  check('rule 类 opt 包的参数覆盖配置，其余参数保留', spec.params.stick === 0.5 && spec.params.step_minutes === G.S('dispatch').step_minutes && spec.pack === 'dispatch_tuned@1');
  CY.lmPacks.packs['dispatch_tuned@1'].opt = { kind: 'random' };
  const fallback = CY.opt.decide('dispatch', { v: 1, kind: 'decide', t: S.t, world: S });
  check('需要运行时的包在运行时没载入时退回规则并记警告', JSON.stringify(fallback.world) === JSON.stringify(direct) && CY.opt.warnings.some(w => w.includes('lm_opt')));
  CY.lmPacks = saved;

  console.log(failed ? `失败 ${failed} 项` : '全部通过'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
