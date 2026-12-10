/* 简体中文语言包。需求名、动作名、疾病名以模板 YAML 里的中文为准，所以这里不重复。设置项的说明以 ini.js 里的中文为准。 */
CY.i18n.register('zh-CN', {
  'about.preview_title': "关于早期版本",
  'about.preview_changes': "随着功能增加，游戏规则、道具效果和操作结果都可能变化。我们会尽量保留你的进度，但遇到较大的更新，旧存档可能无法继续使用。",
  'app.title': 'Care for You',
            'hdr.save': '存档与下载',   'hdr.settings': '设置', 'hdr.about': '关于',
      'btn.status': '状态', 'status.selfdo_plain': '自己能做的', 'btn.add': '＋ 添加', 'btn.cancel': '取消', 'btn.close': '关闭', 'btn.save': '保存', 'btn.later': '待会儿',
  'room.empty': '这里还没有人。', 'room.away': '让{name}先离开桌面', 'room.bar': '心情 {mood}%　虚弱 {frail}%',
  'ask.own': '自己说……', 'ask.send': '说', 'pick.reroll': '都不像', 'nudge.yes': '好，我去', 'nudge.no': '晚点', 'unit.sec': '{n}秒',

  'clock.dh': '{d} 天 {h} 小时', 'clock.hm': '{h} 小时 {m} 分', 'clock.m': '{m} 分钟',

  'bar.away': '{name}暂时离开', 'bar.recall': '叫回来',
  'feed.title': '发生的事', 'feed.all': '大家', 'feed.stat': '一共照顾了 {care} 次，谈话 {talk} 次，没赶上 {missed} 次',
  'feed.stat_back': '，{name}给你的心意 {n} 次', 'feed.day': '第 {n} 天', 'feed.empty': '还没有发生什么。', 'feed.more': '再看一些',
  'fmt.datetime': '{m}月{d}日 {hh}:{mm}',
  'said.you': '你',   'said.nobody': '还没有角色。',
  'type.care': '照顾', 'type.talk': '谈话', 'type.missed': '没赶上', 'type.cares_back': '心意', 'type.glance': '看了你一眼', 'type.event': '事件',
  'type.frail': '虚弱', 'type.recovered': '缓过来', 'type.reveal': '那一刻', 'type.picked': '记起的话', 'type.nudge': '提醒',

  'add.group_family': '家人和朋友', 'add.group_animal': '动物', 'add.name_ph': '名字，例如 阿牛',
  'add.pronoun': '称呼', 'add.age': '年龄', 'add.skin': '肤色', 'add.haircolor': '发色',   'add.cloth': '衣服', 'add.cond': '基础疾病', 'add.cond_none': '无', 'add.ok': '添加',
  'pron.he': '他', 'pron.she': '她', 'pron.it': '它',   'glasses.none': '无', 'glasses.round': '圆框', 'glasses.square': '方框',
  'hair.short': '短发', 'hair.long': '长发', 'hair.bob': '齐肩', 'hair.ponytail': '马尾', 'hair.bun': '发髻', 'hair.curly': '卷发', 'hair.bald': '光头',
  'theme.auto': '跟随系统', 'theme.light': '浅色', 'theme.dark': '深色', 'lang.auto': '跟随浏览器',
  'arch.me': '我',

  'ob.title': '你有什么人要照顾吗？', 'ob.sub': '选一个开始就行，之后随时可以再添加。',   'ob.added': '已添加：{names}', 'ob.start': '开始', 'ob.skip': '先看看，以后再加', 'sep.list': '、',
  'preset.trio.label': '试试看：爷爷、宝宝和一只猫', 'preset.trio.note': '三种不同的节奏，适合先熟悉一下',
  'preset.elder.label': '一位需要陪伴的老人', 'preset.elder.note': '有糖尿病，会有吃药和饮食的小选择',
  'preset.pet.label': '只养一只猫', 'preset.pet.note': '最轻的开始',
  'preset.name.paternal_grandpa': '爷爷', 'preset.name.daughter': '宝宝', 'preset.name.cat': '团子',

  'sec.interrupt': '打扰', 'sec.time': '时间', 'sec.player': '称呼', 'sec.interaction': '互动', 'sec.ui': '界面', 'sec.privacy': '隐私', 'sec.account': '账号', 'sec.ai': 'AI 接入',
  'set.title': '设置', 'set.look': "外观", 'set.theme': '明暗', 'set.lang': '语言',
  'set.data': '数据位置', 'set.data_note': '{where}。所有数据都是明文文件，选文件夹时请确认它不会被同步到别人能看到的地方。',
  'set.folder': '选择数据文件夹', 'set.restore': '补回缺失的初始文件', 'ob.random': '随机生成', 'ob.custom': '自己搭配', 'ob.back': '返回', 'preset.selfcare.label': '一个人住，照顾自己', 'preset.selfcare.note': '单身独居，你就是那个人：按时吃药、测血糖、做饭、休息', 'preset.name.self': '我', 'corner.money_tip': '钱。点开可以请保姆', 'corner.music_tip': '音乐。点一下开或关', 'set.figure': '人物造型', 'figure.dressed': '穿衣小豆', 'sec.audio': '声音', 'set.advanced': '高级设置', 'set.danger': '删除', 'set.wipe_note': '删除本机上的全部游戏数据，包括所有角色和记录。',
  'set.wipe': '删除全部本地数据', 'set.folder_had': '已切换到该文件夹里已有的数据', 'set.folder_copied': '已把当前数据复制到该文件夹', 'set.restored': '补回了 {n} 个文件',
  'wipe.title': '删除全部本地数据', 'wipe.body': '这会清除这台设备上的所有角色、记录和设置，无法恢复。',
  'wipe.save_first': '先下载存档', 'wipe.sure': '我知道删除后无法恢复', 'wipe.go': '删除',

  'save.title': '存档与下载',
  'save.s1': '保存游戏记录', 'save.s1_note': '下载一个 zip，里面是全部数据文件、两份表格和一份说明，以后可以导入回来，也可以拿去备份或迁移。',
  'save.s1_btn': '下载存档', 'save.s2': '下载本地运行包', 'save.s2_note': '下载整个游戏程序，解压后双击 index.html 就能在本机运行，不需要联网，也不需要服务器。',
  'save.s2_btn': '下载运行包', 'save.s2_with': '同时附上我的存档', 'save.s2_working': '正在打包……',
  'save.s2_fail': '打包失败。从本地文件打开的页面读不到程序文件，请从网址打开游戏再下载。',
  'save.s3': '导入存档', 'save.s3_note': '选择之前下载的存档 zip。文件只在本机读取，不会上传到任何地方。',
  'save.s4': '云端同步', 'save.s4_note': '暂未开放。将来如果有账号，也只在你明确同意后才会上传，并且随时可以撤回和删除。',
  'import.err_zip': '这不是一个有效的 zip 文件。', 'import.err_empty': '这个 zip 里没有可以导入的游戏数据。', 'import.err_newer': '这个存档来自更新的版本，当前版本读不了。',
  'import.found': '找到 {n} 个角色：{names}', 'import.manifest': '来自版本 {v}，保存于 {at}', 'import.rejected': '有 {n} 个文件路径不合规或格式有误，已跳过。',
  'import.merge': '合并，只加入当前没有的角色', 'import.replace': '覆盖，用存档替换当前全部数据', 'import.backup': '导入前先下载当前存档作为备份', 'import.go': '导入',
  'import.confirm_replace': '覆盖会替换当前的全部数据，确定吗？', 'import.done': '导入完成，写入了 {n} 个文件。',
  'csv.person': '角色', 'csv.time': '时间', 'csv.who': '谁说的', 'csv.lib': '库编号', 'csv.ans': '预设回答序号', 'csv.text': '原文', 'csv.day': '游戏天数', 'csv.type': '类型',
  'pack.readme': 'Care for You {version} 本地运行包\n\n1. 解压到任意文件夹。\n2. 双击 index.html。建议用桌面版 Chrome 或 Edge。\n3. 如果包里有 my-save.zip，打开后点右上角的存档与下载，选择导入存档，选这个文件。\n\n数据只保存在你的设备上，不会上传。',

  'gate.fail': '打不开存储', 'gate.perm': '上次你选了数据文件夹 {name}。浏览器需要你再确认一次访问权限。', 'gate.continue': '继续使用这个文件夹', 'gate.browser': '改用浏览器内部存储',

  'about.title': '关于 Care for You', 'about.tab_about': '关于', 'about.tab_privacy': '隐私与免责', 'about.tab_credits': '致谢与许可', 'about.tab_version': '版本',
  'about.p1': '手停一停，照看一下家里人。你在工作，他们会不定时来叫你一声。没有分数，也没有惩罚。',
  'about.p2': '这是一个个人项目，以 MIT 许可证发布。',
  'set.time_mode': '时间',
  "set.time_mode_note": "标准模式下现实 1 秒等于游戏 1 分钟。收入和照护进度随游戏时间推进。",
  'time_mode.normal': '标准（现实 1 秒 = 游戏 1 分钟）',
  'time_mode.fast': '加速 ×{n}',
  "time_mode.confirm": "切换到加速 ×{n}？收入和照护会随游戏时间加快。",
  "time_mode.fast_note": "加速模式已开启。收入和照护随游戏时间加快。",
  'set.know': '知识与参考文献',
  'know.intro': '游戏里每个有现实依据的节奏都列在这里，附上出处。没有可靠出处的，就写明是游戏设定。',
  'know.checked': '出处核对过摘要或官方页面，没有逐篇读全文。',
  'know.sec_needs': '各类需求多久来一次',
  'know.sec_focus': '工作专注',
  'know.sec_cond': '疾病',
  'know.sec_other': '宠物和植物',
  'know.cond_note': '疾病模型是游戏设定，没有按病人校准，只影响需求和心情，不给治疗建议。',
  'know.other': '宠物和植物的节奏都是游戏设定。',
  'know.game': '游戏里每隔',
  'know.real_short': '现实',
  'know.focus': '进入工作与被叫走',
  'know.sourced': '有出处',
  'know.derived': '由出处换算',
  'know.setting': '游戏设定',
  'know.stage_all': '所有人',
  'know.stage_infant': '婴儿',
  'know.stage_toddler': '幼儿',
  'know.stage_child': '孩子',
  'know.stage_teen': '少年',
  'know.stage_adult': '成人',
  'know.stage_elder': '老人',
  'set.house_view': '家的显示方式',
  'house_view.rooms': '分房间',
  'house_view.house': '整座房子',
  'visitor.intro': '来客介绍',
  'visitor.wiki': '在维基百科上了解更多',
  'about.p3': '游戏里的角色都是虚构的。游戏不提供也不鼓励复制已故的人。你记起的话，只是你自己对一类人的印象。',
  'about.p4': '还在打磨，欢迎意见和建议。',
  'priv.h1': '数据放在哪里',
  'priv.p1': '所有游戏数据只保存在你自己的设备上，是可读的纯文本（YAML 和 CSV）。游戏源代码以 MIT 许可证公开，你可以自己核对它做了什么。',
  'priv.p2': '没有账号，没有广告，没有 cookie，也没有第三方跟踪。',
  'priv.count': '游戏数据只留在你的设备上。为了统计访问人数，页面会向作者自己的计数服务发送匿名计数，只包括打开了页面这一件事。不发送存档，也不发送任何能识别你的编号；服务器只用网络地址和浏览器信息算出一个当天有效的哈希来去重，不保存地址本身。这个哈希只保留当天和前一天，之后删除，过去的日子只留每天的人数。',
        'priv.h3': '你的权利',
  'priv.p6': '设置里有删除全部本地数据的按钮，删除后无法恢复。这一版没有开放存档的下载和导入。',
  'priv.p7': '如果将来增加账号或云端功能，会先写明收集哪些数据、用来做什么、保存多久，并且只在你明确同意后才上传。同意可以撤回，撤回后可以要求删除。',
  'priv.p8': '游戏面向成年人。如果将来在欧盟等地区提供服务，会按当地的数据保护法规，例如 GDPR，完善说明和流程。',
  'priv.h4': '免责声明',
  'priv.p9': '这是一个游戏，不是医疗、心理或护理产品，不提供诊断、治疗或用药建议。游戏里的疾病只是基础的情景，不代表真实的医学判断，真实的照护请咨询专业人员。',
  'priv.p10': '游戏按现状提供，不作任何担保。如果你正处于很难受的状态，或者觉得自己对游戏产生了不健康的依赖，请联系你身边可信的人或当地的专业援助机构。',
    'cred.p1': '界面和逻辑是纯静态网页，没有后端。数据文件用 YAML 保存，解析使用 js-yaml，采用 MIT 许可证。',
  'cred.p2': '其余由 AI 生成。',
  'cred.p3': '画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。',
  'ver.line': '{app} {v}，数据结构版本 {schema}，发布于 {date}',
  'log.frail': '{name}很虚弱了，需要有人陪着', 'log.recovered': '{name}慢慢缓过来了', 'toast.weak': '{ta}今天特别没力气。',
  'log.bedrest': '{name}虚弱得起不了床，只能躺着', 'log.bedrest_end': '{name}有力气下床走动了', 'toast.bedrest': '{ta}今天起不了床。', 'act.wheel': '推轮椅出去走走',
  'req.need_fallback': '{name}需要{need}', 'line.reveal_fallback': '{ta}一直在看着你。', 'line.glance_fallback': '{name}看了你一眼。', 'line.ok': '嗯。',
  'req.pick_human': '你想想，{name}平时会对你说哪句话？', 'req.pick_animal': '你想想，{name}平时是怎么表示的？',
  'req.nudge_human': '{name}看着你：{text}', 'req.nudge_animal': '{name}盯着你，你忽然想起：{text}',
  'log.called_gone': '{name}叫了你一声，后来没事了', 'toast.nevermind': '没事了。', 'log.missed_need': '你没赶上，{name}自己处理了：{text}', 'toast.self': '我自己来吧。',
  'log.missed_generic': '你没回应：{text}', 'toast.nevermind2': '……没事。', 'log.care': "{who}照顾了{name}：{label}。{line}", 'log.talk': '{q} 你说：{a}',
  'log.dinner_auto': '你没来得及选，{name}自己定了：{reply}', 'log.dinner': '晚饭选了{label}：{reply}', 'log.picked': '你记起{name}会说：{text}',
  'log.nudge': '{name}提醒你：{text} 你说好，去了。', 'toast.go': '去吧，我在这儿。', 'toast.later': '好，晚点也行。', 'log.put_down': '你先放下了：{text}',
  'ans.generic1': '嗯，我听着呢。', 'ans.generic2': '等我忙完告诉你。', 'ans.generic3': '我也想知道。',
});

