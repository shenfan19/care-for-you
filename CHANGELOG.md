# Changelog

## Unreleased

- LM Pack 测完血糖后，在角色状态窗显示本次读数及近三天平均值。读数随存档保留。
- 照护动作结束时保留需求的计算归属，避免内置规则额外推进一次。

- Display the latest glucose measurement and three-day average from LM Pack in the character status panel, and keep the measured values in the save.
- Preserve backend ownership of needs when a care action completes to avoid an extra step of built-in need growth.

## 1.2.0, 2026-12-10

### 中文

- 状态曲线改为每游戏整点采样，横轴刻度至少间隔六小时。普通需求请求按周期触发，避免在同一轮饥饿或口渴中重复弹出。LM 身体模型按游戏时钟推进，测试档的提醒频率和游戏倍速不会放大每小时的饥渴增长。
- 点角色动作即可排队。动作按游戏分钟执行，LM 模型按时间线性计算恢复。取消正在执行的动作会保留已生效的部分。
- 左下头像显示可处理的需求，右下显示最多三行的动作队列。灰色动作可提前预约，并会随需求变化着色。
- 加速模式按经过的游戏小时累积工资、退休金和外出收入。

### English

- Sample status at each in-game hour and space chart ticks at least six hours apart. Ordinary need requests rearm after recovery. The LM body follows elapsed game time even when using the faster test notifications.
- Click an action to queue it. The LM model applies relief linearly over game time. Cancelling an active action preserves the relief already applied.
- Requests align with portraits at the bottom left. The queue stacks up to three rows at the bottom right and highlights planned tasks as needs become urgent.
- Wages, pensions and outing income accrue by elapsed game time at every speed.

## 1.1.0, 2026-12-10

### 中文

- LM Pack 导出现在可直接安装到 `frontend/lm`：Care 经 HTTP 启动时读取最新的 slots、模型包、People 参数和 runtime，不需要在本地再 deploy/build；保留 Care 自己的 adapter。新增重复导出与安装指南。
- Care 身体模型更新为 `care_body@5` / `care_body_opt@5`，接入如厕需求、夜尿和频繁排便模型；LM adapter 与 People 派生模型一起同步，内嵌回退包也更新到 `@5`。
- LM Pack 插件分别导出 Model、通用 Sim runtime 与匹配的 Opt 包；修正旧版缓存 deploy API 导致的生成失败，并让页面显示服务器返回的具体错误。
- 新增 Windows 本地调试入口 `run_care.cmd`，在固定的 `127.0.0.1:8782` 提供 HTTP 服务，重启后保持同一浏览器存档来源。`frontend/index.html` 仍是服务入口，不应删除或直接打开来调试 LM runtime。
- 记录的列表改成撑到浏览器窗口底部，整页不用再往下滚；窗体下面剩的地方不够五行时按五行算，比如手机上。原来是固定的屏幕六成或 520 像素。

### English

- Care now loads LM Pack exports directly from `frontend/lm` at HTTP startup: slots, model data, People variants and runtimes need no local redeploy/build. Care's adapter stays in place. Added a repeatable export and installation guide.
- Updated the Care body model to `care_body@5` / `care_body_opt@5`, adding the bathroom need plus nocturia and frequent-stool model channels. The adapter, People variants and embedded fallback pack are synchronized to `@5`.
- LM Pack exports Model data, the generic Sim runtime and its matching Opt pack separately. Fixed build failures with an older cached deploy API and made server errors visible in the plugin page.
- Added `run_care.cmd` for Windows local debugging. It serves HTTP on the stable address `127.0.0.1:8782`, preserving the same browser storage origin across restarts. `frontend/index.html` remains the served entry point; do not delete it or open it directly to debug LM runtime modules.
- The log list now reaches down to the bottom of the browser window, so the page no longer scrolls for it; when less than five rows fit below the game window, as on a phone, it keeps five rows. It used to be a fixed six tenths of the screen or 520 px.

## 1.0.0, 2026-12-10

### 中文

这一版换了后端：全家人的饥饿、口渴、困与几种病带来的需求，默认由 Life Matters 模型库里的健康模拟在浏览器里推进。

