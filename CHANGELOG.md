# Changelog

## Unreleased

### 中文

- 新增 LM 小包后端：设置的高级设置里后端选 pack，`frontend/packs` 里装的 Life Matters 小包在浏览器里推进对应的需求，现装的糖尿病小包推进得糖尿病角色的血糖需求。小包由 LM 参考引擎的导出页安装，打包进页面随版本发布；网页从本地文件夹打开时退回内置后端。原有的内置后端和 lm 积分后端保留。
- 看护调度的规则移到 `src/opt`，适配层经 opt 宿主按 Life Matters 的 opt 合同决策，可以换上离线调好参数的 opt 包；默认行为不变。
- 页面打开时向作者自建的匿名计数服务记一次访问，只用来统计访问人数，不发送存档，也不发送任何能识别你的编号；服务器用来当天去重的哈希只保留当天和前一天。关于里的数据与隐私单列一段说明，九种语言都有。
- 加入俄语界面：设置、开局、商店、日历、结算和关于都有俄语，角色名称也有俄语；台词和来客暂时显示英文。
- 网站部署时由 Cloudflare 运行 `node tools/predeploy.js`，自动把卡片和配置的 YAML 打包成页面读取的脚本，检查不通过就不部署。
- 打包配置时把换行统一成 LF，Windows 和 Linux 上打出的脚本完全一致。
- 内置后台挑闲聊台词的日程与几率、生成角色卡时的默认值（房间喜好、爱动程度、起始健康度、主动帮忙）、AI 的人设与技能都改为数据文件夹里可改的 YAML；设置里新增 AI 的 temperature 和 max_tokens。游戏表现不变。
- 年龄阶段的分段（几岁算幼儿、儿童、少年、成人、老人）和各阶段能做什么（当主角、主动帮忙、当看护人、自己出门、上班上学等）写进 classes.yaml，可以在数据文件夹里改。游戏表现不变。

### English

- A new LM pack backend: choose pack as the backend in the advanced settings, and the Life Matters packs installed in `frontend/packs` move the needs they answer in the browser; the diabetes pack installed now moves the blood sugar need of a character with diabetes. Packs are installed by the export page of the LM Reference Engine and packed into the page, so they ship with a release; a page opened from a local folder falls back to the built-in backend. The built-in and lm backends stay.
- The rule of care dispatch moved to `src/opt`; the adapter decides through the opt host by the opt contract of Life Matters, so an opt pack with parameters tuned offline can replace them. The default behaviour is unchanged.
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
