const assert = require('node:assert/strict');
const { CY, G, ctx } = require('./harness');

(async () => {
  let now = Date.UTC(2026, 11, 10);
  const RealDate = Date;
  ctx.Date = class extends RealDate {
    static now() { return now; }
    constructor(...args) { super(...(args.length ? args : [now])); }
  };
  let seed = 2026;
  ctx.Math.random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32);
  await G.load();
  await G.createPerson({ arch: 'paternal_grandpa', name: '爷爷', conditions: ['diabetes'] });
  await G.createPerson({ arch: 'mom', name: '妈妈' });
  await G.load();
  const grandpa = G.people.find(p => p.person.name === '爷爷');
  G.setProtagonist(G.people.find(p => p.person.name === '妈妈').id);
  G.cfg.play.backend_provider = 'pack';
  G.cfg.interrupt.frequency = 'normal';
  G.cfg.time.speed = '60';
  G.world.story_pending = false;
  G.setClock(8 * 60 + 15);
  G.lastTick = now;
  G.nextAt = now;
  G.advance(5, false);
  G.setNeed(grandpa, 'hunger', 0.65);
  G.setNeed(grandpa, 'thirst', 0.65);
  G.setClock(8 * 60 + 15);
  const requests = { hunger: new Set(), thirst: new Set() };
  for (let minute = 0; minute < 16 * 60 + 45; minute++) {
    now += 1000;
    G.tick();
    const req = G.req[grandpa.id];
    if (req && req.need in requests) requests[req.need].add(req);
  }
  assert.ok(Object.values(requests).some(set => set.size > 0), 'scenario exercises actual requests');
  for (const set of Object.values(requests)) assert.ok(set.size <= 4, 'ordinary need requests are hours apart');
  assert.equal(G.dayMinutes(), 60);
  assert.equal(G.hist[grandpa.id].length, 17);
  assert.ok(G.hist[grandpa.id].every(row => (row.t + G.world.clock_shift) % 60 === 0));
  console.log('08:15–01:00 requests:', Object.fromEntries(Object.entries(requests).map(([k, v]) => [k, v.size])));

  G.advance(5, false);
  G.setNeed(grandpa, 'thirst', 0.8);
  G.advance(5, false);
  const before = grandpa.state.needs.thirst;
  const careCount = grandpa.story.care_total;
  assert.ok(before < 0.3);
  assert.ok(G.queueCare(grandpa.id, 'water'));
  assert.ok(G.queueCare(grandpa.id, 'water'));
  assert.ok(G.queueCare(grandpa.id, 'chat'));
  const [first, pending, next] = G.careQueue();
  assert.equal(first.duration, 3);
  assert.equal(CY.coreNeeds.careFraction(3, 0, 1), 1 / 3);
  assert.ok(G.removeCare(pending));
  G.advance(1, false);
  assert.equal(first.elapsed, 1);
  assert.ok(grandpa.state.needs.thirst > before + 0.2 && grandpa.state.needs.thirst < before + 0.4);
  assert.ok(G.removeCare(first));
  assert.equal(grandpa.story.care_total, careCount);
  G.advance(5, false);
  assert.equal(G.careQueue()[0], next);
  assert.equal(next.elapsed, 5);
  assert.ok(grandpa.state.needs.thirst > before + 0.15 && grandpa.state.needs.thirst < before + 0.4);
  G.advance(15, false);
  assert.equal(G.careQueue().length, 0);
  assert.equal(grandpa.story.care_total, careCount + 1);

  G.queueCare(grandpa.id, 'chat');
  G.advance(5, false);
  G.save(true);
  const id = grandpa.id;
  await G.load();
  assert.equal(G.careQueue()[0].pid, id);
  assert.equal(G.careQueue()[0].elapsed, 5);
  G.advance(5, true);
  assert.equal(G.careQueue()[0].elapsed, 5);
  G.advance(15, false);
  assert.equal(G.careQueue().length, 0);

  G.canAutoAct = () => false;
  const mom = G.protagonist();
  const hydration = () => CY.packs.cores.body.variables(mom.id).water_deficit;
  G.cfg.time.speed = '60';
  G.cfg.interrupt.frequency = 'normal';
  G.setClock(10 * 60);
  G.setNeed(mom, 'thirst', 0.4);
  G.advance(5, false);
  const initial = hydration();
  G.advance(5, false);
  const normal = hydration() - initial;
  G.cfg.time.speed = '240';
  G.cfg.interrupt.frequency = 'test';
  const acceleratedStart = hydration();
  G.advance(5, false);
  assert.ok(normal > 0 && Math.abs(hydration() - acceleratedStart - normal) < 1e-9, String([initial, normal, acceleratedStart, hydration()]));
  G.cfg.time.speed = '60';
  assert.equal(G.econHours(60), 1);
  G.cfg.time.speed = '240';
  assert.equal(G.econHours(60), 1);
  console.log('Care queue, partial relief, saving, hourly curves and time-based income passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
