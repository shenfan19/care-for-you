/* 把 frontend/lm 里的 LM 小包打包成内嵌副本 frontend/src/data/packs_packed.js。
   frontend/lm 是游戏与 LM 的接口文件夹：deploy.yaml 写向 LM 要哪些小包，adapter.yaml 写游戏的名字与模型变量的对照，这两份手写；
   slots.json、packs/ 与 runtime/ 由 LM 参考引擎的 lm_pack 插件部署写入，游戏不手改。
     node tools/build_packs.js            打包
     node tools/build_packs.js --check    只检查：脚本和文件夹对不上，或者槽里的小包缺文件，退出码为 1
   HTTP 页面会直接读取 frontend/lm；此脚本为发布内嵌副本和本地文件副本服务。LM runtime 是 ES 模块，页面必须通过 http(s) 打开。 */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'frontend');
const dir = path.join(root, 'lm'), out = path.join(root, 'src', 'data', 'packs_packed.js');
const fail = m => { console.error('错误：' + m); process.exit(1); };
const CONTENT = { sim: ['model.json', 'people.json'], opt: ['opt.json'] };
const KEY = { 'model.json': 'model', 'people.json': 'people', 'opt.json': 'opt' };

const read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const slotsFile = path.join(dir, 'slots.json'), adapterFile = path.join(dir, 'adapter.yaml');
const slots = fs.existsSync(slotsFile) ? (read(slotsFile).slots || {}) : {};
const adapter = fs.existsSync(adapterFile) ? fs.readFileSync(adapterFile, 'utf8').split(String.fromCharCode(13, 10)).join(String.fromCharCode(10)) : '';
const packs = {};
for (const [slot, id] of Object.entries(slots).sort()) {
  if (packs[id]) continue;
  const pd = path.join(dir, 'packs', id);
  if (!fs.existsSync(path.join(pd, 'pack.json'))) fail(`槽 ${slot} 装的 ${id} 在 frontend/lm/packs 里没有`);
  const pack = read(path.join(pd, 'pack.json')), entry = { pack };
  for (const f of CONTENT[pack.kind] || fail(`${id} 的种类 ${pack.kind} 不认识`)) {
    if (!fs.existsSync(path.join(pd, f))) fail(`${id} 缺 ${f}`);
    entry[KEY[f]] = read(path.join(pd, f));
  }
  packs[id] = entry;
}
const js = `/* 由 tools/build_packs.js 生成，不要手改。源头是 frontend/lm，由 LM 参考引擎的 lm_pack 插件部署写入 */
(function (CY) {
  CY.lmPacks = ${JSON.stringify({ slots, packs, adapter })};
})(globalThis.CY = globalThis.CY || {});
`;
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').split(String.fromCharCode(13, 10)).join(String.fromCharCode(10)) : '';
  if (cur !== js) fail('packs_packed.js 和 frontend/lm 对不上，运行 node tools/build_packs.js');
  console.log('小包打包：一致，' + Object.keys(packs).length + ' 个小包，' + Object.keys(slots).length + ' 个槽');
} else { fs.writeFileSync(out, js, 'utf8'); console.log('已打包 ' + Object.keys(packs).length + ' 个小包到 packs_packed.js：' + Object.entries(slots).map(([s, id]) => s + '=' + id).join('，')); }
