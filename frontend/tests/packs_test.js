/* LM 小包与 opt 宿主。用法：node tests/packs_test.js
   一，小包后端：设置选 pack，全家人类由 frontend/lm 里部署的身体小包推进饥饿、口渴、困与各自疾病的需求；爷爷用模型库里他的人物主文件，
       宝宝用婴儿预设，病的开关按角色的病设；做饭给爷爷吃，照护经 relief 进模型，饱腹回升，碳水推高血糖；测血糖让需求回到满。
   二，opt 宿主：看护调度经 opt 合同第 2 版决策，同一份快照和直接调用规则得到同一个分配；槽里装 rule 类 opt 包时包里的参数覆盖配置；
       需要 lm-opt 运行时的包在运行时没载入时退回规则并记警告。
   三，晚饭：diet 槽的 opt 包来自主模型的优化块，借爷爷的身体核心试算三道晚饭，清淡的得分最好，试算后身体不变。 */
const { ctx, CY, G, fs, vm, path, root } = require('./harness');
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
  const lead = G.people.find(p => p.person.name === '妈妈'); G.setProtagonist(lead.id);
  G.cfg.time.speed = '1'; G.cfg.time.daynight = 'system'; G.DAY.enabled = false; G.lastTick = fake;

  const L = CY.lmPacks, body = 'care_body@5';
  check('小包已打包，body 槽是身体小包，diet 槽是它的决策包', L && L.slots.body === body && L.slots.diet === 'care_body_opt@5');
  check('小包是 sim 合同 2，输入输出用模型的变量名', L.packs[body].pack.versions.contract === 2 && 'relief_hunger' in L.packs[body].pack.inputs && 'hunger_level' in L.packs[body].pack.outputs);
  check('小包后端就绪', CY.packs.ready(), CY.packs.error || '');
  const gp = G.people.find(p => p.person.name === '爷爷'), mom = G.people.find(p => p.person.name === '妈妈'), baby = G.people.find(p => p.person.name === '宝宝');
  const sugar = [], hunger = [];
  for (let i = 0; i < 1440; i++) { fake += 60000; G.advance(1, false); if (i % 30 === 29) { sugar.push(gp.state.needs.sugar); hunger.push(mom.state.needs.hunger); } }
  const core = CY.packs.cores.body;
  check('全家人类都进了身体核心', core && [gp, mom, baby].every(p => core.subjects.has(p.id)), core ? core.subjects.size + ' 个主体' : '没有核心');
  const v = id => core.variables(id);
  check('爷爷用模型库人物主文件的值，糖尿病开关按他的病打开', v(gp.id).dm_sens === L.packs[body].people.paternal_grandpa.overrides.dm_sens && v(gp.id).has_diabetes === 1);
  check('妈妈没有病，三个病的开关都关着', v(mom.id).has_diabetes === 0 && v(mom.id).has_arthritis === 0 && v(mom.id).has_depress === 0);
  check('宝宝用婴儿的预设，饿得更快', v(baby.id).k_hunger === L.packs[body].people.stage_infant.overrides.k_hunger && v(baby.id).k_hunger > v(mom.id).k_hunger);
  check('饥饿、口渴、困、测血糖都由小包驱动', ['hunger', 'thirst', 'rest'].every(n => CY.backend.isDriven(mom.id, n)) && CY.backend.isDriven(gp.id, 'sugar'));
  check('一天里需求有起落，始终在 0 到 1', sugar.concat(hunger).every(x => x >= 0 && x <= 1) && Math.max(...hunger) - Math.min(...hunger) > 0.01, `妈妈饥饿 ${Math.min(...hunger).toFixed(2)} 到 ${Math.max(...hunger).toFixed(2)}`);
  const sat0 = v(gp.id).satiety, glu0 = v(gp.id).dm_glucose;
  check('能给爷爷做饭', G.perform(gp.id, 'meal'));
  for (let i = 0; i < 10; i++) { fake += 60000; G.advance(1, false); }
  check('做饭给爷爷吃，照护进了模型，饱腹回升', v(gp.id).satiety > sat0 + 0.3, `${sat0.toFixed(2)} → ${v(gp.id).satiety.toFixed(2)}`);
  check('吃下去的碳水推高爷爷的血糖', v(gp.id).dm_glucose > glu0 + 20, `${glu0.toFixed(0)} → ${v(gp.id).dm_glucose.toFixed(0)}`);
  check('游戏里的饥饿与模型的输出一致', Math.abs(gp.state.needs.hunger - v(gp.id).hunger_level) < 0.01);
  // The earlier full-day run can include autonomous measurements.
  delete gp.state.pack_measurements;
  const glucoseRows = () => CY.backend.readouts(gp.id);
  check('测量前小包血糖和平均值隐藏', glucoseRows().length === 2 && glucoseRows().every(r => r.value === null));
  check('能给爷爷排队测血糖', G.queueCare(gp.id, 'sugar'));
  for (let i = 0; i < 4; i++) { fake += 60000; G.advance(1, false); }
  check('测量完成前读数仍隐藏', glucoseRows().every(r => r.value === null));
  fake += 60000; G.advance(1, false);
  const measured = glucoseRows().map(r => r.value);
  check('完成测量即记录小包的血糖和三天平均', measured[0] === v(gp.id).dm_glucose && measured[1] === v(gp.id).dm_avg);
  CY.ui = { esc: String, pickLang: (r, key) => r[key] };
  vm.runInContext(fs.readFileSync(path.join(root, 'src/ui/people.js'), 'utf8'), ctx);
  const panel = CY.ui.observeHtml(gp);
  check('角色状态窗显示小包的两项读数和单位', measured.every(x => panel.includes(x.toFixed(0) + ' mg/dL')));
  check('测血糖经照护让需求回到满', gp.state.needs.sugar > 0.95, gp.state.needs.sugar.toFixed(3));
  const sleeper = mom; G.setNeed(sleeper, 'rest', 0.8);
  const wasRest = v(gp.id).sleep_pressure; gp.state.needs.rest = 0.2; G.act[gp.id] = 'sleeping';
  const isSleeping = G.isSleeping; G.isSleeping = p => p === gp || isSleeping(p);
  const pp = CY.protocol.person; CY.protocol.person = (p, o) => Object.assign(pp(p, o), p === gp ? { sleeping: true } : {});
  for (let i = 0; i < 60; i++) { fake += 60000; G.advance(1, false); }
  CY.protocol.person = pp; G.isSleeping = isSleeping;
  check('睡着时困意在模型里回落，休息回升', v(gp.id).asleep !== undefined && gp.state.needs.rest > 0.3, `休息 ${gp.state.needs.rest.toFixed(2)}`);
  check('随时间推进保留最近一次测量值', glucoseRows().every((r, i) => r.value === measured[i]));
  G.canAutoAct = () => false;
  G.setClock(10 * 60);
  const hungry = [gp, mom].map(p => G.need(p, 'hunger'));
  G.queueCare(gp.id, 'pet');
  G.advance(2, false);
  check('照护动作完成保留全家的小包需求驱动', !G.careQueue().length && [gp, mom].every(p => CY.backend.isDriven(p.id, 'hunger')));
  G.advance(1, false);
  check('下一步不会给全家多算一次内置饥饿', [gp, mom].every((p, i) => G.need(p, 'hunger') === hungry[i]));
  G.advance(2, false);
  check('小包没有警告', !CY.packs.warnings.length, CY.packs.warnings.join('; '));

  const D = G.dispatch, S = D.snapshot(), C = D.cfg();
  const direct = CY.dispatchPolicy.plan(S, C), viaOpt = CY.opt.decide('dispatch', { v: 2, kind: 'decide', t: S.t, world: S }).world;
  check('经 opt 宿主的分配与直接调用规则相同', JSON.stringify(direct) === JSON.stringify(viaOpt));
  check('默认决策器是内置规则', CY.opt.hello('dispatch').name === 'builtin:dispatch' && CY.opt.hello('dispatch').opt_kind === 'rule');
  const saved = CY.lmPacks;
  CY.lmPacks = Object.assign({}, saved, { slots: Object.assign({}, saved.slots, { dispatch: 'dispatch_tuned@1' }), packs: Object.assign({}, saved.packs, {
    'dispatch_tuned@1': { pack: { pack_id: 'dispatch_tuned@1', kind: 'opt', versions: { contract: 2 } }, opt: { kind: 'rule', rule: 'dispatch', params: { stick: 0.5 } } } }) });
  const spec = CY.opt.spec('dispatch');
  check('rule 类 opt 包的参数覆盖配置，其余参数保留', spec.params.stick === 0.5 && spec.params.step_minutes === G.S('dispatch').step_minutes && spec.pack === 'dispatch_tuned@1');
  CY.lmPacks.packs['dispatch_tuned@1'].opt = { kind: 'weighted' };
  const runtime = CY.opt.runtime; CY.opt.runtime = null;
  const fallback = CY.opt.decide('dispatch', { v: 2, kind: 'decide', t: S.t, world: S });
  check('需要运行时的包在运行时没载入时退回规则并记警告', JSON.stringify(fallback.world) === JSON.stringify(direct) && CY.opt.warnings.some(w => w.includes('lm-opt')));
  CY.opt.runtime = runtime; CY.lmPacks = saved;

  const before = JSON.stringify(core.variables(gp.id));
  const advice = CY.opt.advise('diet', gp.id, [{ id: 'pork', actions: ['carb_heavy'] }, { id: 'fish', actions: [] }, { id: 'porridge', actions: ['carb_low'] }]);
  check('晚饭三个选项都有得分', advice && ['pork', 'fish', 'porridge'].every(k => Array.isArray(advice.scores[k])), JSON.stringify(advice));
  check('清淡的杂粮粥让之后一天的平均血糖最低，红烧肉最高', advice.choice === 'porridge' && advice.scores.porridge[0] < advice.scores.fish[0] && advice.scores.fish[0] < advice.scores.pork[0],
    ['pork', 'fish', 'porridge'].map(k => k + ' ' + advice.scores[k][0].toFixed(1)).join('，'));
  check('试算之后爷爷的身体不变', JSON.stringify(core.variables(gp.id)) === before);

  G.setProtagonist(gp.id);
  check('主角能给自己排队测血糖', G.queueCare(gp.id, 'selfsugar'));
  G.advance(5, false);
  const selfMeasured = glucoseRows()[0].value;
  check('自测血糖会更新最近一次读数', selfMeasured === v(gp.id).dm_glucose && selfMeasured !== measured[0]);
  G.save(true);
  await G.load();
  G.advance(5, false);
  check('读数随存档保留', glucoseRows()[0].value === selfMeasured);
  console.log(failed ? `失败 ${failed} 项` : '全部通过'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