CY.i18n.register("zh-CN", {
  'about.tab_updates': "更新日志",
     "unit.min": "{n} 分钟",
 "unit.hour": "{n} 小时",

 "sec.play": "体验",
 "sec.economy": "工作与钱",
 "add.group_plant": "花草",
 "stage.infant": "婴儿",
 "stage.toddler": "幼儿",
 "stage.child": "儿童",
 "stage.teen": "少年",
 "stage.adult": "成人",
 "stage.elder": "老人",
 "stage.note.infant": "完全不能自理，要频繁喂奶和换尿布，需求严重时会不停哭闹。",
 "stage.note.toddler": "几乎不能自理，会哭闹，要喂饭、换尿布、陪玩和哄睡。",
 "stage.note.child": "能自己做一部分事，需要陪玩、写作业和睡前故事。",
 "stage.note.teen": "大部分能自理，更需要陪伴和聊天。",
 "stage.note.adult": "基本自理，偶尔需要陪伴，不需要喂饭。",
 "stage.note.elder": "能自己吃饭睡觉一阵，但行动和健康需要关照，慢性病要吃药。",
 "kind.note.animal": "动物不会说话，用动作表达需求，没人管的时候能撑一阵。",
 "kind.note.plant": "花草不说话，需求按天计，慢慢蔫掉，不会哭闹。",
 "preset.baby.label": "一个刚出生的宝宝",
 "preset.baby.note": "喂奶、换尿布、哄睡，没人管会一直哭",
 "preset.plants.label": "几盆花草",
 "preset.plants.note": "不说话，只按时间需要浇水和阳光",
 "preset.name.toddler": "宝宝",
 "preset.name.baby": "宝宝",
 "preset.name.succulent": "多肉",
 "preset.name.flower": "小花",

 "class.infant": "婴儿",
 "class.toddler": "幼儿",
 "class.child": "儿童",
 "class.teen": "少年",
 "class.adult": "成人",
 "class.elder": "老人",
 "class.cat": "猫",
 "class.dog": "狗",
 "class.rabbit": "兔子",
 "class.hamster": "仓鼠",
 "class.bird": "小鸟",
 "class.fish": "金鱼",
 "class.turtle": "乌龟",
 "class.snake": "蛇",
 "class.succulent": "多肉",
 "class.flower": "花",
 "class.tree": "小树",
 "type.cry": "哭闹",
 "type.self": "自己来",

             "toast.busy": "你正忙着{what}。",
 "toast.started": "开始{what}，要花 {min} 分钟。",

 "toast.nobody": "……",
 "log.self": "没人管，{name}自己解决了：{need}",
 "log.cry": "{name}哭了起来：{need}",
 "log.healed": "{name}的{cond}好了",

 "log.missed_need_helpless": "你没赶上，{name}没法自己处理：{text}",
 "line.cry": "哇——"
});