- 新增 LM 小包后端，并成为默认后端（已有的存档要在设置的高级设置里把后端改成 pack 一次）：`frontend/lm` 里装的 Life Matters 小包在浏览器里推进全家人的饥饿、口渴、困，以及糖尿病、关节炎、情绪低落带来的需求。身体来自模型库 `models/games/care` 的主模型，几处相互牵连：吃下去的碳水推高血糖，血糖高了更渴，关节疼睡不踏实，情绪低落容易累。做饭、喂水、热敷、陪着说话，凡是游戏里让需求好转的事都作为照护进入模型。婴儿、幼儿、儿童与病情轻重有各自的起点，爷爷用模型库里他自己的人物主文件。`frontend/lm/deploy.yaml` 写向 LM 要哪些小包，`adapter.yaml` 写游戏的需求与动作对应模型的哪个变量，小包与运行时由 LM 参考引擎的 lm_pack 插件部署，打包进页面随版本发布；身体的时间跟着游戏给需求用的时间走，加速档按配速放慢，与内置后端一致；网页从本地文件夹打开时退回内置后端。原有的内置后端和 lm 积分后端保留。
- 记录回到游戏窗体下面：发生的事放在窗体下方的页面里，一直展开，新的在上，往下排；列表高度有上限，手机竖屏是屏幕的六成，宽屏最高 520 像素，在框里滚动，来了新记录也停在你看的位置；一次显示 200 条，“再看一些”每次再加 200 条。宽屏和手机一样，不再收在窗体底部，也不再是手机上的贴底抽屉。
- 看护调度的规则移到 `src/opt`，适配层经 opt 宿主按 Life Matters 的 opt 合同决策，可以换上离线调好参数的 opt 包；默认行为不变。opt 宿主另有 diet 槽，装着由主模型优化块生成的决策包，能借角色的身体试算晚饭的几个选项，按之后一天的平均血糖打分，界面暂不显示。
- 页面打开时向作者自建的匿名计数服务记一次访问，只用来统计访问人数，不发送存档，也不发送任何能识别你的编号；服务器用来当天去重的哈希只保留当天和前一天。关于里的数据与隐私单列一段说明，九种语言都有。
- 加入俄语界面：设置、开局、商店、日历、结算和关于都有俄语，角色名称也有俄语；台词和来客暂时显示英文。
- 网站部署时由 Cloudflare 运行 `node tools/predeploy.js`，自动把卡片和配置的 YAML 打包成页面读取的脚本，检查不通过就不部署。
- 打包配置时把换行统一成 LF，Windows 和 Linux 上打出的脚本完全一致。
- 内置后台挑闲聊台词的日程与几率、生成角色卡时的默认值（房间喜好、爱动程度、起始健康度、主动帮忙）、AI 的人设与技能都改为数据文件夹里可改的 YAML；设置里新增 AI 的 temperature 和 max_tokens。游戏表现不变。
- 年龄阶段的分段（几岁算幼儿、儿童、少年、成人、老人）和各阶段能做什么（当主角、主动帮忙、当看护人、自己出门、上班上学等）写进 classes.yaml，可以在数据文件夹里改。游戏表现不变。

### English

This version changes the backend: hunger, thirst, sleepiness and the needs some conditions bring are moved by default by a health simulation from the Life Matters model library, running in the browser.

- A new LM pack backend, now the default backend (an existing save switches once to pack in the advanced settings): the Life Matters packs installed in `frontend/lm` move hunger, thirst and sleepiness for the whole family, and the needs that diabetes, arthritis and low spirits bring, in the browser. The body comes from the main model in `models/games/care` of the model library, and its parts act on each other: carbohydrate eaten raises the glucose, high glucose makes thirsty, joint pain spoils sleep, and low spirits tire. Cooking, bringing water, a warm pack, a quiet talk, anything in the game that makes a need better, reaches the model as care. Infants, toddlers, children and the severity of a condition have their own starting values, and the grandfather starts from his own person file in the library. `frontend/lm/deploy.yaml` names the packs the game asks LM for, and `adapter.yaml` maps the needs and actions of the game to variables of the model. The packs and runtimes are deployed by the lm_pack plugin of the LM Reference Engine and packed into the page, so they ship with a release; the body runs on the same time the game gives the needs, slowed by the pace in the fast modes as the built-in backend is; a page opened from a local folder falls back to the built-in backend. The built-in and lm backends stay.
- The log is back below the game window: what happened sits in the page under the window, always open, newest first. The list has a height limit, six tenths of the screen on a phone held upright and at most 520 px on a wide screen, and scrolls in its box, staying where you are when new entries arrive; it shows 200 entries, and More adds 200 each time. The same on wide screens and phones, no longer folded into the bottom of the window or a bottom sheet on phones.
- The rule of care dispatch moved to `src/opt`; the adapter decides through the opt host by the opt contract of Life Matters, so an opt pack with parameters tuned offline can replace them. The default behaviour is unchanged. The opt host also has a diet slot holding a decider made from the optimization block of the main model; it tries the choices for dinner on the body of a character and scores them by the mean glucose of the day after. The interface does not show it yet.
- Opening the page records one visit with the author’s own anonymous counting service, used only to count visitors; no save and no identifier are sent, and the hash the server uses to count a visitor once a day is kept only for that day and the next. Data and privacy in About explains this in its own paragraph in all nine languages.
- Added a Russian interface: settings, the opening, the shop, the calendar, the day summary and About are in Russian, and so are the character names; dialogue and visitors show in English for now.
- Cloudflare now runs `node tools/predeploy.js` when it deploys the site: it packs the card and config YAML into the scripts the page loads and stops the deployment if a check fails.
- Config packing normalizes line endings to LF, so Windows and Linux produce the same scripts.
- The idle-line schedule and chances of the built-in backend, the defaults used when character cards are generated (room preferences, restlessness, starting health, helping) and the AI persona and skills are now editable YAML in the data folder; settings gain AI `temperature` and `max_tokens`. Gameplay is unchanged.
- Age stage boundaries and what each stage can do (lead, help on their own, act as a caregiver, go out alone, go to work or school, and so on) are now written in `classes.yaml` and can be edited in the data folder. Gameplay is unchanged.

## 0.73.2, 2026-11-19

### 中文

- 游戏顶栏、浏览器标签页和分享图统一显示英文名 Care for You。
- 简中、繁中、日文和韩文的「关于」与 README 导读收录中文副名「宜室宜家」。
- 作者页使用 The Past Is Yet to Come 的正式英文名和游戏官网链接。

### English

- Use Care for You as the single title in the game header, browser tab and share cards across all languages.
- Show 宜室宜家 in About and the Simplified Chinese, Traditional Chinese, Japanese and Korean README guides.
- The author page links to the current website for The Past Is Yet to Come under its full English title.
