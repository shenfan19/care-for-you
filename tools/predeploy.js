/* 部署前运行：node tools/predeploy.js
   先把卡片、配置的 YAML 和 frontend/lm 的 LM 小包重新打包成脚本，再检查：打包的脚本和 YAML 一致，规则代码里没有新增常数，调度，统计，配置的测试通过。
   任何一步不通过就以非零状态退出，不让部署。
   HTTP 页面直接读取 frontend/lm；脚本副本用于发布检查和内嵌回退，LM runtime 仍需经 HTTP(s) 加载。 */
const { execFileSync } = require('child_process'), path = require('path');
const run = (label, args) => { process.stdout.write(label + '：'); try { const out = execFileSync(process.execPath, args, { cwd: path.join(__dirname, '..'), encoding: 'utf8' }); console.log(out.trim().split('\n').pop()); } catch (e) { console.error('不通过\n' + (e.stdout || '') + (e.stderr || '')); process.exit(1); } };
run('打包卡片', ['tools/build_cards.js']);
run('打包配置', ['tools/build_config.js']);
run('配置与脚本一致', ['tools/build_config.js', '--check']);
run('打包小包', ['tools/build_packs.js']);
run('小包与脚本一致', ['tools/build_packs.js', '--check']);
run('规则代码里没有新增常数', ['tools/lint_constants.js', '--check']);
run('配置测试', ['frontend/tests/config_test.js']);
console.log('部署前检查全部通过');