CY.i18n.register("zh-CN", {
 "mode.reality": "现实",
 "mode.story": "加速",
 "mode.paused": "暂停",
 "mode.reality_tip": "现实模式：时间跟现实同步，动作靠长按，占用你现实里的时间。加速里没做完的事先停着",
 "mode.story_tip": "加速模式：时间压缩，动作点一下就开始，花掉游戏里的时间。一次只能做一件事，后开始的会把先开始的压下去，做完再接着做",
 "mode.paused_tip": "暂停：时间停住，什么都不会发生",
 "mode.hint_reality": "现实模式：长按，占用现实时间",
 "mode.hint_story": "加速模式：点击，花掉游戏时间",
 "mode.hint_paused": "已暂停",
 "mode.switched_reality": "已切换到现实模式：时间和现实同步，动作靠长按。加速里还有 {k} 件没做完的事，先停着，回到加速模式再接着做。",
 "mode.switched_story": "已切换到加速模式：时间压缩为 ×{n}，动作点一下开始，花掉游戏里的时间。一次只能做一件事，插进来的新事会让旧的先暂停。",
 "mode.switched_paused": "已暂停，时间不走，也不会有人来打扰。",
 "add.traits": "性格特征",
 "trait.clingy": "黏人",
 "trait.independent": "独立",
 "trait.nightowl": "夜猫子",
 "trait.earlybird": "早起",
 "trait.picky": "挑食",
 "trait.sickly": "体弱",
 "trait.sturdy": "结实",
 "trait.grumpy": "爱闹脾气",
 "trait.cheerful": "乐天",
 "trait.thirsty": "爱喝水",
 "trait.hearty": "饭量大",
 "trait.clingy_tip": "想要陪伴的需求涨得更快",
 "trait.independent_tip": "想要陪伴的需求涨得慢，更能自己照顾自己",
 "trait.nightowl_tip": "睡得更晚，起得更晚",
 "trait.earlybird_tip": "睡得更早，起得更早",
 "trait.picky_tip": "吃饭的效果打折",
 "trait.sickly_tip": "虚弱度涨得更快",
 "trait.sturdy_tip": "虚弱度涨得更慢",
 "trait.grumpy_tip": "心情容易低",
 "trait.cheerful_tip": "心情容易好",
 "trait.thirsty_tip": "口渴涨得更快",
 "trait.hearty_tip": "饥饿涨得更快",
 "act.sleeping": "在睡觉",
 "act.awake": "醒着",
 "mood.great": "心情很好",
 "mood.ok": "心情还行",
 "mood.low": "情绪低落",
 "mood.bad": "很难受",
 "status.age": "{n} 岁",
 "status.crying": "正在哭闹",
 "status.mood": "心情",
 "status.frailty": "虚弱",
 "status.needs": "需求",
 "status.burdens": "负担，越高越重",
 "status.selfdo": "自己能做的，自理 {n}%",
 "status.selfnone": "什么也不能自己做",
 "room.info": "看看{name}的状态",
 "toast.sleep": "{name}睡着了。",
 "toast.paused": "现在是暂停的。",
 "toast.already": "已经在{what}了。",
 "toast.too_many": "手上的事太多了，先做完几件。",
 "toast.interrupt": "先放下{prev}，做{what}，做完再接着做。",
 "log.self_did": "{name}自己做了：{label}",
 "selfact.drink": "{name}自己倒了杯水",
 "selfact.cook": "{name}自己做了顿饭", "selfact.groceries": "{name}去超市买了菜",
 "selfact.snack": "{name}自己找了点吃的",
 "selfact.nap": "{name}自己小睡了一会儿",
 "selfact.wash": "{name}自己洗了个澡",
 "selfact.tv": "{name}自己看了会儿电视",
 "selfact.stretch": "{name}自己活动了活动腿脚", "selfact.rattle": "{name}自己抓着摇铃玩", "selfact.babble": "{name}自己咿咿呀呀说了一阵", "selfact.blocks": "{name}自己搭了会儿积木",
 "selfact.peat": "{name}自己吃了点东西",
 "selfact.pdrink": "{name}自己喝了点水",
 "selfact.selfmed": "{name}自己吃了药",
 "selfact.selfbp": "{name}自己量了血压",
 "selfact.selfheat": "{name}自己热敷了一下",
 "pron.sub.m": "他",
 "pron.sub.f": "她",
 "pron.sub.n": "它",

 "class.cactus": "仙人掌"
});

