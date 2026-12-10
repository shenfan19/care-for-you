# Care for You（宜室宜家）

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

一款可以放在工作窗口旁边的居家照料游戏。家里的人、宠物和植物各有自己的作息。有人想喝水、想聊两句，或想有人陪伴时，你可以停下手头的事照看一下，再回去做自己的事。游戏没有分数和失败惩罚。

## 游玩

[在浏览器游玩](https://careforyou.dev/?lang=zh-CN)。Windows 本地调试请双击项目根目录的 `run_care.cmd`，然后打开命令窗口显示的 `http://127.0.0.1:8782/`。运行期间保持命令窗口打开。这个 HTTP 入口会加载 `frontend/lm/` 里的 LM runtime 和导出包；`frontend/index.html` 是服务器使用的游戏入口，不要删除或直接双击调试 LM pack。其他系统可在项目根目录运行 `node tools/serve_local.js`。

## 文档

[访客玩法](docs/visitors.md) · [游戏许可](LICENSE)
