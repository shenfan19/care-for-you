# Care 的 LM 模型导出与安装

这份指南记录从 Life Matters Reference Engine 的 **LM Pack** 插件生成 Care 可运行文件的重复操作。当前 Care 版本为 **1.1.0**，身体模拟包为 `care_body@5`。通过 HTTP 打开游戏时，它会在启动阶段读取 `frontend/lm/`，不需要玩家运行构建命令或等待浏览器解压。

## 哪些包需要生成

1. **Model Pack**：Care 身体模型、完整输入输出接口，以及选中的 People 派生参数。
2. **Sim runtime**：通用模拟驱动，与模型选择无关；下载一次即可。
3. **Opt**：所选模型的优化决策器。Care 的优化块存在时才可下载，并且要与同一次生成的 Model Pack 使用相同模型和 People 选择。

Care 仍有自己的 `frontend/lm/adapter.yaml`，它负责把游戏需求和照护动作映射到模型变量。模型包提供模型变量及接口，adapter 提供 Care 的映射；安装时必须保留 adapter。

## 导出步骤

1. 在 LM Engine 打开 **LM Pack** 插件。
2. 选择 `games/care/care_body`。选中的 People 派生项会被编入 Model Pack；只有需要 Care 特殊起始参数的人物/阶段才选择。要复现仓库当前配置，可参照 `frontend/lm/deploy.yaml` 中列出的 People，并在 Model 与 Opt 导出时保持相同选择。
3. 点击 **Build Model Pack 并下载**、**下载 Sim runtime**、**Build Opt 并下载**。保存三个 ZIP。
4. 如果换了模型或 People 选择，重新生成 Model Pack 和 Opt；Sim runtime 不必重生成。

## 安装到 Care 项目

1. 关闭正在运行的本地 Care 页面/开发服务器（如果文件被占用或仍显示旧内容）。
2. 分别解压 ZIP，并将 ZIP 里的 `lm/` 合并到 Care 项目的 `frontend/lm/`。例如：`lm/packs/...` 应放在 `frontend/lm/packs/...`。
3. 覆盖新导出的 `packs/`、`slots.json`、`deploy.yaml` 和 runtime 文件；**保留 `frontend/lm/adapter.yaml`**。Opt ZIP 的 slots 中包含 body 与 diet 配对信息，按最后一个解压 Opt ZIP 的顺序安装即可。
4. 重新启动本地服务器并刷新网页。Care 会在首次游戏加载前读取文件；不需要运行 `build_packs.js`。若浏览器还显示旧文件，清除缓存或重启开发服务器后再刷新。

Windows 本地运行时，双击 Care 项目根目录的 `run_care.cmd`：

```powershell
run_care.cmd
```

打开命令窗口打印的 `http://127.0.0.1:8782/` 地址，并保持命令窗口运行。其他系统可在项目根目录运行 `node tools/serve_local.js`。LM runtime 是 JavaScript 模块，不能通过双击 `frontend/index.html` 的 `file://` 地址加载；这种打开方式会退回内置规则。固定端口也让本地浏览器存档在重新运行 CMD 后继续使用。

## 发布与当前状态

开发时 HTTP 服务直接读取 `frontend/lm/`。准备发布或更新内嵌副本时，在项目根目录运行：

```powershell
node tools/build_packs.js
node tools/predeploy.js
```

目前仓库里的 `frontend/lm/slots.json` 指向 `care_body@2` 和 `care_body_opt@2`。它们是仓库现存的已部署包；模型库更新后要按上面的步骤重新导出、解压安装，才能让 Care 使用新的模型版本。导出插件应为每次下载显示成功或具体错误；若 API 返回错误，页面会显示后端的 `detail`，不再留空。

## 快速确认

- `frontend/lm/slots.json` 中有 `body` 与 `diet` 槽。
- `frontend/lm/packs/<body>/pack.json` 的 `kind` 是 `sim`，`packs/<opt>/pack.json` 的 `kind` 是 `opt`。
- `frontend/lm/runtime/sim/` 和 `frontend/lm/runtime/opt/` 存在。
- 通过 HTTP 刷新后，Care 的开发者/控制台没有 `读取 frontend/lm 失败` 或 runtime 导入错误。
- `adapter.yaml` 仍是 Care 仓库原有映射文件。