CY.i18n.register("zh-CN", {"player.title": "爸爸", "player.name": "你"});

CY.i18n.register("zh-CN", {"btn.edit": "编辑", "btn.archive": "归档", "btn.delete": "删除", "btn.restore": "恢复", "del.title": "删除{name}？", "del.note": "删除后{name}的记录、说过的话和状态都会从本机移除，不能恢复。只是想让ta先离开的话，可以选归档，记录会留着。"});

CY.i18n.register("zh-CN", { "share.title": "分享卡片", "share.save": "保存图片", "share.send": "分享", "cond.heart": "心脏病", "cond.parkinson": "帕金森", "cond.depress": "情绪低落", "cond.nocturia": "夜尿多", "cond.eczema": "湿疹", "cond.fracture": "骨折恢复", "cond.trauma": "创伤后惊醒", "cond.allergy": "过敏", "need.chest": "胸口发闷", "need.tremor": "手在抖", "need.lowmood": "心情很低落", "need.toilet": "想上厕所", "need.itch": "皮肤发痒", "need.pain": "伤处疼", "need.nightmare": "睡不安稳", "need.sneeze": "打喷嚏流眼泪", "need.veg": "想吃新鲜蔬菜", "need.humid": "要喷水保湿", "act.restsit": "扶着坐下歇歇", "act.steady": "扶稳", "act.listen": "静静听ta说", "act.walkout": "陪着出去走走", "act.lead": "扶去厕所", "act.nightlight": "开小夜灯", "act.selftoilet": "自己去厕所", "selfact.selftoilet": "自己去厕所", "act.ointment": "涂药膏", "act.trimnails": "剪指甲", "act.support": "扶着走几步", "act.painkill": "吃止痛药", "act.rehab": "陪着做康复动作", "act.stayclose": "陪在身边不说话", "act.warmdrink": "递一杯热饮", "act.antihist": "吃抗过敏药", "act.airclean": "打扫除尘", "act.veggie": "喂新鲜蔬菜", "act.mist": "喷水保湿", "act.train": "教口令", "act.teach": "教说话", "class.guineapig": "豚鼠", "class.gecko": "守宫", "preset.host.label": "收留一家逃难的人", "preset.host.note": "一位老人，一位妈妈，一个孩子，刚到一个陌生的地方，需要时间慢慢安下心来", "preset.name.refugee_elder": "老人", "preset.name.refugee_mother": "妈妈", "preset.name.refugee_child": "孩子", "preset.night.label": "夜里起夜的爷爷", "preset.night.note": "夜尿多，夜里要起来，白天也有些虚弱，需要有人留意"});

