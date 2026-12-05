/* 把 frontend/packs 里的 LM 小包打包成浏览器里用的脚本 frontend/src/data/packs_packed.js。
   frontend/packs 是小包文件夹：slots.json 写每个角色槽装哪个小包，旁边每个小包一个文件夹，由 LM 参考引擎的导出页写入，游戏不手改。
   导出页装完小包会自动运行本工具；部署前 tools/predeploy.js 也会运行并检查。
     node tools/build_packs.js            打包
     node tools/build_packs.js --check    只检查：脚本和文件夹对不上，或者槽里的小包缺文件，退出码为 1
   只打包槽里用到的小包。网页从本地文件夹直接打开时读不了别的文件，所以要打包成脚本。 */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'frontend');
const dir = path.join(root, 'packs'), out = path.join(root, 'src', 'data', 'packs_packed.js');
const fail = m => { console.error('错误：' + m); process.exit(1); };
const CONTENT = { sim: ['model.json', 'bridge.json'], opt: ['opt.json'] };
const KEY = { 'model.json': 'model', 'bridge.json': 'bridge', 'opt.json': 'opt' };

const read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const slotsFile = path.join(dir, 'slots.json');
const slots = fs.existsSync(slotsFile) ? (read(slotsFile).slots || {}) : {};
const packs = {};
for (const [slot, id] of Object.entries(slots).sort()) {
  if (packs[id]) continue;
  const pd = path.join(dir, id);
  if (!fs.existsSync(path.join(pd, 'pack.json'))) fail(`槽 ${slot} 装的 ${id} 在 frontend/packs 里没有`);
  const pack = read(path.join(pd, 'pack.json')), entry = { pack };
  for (const f of CONTENT[pack.kind] || fail(`${id} 的种类 ${pack.kind} 不认识`)) {
    if (!fs.existsSync(path.join(pd, f))) fail(`${id} 缺 ${f}`);
    entry[KEY[f]] = read(path.join(pd, f));
  }
  packs[id] = entry;
}
const js = `/* 由 tools/build_packs.js 生成，不要手改。源头是 frontend/packs，由 LM 参考引擎的导出页写入 */
(function (CY) {
  CY.lmPacks = ${JSON.stringify({ slots, packs })};
})(globalThis.CY = globalThis.CY || {});
`;
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').split(String.fromCharCode(13, 10)).join(String.fromCharCode(10)) : '';
  if (cur !== js) fail('packs_packed.js 和 frontend/packs 对不上，运行 node tools/build_packs.js');
  console.log('小包打包：一致，' + Object.keys(packs).length + ' 个小包，' + Object.keys(slots).length + ' 个槽');
} else { fs.writeFileSync(out, js, 'utf8'); console.log('已打包 ' + Object.keys(packs).length + ' 个小包到 packs_packed.js：' + Object.entries(slots).map(([s, id]) => s + '=' + id).join('，')); }
