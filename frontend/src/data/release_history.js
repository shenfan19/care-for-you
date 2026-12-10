/* Release notes bundled by tools/release.py. */
globalThis.CY.releaseHistory = [
  {
    "version": "1.2.0",
    "date": "2026-12-10",
    "notes": "### 中文\n\n- 状态曲线改为每游戏整点采样，横轴刻度至少间隔六小时。普通需求请求按周期触发，避免在同一轮饥饿或口渴中重复弹出。\n- 点角色动作即可排队。动作按游戏分钟执行，LM 模型按时间线性计算恢复。取消正在执行的动作会保留已生效的部分。\n- 左下头像显示可处理的需求，右下显示最多三行的动作队列。灰色动作可提前预约，并会随需求变化着色。\n- 加速模式按经过的游戏小时累积工资、退休金和外出收入。\n\n### English\n\n- Sample status at each in-game hour and space chart ticks at least six hours apart. Ordinary need requests rearm after recovery.\n- Click an action to queue it. The LM model applies relief linearly over game time. Cancelling an active action preserves the relief already applied.\n- Requests align with portraits at the bottom left. The queue stacks up to three rows at the bottom right and highlights planned tasks as needs become urgent.\n- Wages, pensions and outing income accrue by elapsed game time at every speed.\n"
  },
  {
    "version": "1.1.0",
    "date": "2026-12-10",
    "notes": "### 中文\n\n- Care 通过 HTTP 启动时从 frontend/lm 直接读取最新 LM 包，无需本地 deploy/build。\n- 身体模型升级到 care_body@5，加入如厕、夜尿与频繁排便模拟。\n- LM Pack 导出 Model、通用 Sim runtime 和配套 Opt；新增 Windows run_care.cmd 与重复安装指南。\n\n### English\n\n- Care loads the latest LM exports directly from frontend/lm over HTTP, with no local redeploy/build.\n- The body model is now care_body@5, adding bathroom, nocturia and frequent-stool simulation.\n- LM Pack exports Model data, the generic Sim runtime and matching Opt. Added the Windows run_care.cmd launcher and repeatable install guide.\n"
  },
  {
    "version": "0.73.2",
    "date": "2026-11-19",
    "notes": "### \u4e2d\u6587\n\n- \u6e38\u620f\u9876\u680f\u3001\u6d4f\u89c8\u5668\u6807\u7b7e\u9875\u548c\u5206\u4eab\u56fe\u7edf\u4e00\u663e\u793a\u82f1\u6587\u540d Care for You\u3002\n- \u7b80\u4e2d\u3001\u7e41\u4e2d\u3001\u65e5\u6587\u548c\u97e9\u6587\u7684\u300c\u5173\u4e8e\u300d\u4e0e README \u5bfc\u8bfb\u6536\u5f55\u4e2d\u6587\u526f\u540d\u300c\u5b9c\u5ba4\u5b9c\u5bb6\u300d\u3002\n- \u4f5c\u8005\u9875\u4f7f\u7528 The Past Is Yet to Come \u7684\u6b63\u5f0f\u82f1\u6587\u540d\u548c\u6e38\u620f\u5b98\u7f51\u94fe\u63a5\u3002\n\n### English\n\n- Use Care for You as the single title in the game header, browser tab and share cards across all languages.\n- Show \u5b9c\u5ba4\u5b9c\u5bb6 in About and the Simplified Chinese, Traditional Chinese, Japanese and Korean README guides.\n- The author page links to the current website for The Past Is Yet to Come under its full English title.\n"
  },
  {
    "version": "0.73.1",
    "date": "2026-11-19",
    "notes": "## \u4e2d\u6587\n\n- \u66f4\u65b0\u4e86\u5fc3\u5f62 Logo\uff0c\u5305\u62ec\u6e38\u620f\u9875\u7709\u3001\u6d4f\u89c8\u5668\u6807\u7b7e\u9875\u56fe\u6807\u548c\u53ef\u5b89\u88c5\u7f51\u9875\u5e94\u7528\u56fe\u6807\u3002\n- \u95f2\u7f6e\u89d2\u8272\u4f1a\u9762\u5411\u5c4f\u5e55\u3002\u8d70\u52a8\u65f6\u968f\u79fb\u52a8\u65b9\u5411\u8f6c\u8eab\uff0c\u529e\u516c\u65f6\u770b\u5411\u4e66\u684c\u3002\n- \u6e38\u620f\u6807\u9898\u65c1\u73b0\u5728\u663e\u793a\u7248\u672c\u53f7\u3002\u300c\u5173\u4e8e\u300d\u65b0\u589e\u300c\u66f4\u65b0\u65e5\u5fd7\u300d\u6807\u7b7e\uff0c\u53ef\u67e5\u770b\u6700\u8fd1\u4e09\u4e2a\u7248\u672c\uff0c\u5e76\u8865\u5145\u4e86\u65e9\u671f\u7248\u672c\u548c\u5b58\u6863\u517c\u5bb9\u6027\u8bf4\u660e\u3002\n- \u66f4\u65b0\u4e86\u90e8\u5206\u9700\u6c42\u3001\u5fc3\u60c5\u548c\u75be\u75c5\u7684\u8ba1\u7b97\u3002\u8bfb\u53d6\u5b58\u6863\u65f6\u4f1a\u4fdd\u7559\u539f\u6765\u7684\u65e5\u671f\u3002\n\n## English\n\n- Updated the heart logo in the game header, browser tab, and installed web app.\n- Idle characters face the screen. They turn in the direction they walk and face their desks while working.\n- The game title now shows the version. About has an Update notes tab for the latest three releases and explains what early updates may mean for saved games.\n- Updated how some needs, mood, and conditions are calculated. Loading a save preserves its original dates.\n"
  },
  {
    "version": "0.73.0",
    "date": "2026-11-06",
    "notes": "Changes since v0.71.0:\n\n- release 0.73.0: lead character auto care, share card QR, game name unified\n- author page: drop the side-project sentence\n\nMIT licensed. Art by Kenney (CC0), see the README for credits.\n"
  }
];