CY.i18n.register("zh-CN", {"loc.home": "家", "loc.office": "办公室", "loc.hospital": "医院", "loc.bedroom": "卧室", "loc.market": "超市", "loc.aisle": "超市里", "act.groceries": "去买菜", "log.groceries": "买菜回来了，带回 {n} 份食材", "loc.guest": "客房", "loc.elder": "老人房", "loc.toilet": "卫生间", "loc.study": "书房", "loc.living": "客厅", "loc.kitchen": "厨房", "loc.yard": "院子", "loc.ward": "病房", "loc.desk": "工位", "nav.here": "你在{place}", "nav.travel_hold": "前往{place}，长按 {n} 秒", "toast.offsite": "{name}在{place}，先过去吧", "toast.walking": "正在走过去，到了就做", "log.fall_minor": "{name}夜里起夜时摔了一下，没有大碍。", "log.fall_serious": "{name}夜里起夜摔倒了，被送到了医院。", "log.discharge": "{name}出院回家了。", "log.night_wc": "{name}夜里起来上了厕所。", "room.edit": "编辑{name}", });

CY.i18n.register("zh-CN", {"hdr.people_tip": "添加、编辑、归档、删除角色", "people.title": "管理角色", "people.note": "添加、编辑、归档和删除都在这里。", "people.archived": "已归档", "loc.family": "全家", });

CY.i18n.register("zh-CN", {"backend.error": "远程后端连不上，已改用内置后端。"});

CY.i18n.register("zh-CN", {"trait.shy": "害羞", "trait.shy_tip": "话少，不爱主动开口，需要陪伴的速度慢一点，也更能自己待着", "trait.chatty": "爱聊天", "trait.chatty_tip": "话多，想有人陪的速度更快，心情也更好", "trait.curious": "好奇", "trait.curious_tip": "什么都想看看，想玩的速度更快", "trait.stubborn": "倔强", "trait.stubborn_tip": "认定了就不改，照顾的效果打一点折扣，心情稍低", "trait.gentle": "温和", "trait.gentle_tip": "脾气好，心情偏高，身体稍结实一点", "trait.playful": "爱玩", "trait.playful_tip": "想玩的速度很快，心情偏高", "trait.anxious": "爱操心", "trait.anxious_tip": "想有人陪的速度更快，身体稍弱，心情偏低", "trait.proud": "要面子", "trait.proud_tip": "不愿麻烦别人，自理更多，想有人陪的速度慢", "trait.sentimental": "念旧", "trait.sentimental_tip": "爱回忆以前，想有人陪的速度偏快"});

CY.i18n.register("zh-CN", {"class.hedgehog": "刺猬", "class.duck": "鸭子", "class.ferret": "雪貂", "class.axolotl": "六角恐龙", "class.chicken": "小鸡", "class.orchid": "兰花", "class.bamboo": "竹子", "preset.threegen.label": "三代同堂", "preset.threegen.note": "爷爷奶奶，妈妈，宝宝，每个人的节奏都不一样", "preset.solo.label": "一个人，一只猫，几盆花", "preset.solo.note": "安静的日子，需要的不多，但每天都要看一眼", "preset.zoo.label": "一屋子小动物", "preset.zoo.note": "猫，狗，兔子，刺猬，各有各的脾气", "preset.garden.label": "花草一角", "preset.garden.note": "不说话，只按时间需要浇水和阳光", "preset.name.paternal_grandma": "奶奶", "preset.name.mom": "妈妈", "preset.name.dog": "豆豆", "preset.name.rabbit": "糯米", "preset.name.hedgehog": "小刺", "preset.name.orchid": "兰兰", "preset.name.bamboo": "青青", "preset.name.cactus": "小刺球"});



CY.i18n.register("zh-CN", {"me.work_start": "到了工作时间，你在书房办公。", "me.work_end": "下班了，你从书房出来。", "me.go": "你去了{place}。", "me.back": "你回到了家。"});

CY.i18n.register("zh-CN", {"loc.park": "公园", "loc.street": "街上", "loc.lawn": "草坪", "loc.road": "马路", "act.park": "带去公园", "act.street": "去街上逛逛", "toast.outing": "{name}在{place}玩呢，一会儿就回来。", "log.outing_start": "{name}出门去{place}了。", "list.sep": "、", "log.outing_stroller": "{name}坐进婴儿车，被推着出门去{place}了。", "log.outing_wheelchair": "{name}坐上轮椅，被推着出门去{place}了。", "pop.mute": "全部静音", "pop.music": "音乐", "pop.sfx": "音效", "pop.work": "工作时段", "pop.am": "上午", "pop.pm": "下午", "pop.format": "时间制式", "log.outing_lead": "{name}带着{others}出门去{place}了。", "log.outing_follow": "{name}跟着{lead}出门去{place}了。", "log.outing_back": "{name}回来了。", "log.assist": "{who}照顾了{name}：{label}", });

CY.i18n.register("zh-CN", {"add.helper": "在家办公，自动赚钱，也分担照顾"});


CY.i18n.register("zh-CN", {"people.lead": "设为操纵对象", "people.lead_on": "操纵对象，点击取消"});

CY.i18n.register("zh-CN", {"add.helper": "在家，自动分担照顾"});

CY.i18n.register("zh-CN", {"social.chat": "{a}和{b}聊了几句。", "social.play": "{a}陪{b}玩了一会儿。", "social.pet": "{a}摸了摸{b}。"});

CY.i18n.register("zh-CN", {"social.meal": "{n}个人在厨房一起吃了饭。"});

CY.i18n.register("zh-CN", {"status.at": "现在在{room}，爱待在{likes}"});

CY.i18n.register("zh-CN", {"preset.bighouse.label": "热闹的一家", "preset.bighouse.note": "爷爷奶奶，爸爸妈妈，孩子，猫和狗，大家各走各的，也会互相照顾", "preset.name.dad": "爸爸"});

CY.i18n.register("zh-CN", {"status.at": "现在在{room}，爱待在{likes}"});

CY.i18n.register("zh-CN", {"card.title": "角色卡", "card.note": "这一类角色的全部设定，在数据文件夹的 {file}，只读，新建的这一类角色按它来", "card.copy": "复制", "card.none": "没有找到这张卡"});

CY.i18n.register("zh-CN", {"badge.help": "去帮忙"});

CY.i18n.register("zh-CN", {"social.pets": "{a}和{b}追着玩了一阵。"});
CY.i18n.register("zh-CN", {"corner.day": "第 {n} 天", "brand.name": "Care for You"});
CY.i18n.register("zh-CN", {"corner.day": "第 {n} 天"});
CY.i18n.register("zh-CN", {"lbl.interrupt.countdown_seconds": "提醒倒计时，秒", "lbl.economy.work_hours": "工作时段", "lbl.audio.music_volume": "背景音乐", "lbl.audio.sfx_volume": "音效", });
CY.i18n.register("zh-CN", {"about.p1": "Care for You 是一个在网页里玩的小游戏。家里有老人、宝宝、猫狗、花草，你一边工作，他们会不定时来叫你一声：要杯水，说句话，陪一会儿。你停下手，照看一下，再回去做自己的事。没有分数，没有失败，不用下载，不用账号。", "about.how": "点角色查看需求，点动作加入队列，再点队列里的动作即可移除。点击右上角的时钟可以切换速度。", "about.title": "关于 Care for You"});
CY.i18n.register("zh-CN", {"about.tab_data": "数据驱动", "data.intro": "角色什么时候要什么，说什么话，都是数据决定的，不是写死在程序里的。驱动方式有三种，现在只有第一种是完整可用的，默认也只用第一种。", "data.h1": "一，概率查表，已完成，默认", "data.p1": "每个人的需求按各自的速度增长，什么时候出事、说哪句话、谁帮谁，都是查明文文件里的表和概率。文件在数据文件夹里，用记事本改了就生效。也可以换成你自己的程序，接口公开。", "data.h2": "二，数值积分，未完成", "data.p2": "把需求、心情和身体当成连续变化的数值，按方程一步步推进，而不是查表。目前只有一个可以自己运行的实验后端，还没有接进游戏的界面，也没有经过验证，不建议当真。", "data.h3": "三，AI 接入，未完成", "data.p3": "AI 接入让外部的 AI 服务来改写台词，默认关闭，目前只是实验。只有你在高级设置里打开并填入服务地址，才会把角色的名字、身份和当前情绪等少量内容发给你选的服务，你回答过的话默认不发。服务由第三方提供，怎么处理数据由它的政策决定。密钥明文存在设置文件里，不要把设置文件分享给别人，存档下载默认不含密钥。", "priv.p3": "游戏默认不会发送你的游玩数据。只有你在高级设置中开启可选的联网功能时，所选服务才会收到该功能所需的数据，例如角色状态或对话上下文。", "cred.p3": "画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。"});
CY.i18n.register("zh-CN", {"about.tab_data": "数据与隐私", "data.head": "数据怎么驱动", "about.p4": "还在打磨，欢迎意见和建议。", "au.issues": "意见与问题", "au.mail": "邮件", "au.credits": "致谢"});
CY.i18n.register("zh-CN", {"cred.p3": "画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。"});
CY.i18n.register("zh-CN", {"data.h2": "二，数值积分，实验阶段", "data.p2": "把需求、心情和身体当成连续变化的数值，按方程一步步积分，直接在浏览器里算，模型是数据文件夹里的明文 YAML。在高级设置里把后端改成 lm 就能用。只管需求、心情和虚弱度，事件和台词仍由查表决定。数值没有经过验证，不建议当真。"});
CY.i18n.register("zh-CN", {"cred.p3": "画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。"});
CY.i18n.register("zh-CN", {"add.model": "形象", "add.model_auto": "自动"});
CY.i18n.register("zh-CN", {"cred.p3": "画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。"});
CY.i18n.register("zh-CN", {"corner.eff_tip": "现在的工作效率是 {n}%，你的心情好，收入就多；工作和家里有人没人管会让心情下降，照顾，被关心会让它回升。"});
CY.i18n.register("zh-CN", {"shop.title": "商店", "shop.note": "买了就一直有，没有限时，没有折扣，不买也能完整地玩。", "shop.owned": "已有", "hint.need_stroller": "没有婴儿车时只有爸爸妈妈这一辈能抱着婴儿出门，换成别人要先买婴儿车。", "hint.need_wheelchair": "腿脚不便或卧床的老人要有轮椅才能出门。", "refuse.not_tired": "{name}现在不困，不想睡。", "pedia.title": "百科：知识与参考文献", "pedia.search": "搜索", "pedia.back": "返回列表", "pedia.g_needs": "需求", "pedia.g_actions": "动作", "pedia.g_items": "用品", "pedia.g_conds": "疾病", "pedia.g_stages": "人生阶段", "pedia.g_sys": "家里的规则", "pedia.g_refs": "参考文献", "pedia.f_game": "游戏里", "pedia.f_real": "现实里", "pedia.f_by": "能缓解它的动作", "pedia.f_stages": "适用", "pedia.f_hold": "长按", "pedia.f_min": "耗时", "pedia.f_effect": "缓解", "pedia.f_item": "需要用品", "pedia.f_gate": "做的条件", "pedia.f_flags": "特点", "pedia.f_price": "价格", "pedia.f_requires": "先要买", "pedia.f_acts": "相关动作", "pedia.f_needs": "带来的需求", "pedia.f_heal": "痊愈", "pedia.f_urgency": "紧迫度", "pedia.f_selfcare": "自理能力", "pedia.f_routine": "作息", "pedia.t_household": "全家一起受益", "pedia.t_selfonly": "只能自己做", "pedia.t_nap": "做完会去睡", "pedia.t_outing": "带出门", "pedia.t_carry": "没有用品时，成年人可以抱着去", "pedia.t_cries": "需求严重会哭闹", "pedia.t_caregiver": "需要有人看护", "pedia.n_gate": "对方{need}压力低于 {min}% 就不做", "pedia.n_heal": "{need}被照顾 {n} 次后痊愈", "pedia.n_wake": "起床", "pedia.n_bed": "睡觉", "pedia.n_meals": "吃饭", "set.d_where": "当前存放位置", "set.d_save_note": "把当前的家庭导出成一个文件，可以备份，也可以换电脑用。", "set.d_folder_note": "默认数据存在这个浏览器里，清除站点数据就会丢。选一个本机文件夹，数据就变成里面的明文文件，自己备份更放心。", "set.d_restore_note": "手动删了或改坏了默认设定文件时，把缺的补回来，不会覆盖你改过的。", "set.d_know_note": "游戏里每条规则，动作，用品的说明和出处，像百科一样查。", "set.unf_title": "存档导入导出与数据文件夹（未完成）", "set.unf_note": "文件结构尚未确定，暂时不提供上传和下载存档。下面的功能还没做完，不保证可用，请不要依赖它。", "gift.hint_names": "适合送给：{names}", "gift.hint_many": "有 {n} 位来客想要它，多是{fields}一类的人。", "gift.hint_none": "目前没有来客想要它。", "shop.back": "返回商店", "shop.info_tip": "点一下看说明", "log.cooked": "{name}做了一顿饭。", "hint.cant_leave": "家里还有不能单独留下、又带不出门的人，现在出不了门。", "shop.locked": "先买上一档", "shop.toy": "玩具", "shop.toy_fx": "婴儿和幼儿每次玩耍更开心：玩耍的满足多四成，当次心情再多一点。需求涨的速度不变。", "shop.bed": "好一点的床", "shop.bed_fx": "睡觉时休息恢复得快三成，卧室多一个床头柜和灯。", "shop.stroller": "婴儿车", "shop.stroller_fx": "有了它，爷爷奶奶、少年也能推着婴儿出门；没有它，只有爸爸妈妈这一辈能抱着婴儿出去。婴儿和幼儿出门时也更开心。", "shop.wheelchair": "轮椅", "shop.wheelchair_fx": "解锁：腿脚不便的老人，也就是体弱或有关节炎的，有了轮椅才能出门，也才能自己去想去的地方；坐轮椅出门的好处多两成半。卧床的老人也要用它出门（卧床老人更完整的行动设计还没做）。", "shop.decor1": "装饰一档", "shop.decor1_fx": "客厅里多一盆植物，大家的心情目标加 0.02。", "shop.decor2": "装饰二档", "shop.decor2_fx": "再加地毯和落地灯，心情目标再加 0.02。", "shop.decor3": "装饰三档", "shop.decor3_fx": "再加收音机和绿植，心情目标再加 0.02。", "shop.house2": "中等屋子", "shop.house2_fx": "搬进更大的房子：多一间客房，三张床位，家里更宽敞，心情目标加 0.03。", "shop.bed2": "床品升级", "shop.bed2_fx": "再换上好床品，睡觉时休息恢复再快一些，老人房多一盏夜灯。", "shop.books": "书架", "shop.books_fx": "大家每次做休闲的事，心情多一点点，一次一次的。需求涨的速度不变。", "shop.fruit": "果盘", "shop.fruit_fx": "每次吃东西更饱一些：饱足感多四成。饿的速度不变。", "arc.diabetes.first": "{name}说这几天血糖的数字比平时高一点，想让你以后多留意。", "arc.diabetes.habit": "{name}把药盒自己摆到了桌上显眼的地方，说这样不会忘。", "arc.diabetes.checkup": "{name}去复查回来了，医生说控制得不错，{name}心情很好。", "log.bought": "买了{item}。"});
CY.i18n.register("zh-CN", {"cred.p3": "画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。"});
CY.i18n.register("zh-CN", {"cred.p3": "画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。"});
CY.i18n.register("zh-CN", {"figure.sprite": "方块小人"});
CY.i18n.register("zh-CN", {"act.meal": "做饭给ta吃", "act.cook": "做饭自己吃"});
CY.i18n.register("zh-CN", {"figure.sprite": "迷你小人"});
CY.i18n.register("zh-CN", {"cred.p3": "画面素材来自 Kenney（CC0 1.0，kenney.nl）：Furniture Kit、Mini Characters、Cube Pets、Car Kit、City Kit Commercial、Food Kit、Mini Market。"});
CY.i18n.register("zh-CN", {"corner.eff_tip": "全家的平均状态是 {n}%，这也是上班的人现在的工作效率。每个人都照顾到，包括你自己，收入才高，最低按四成算。", "log.meal_all": "一顿饭做好了，在家的人都吃上了。"});
CY.i18n.register("zh-CN", {"act.sleep": "去睡觉"});
CY.i18n.register("zh-CN", {"selfact.sleep": "{name}去睡觉了"});
CY.i18n.register("zh-CN", {"cond.sev": "病情", "cond.sev_mild": "轻", "cond.sev_moderate": "中等", "cond.sev_advanced": "较重", "obs.title": "观察", "obs.measure": "做一次「{act}」就能看到", "obs.none": "暂时看不到", "selfact.selfsugar": "{name}自己测了血糖"});
CY.i18n.register("zh-CN", {"import.pack": "疾病包：{names}，共 {n} 个文件。只放进模板文件夹，不动存档里的角色。"});
CY.i18n.register('zh-CN', {'act.invite_rest': '请ta睡一会儿'});
CY.i18n.register('zh-CN', {'act.gift': '送礼'});
CY.i18n.register("zh-CN", {"tag.1": "没有什么急事，只是有人想让你抬抬头。", "tag.2": "给自己一个离开工作五分钟的小借口。", "tag.3": "生活没有分数，没人记你做得怎么样。", "tag.4": "你照看他们，他们也在悄悄照看你。", "tag.5": "慢一点，他们会等你。", "tag.6": "水烧开了，没人催，先把手头这句话写完。", "tag.7": "孩子在客厅自己玩了一会儿，安静得有点让人起疑。", "tag.8": "老人把药盒又摆正了一遍。", "tag.9": "今天谁都没出大事，这本身就值得记一笔。", "tag.10": "有人在厨房里小声哼着歌，没人打断。", "tag.11": "工作做不完，晚饭还是要吃的。", "tag.12": "猫趴在键盘旁边，也算在场。", "tag.13": "被叫了一声，回头，就是一整天里最重要的五分钟。", "tag.14": "照顾人的一天，没有一件事能写进简历。", "tag.15": "窗外天快黑了，家里的灯一盏一盏亮起来。", "tag.16": "有人刚睡着，声音放轻一点。", "tag.17": "一杯水递过去，没有人说谢谢，也没有人需要。", "tag.18": "一个下午能做完的事，其实不多。", "tag.19": "抬头看一眼，大家都还好。", "tag.20": "最难的不是大事，是每天都要做的小事。", "tag.21": "有些事做了没人看见，但有人因此睡得安稳。"});

CY.i18n.register("zh-CN", {"share.choose_day":"分享某一天","share.choose_person":"分享某个角色"});

CY.i18n.register("zh-CN", {"share.stats_note": "仅为当前游戏存档的统计结果，不具有现实意义。", "share.game_label": "网页照护小游戏"});

CY.i18n.register("zh-CN", {"lbl.play.lead_auto":"主控角色自动行动","ini.play.lead_auto":"开启时，闲置的主控角色会自理和照顾家人。关闭后，能办公的成年人在工作时段回书桌，其余情况原地待命，仍可接受照顾。"});

CY.i18n.register("zh-CN", {"au.contrib": "贡献", "au.contrib_p1": "游戏里的角色、台词和情境是有意倾斜地选的：偏向日常照护里的小事，比如一杯水、一句话、一点陪伴，少写戏剧性的医疗场面。这是第一版的取舍，不代表照护里什么更重要。", "au.contrib_p2": "非常欢迎您提出建议和批评，也欢迎推荐新内容，或提供能让内容更贴近生活的数据和出处。角色、台词、角色卡、来客和翻译都是数据文件夹里的普通文件，不用写代码就能添加。", "au.contrib_p3": "被采用的内容会以您的署名在本页发布，姓名或笔名由您决定，作品的权利仍属于您。内容与游戏一样以 MIT 许可证发布，方便大家继续使用和改进。"});

CY.i18n.register("zh-CN", {"author.past": "我还做了时间旅行经营游戏 {past}。"});

CY.i18n.register("zh-CN", {"care.queue":"照护队列","care.remove":"移除{action} · 还需{time}","nav.travel_queue":"前往{place} · {time}","about.how":"点角色查看需求，点动作加入队列，再点队列里的动作即可移除。点击右上角的时钟可以切换速度。","cond.frequent_stool":"便意频繁","act.stool_lead":"陪着去厕所","act.stool_selftoilet":"自己去厕所","selfact.stool_selftoilet":"自己去厕所"});
