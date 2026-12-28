import type { Language } from "./types";

export const LANGUAGE_OPTIONS: Array<{ value: Language; label: string }> = [
  { value: "zh-CN", label: "中文" },
  { value: "en", label: "English" }
];

export function resolveLanguage(value: unknown): Language {
  return value === "en" ? "en" : "zh-CN";
}

export function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export const I18N = {
  "zh-CN": {
    bubble: {
      woof: ["woof!", "汪！", "汪汪~"],
      breakReminder: [
        "坐太久啦，去走一分钟吧",
        "我想和你玩儿一会儿，去走一分钟吧",
        "坐了好久了……去走一分钟吧！",
        "我想玩儿了，去走一分钟吧"
      ],
      breakDone: [
        "好耶！摇尾巴~",
        "耶耶耶 好喜欢你",
        "开心！"
      ],
      breakRun: [
        (seconds: number) => `我还要玩 ${seconds} 秒！快离开屏幕~`,
        (seconds: number) => `倒计时 ${seconds} 秒，别偷偷回来哦`,
        (seconds: number) => `${seconds} 秒！`
      ],
      breakRunComplete: [
        "玩够啦，回来陪你坐会儿~",
        "回来啦！我在等你呢",
        "休息完毕，蹲好了~"
      ],
      breakIgnore: [
        "好吧……但我会担心你的",
        "呜……那你下次一定站起来",
        "好吧，我先趴着等你……"
      ],
      hydrationReminder: [
        "我有点渴了……你也喝口水吧？",
        "想喝水了！你也来一口嘛",
        "舔舔嘴……该喝水啦",
        "水碗空了！你的杯子呢？"
      ],
      hydrationDone: [
        "咕嘟咕嘟，舒服~",
        "喝饱啦！",
        "汪，水真好喝"
      ],
      focusStart: [
        (minutes: number) => `好，我帮你看着这 ${minutes} 分钟！`,
        (minutes: number) => `专心${minutes} 分钟，我盯着`
      ],
      focusWarning: [
        (rule: string) => `说好专注的，不许看 ${rule}`,
        (rule: string) => `走神啦！${rule} 不能玩`,
        (rule: string) => `你怎么在偷偷看 ${rule} 了`,
      ],
      focusComplete: [
        "专心时间到！",
        "专心结束！摇尾巴~",
      ],
      focusCancelled: [
        "好，我陪你歇会儿",
        "收工！我趴下啦"
      ],
      focusBack: [
        "好，我继续盯着~",
        "嗯！回去干活吧",
        "我也继续专心啦"
      ],
      updateAvailable: [
        (version: string) => `发现新版本 ${version}，去看看更新吧`,
        (version: string) => `PawPal 有新版本 ${version} 啦`
      ],
      workStartSoon: [
        "还有 5 分钟就上班啦，收收心～",
        "要上班了，先把水杯接满吧",
        "快上班啦，今天也要加油哦"
      ],
      workStart: [
        "上班啦！今天也要加油～",
        "开工！我陪着你",
        "到点啦，我们开始吧"
      ],
      workEndSoon: [
        "还有 15 分钟下班！准备收尾～",
        "快下班啦，收拾收拾",
        "再坚持一小会儿，马上就能走啦"
      ],
      workEnd: [
        "下班啦！快跑～",
        "到点啦，今天辛苦了，快回家",
        "下班时间到！我先帮你摇尾巴庆祝"
      ],
      workOvertime: [
        (duration: string) => `已经加班${duration}！不要再当牛马了，快点下班`,
        (duration: string) => `你怎么又在加班？已经加班${duration}了`
      ],
      workHourly: [
        "站起来走两分钟，活动一下肩背。",
        "喝几口水，休息一下再继续。",
        "看看窗外远处，让眼睛歇一会儿。",
        "换个姿势，轻轻舒展一下。",
        "伸伸懒腰，慢慢走几步。"
      ],
      workCheckout: [
        "打卡完成！今天到此为止～",
        "收工啦，快回家",
        "下班打卡成功，明天见～"
      ],
      workBuddyNeedsInput: [
        (agent: string) => `${agent} 在等你选一下～`,
        (agent: string) => `${agent} 有个任务卡住了，等你点一下`,
        (agent: string) => `${agent} 需要你做决定了，我在这儿等你`
      ],
      workBuddyDone: [
        (agent: string) => `${agent} 的任务做完啦！摇尾巴～`,
        (agent: string) => `${agent} 搞定一个，休息一下？`,
        (agent: string) => `${agent} 完成！我帮你记着`
      ],
      approvalTitle: (agent: string, tool: string) => `${agent} 想执行 ${tool}`,
      approvalAllowed: "已允许，放行～",
      todoAck: "知道了",
      approvalDenied: "已拒绝，拦下了",
      creditExpiring: (agent: string, days: number, balance: number | null) => {
        const when = days <= 0 ? "今天" : `${days} 天后`;
        const left = balance === null ? "" : `，还剩 ${balance} 积分`;
        return `${agent} 的积分${when}到期${left}，记得用掉`;
      },
      creditExpiringUnknown: (agent: string, days: number) => {
        const when = days <= 0 ? "今天" : `${days} 天后`;
        return `${agent} 有积分${when}到期，记得用掉`;
      },
      todoReminder: (title: string, when: string) => `⏰ ${when}：${title}`,
      todoReminderMore: (title: string, when: string, more: number) =>
        `⏰ ${when}：${title}（还有 ${more} 条待办）`,
    },
    actions: {
      breakDone: "我站起来了",
      breakRunDone: "我回来了",
      breakSnooze: "10 分钟后提醒",
      breakMute: "今天先别管我",
      hydrationDone: "我喝水了",
      hydrationSnooze: "稍后提醒",
      focusBack: "回去工作",
      focusEnd: "结束专注",
      workBuddyDismiss: "知道啦",
      approvalAllow: "允许",
      approvalDeny: "拒绝",
    },
    menu: {
      showDog: "显示宠物",
      hideDog: "隐藏宠物",
      startFocusMode: "开始专注模式",
      stopFocusMode: "停止专注模式",
      demoBreakReminder: "演示：休息提醒",
      demoHydrationReminder: "演示：喝水提醒",
      demoFocusWarning: "演示：分心提醒",
      demoHappyReaction: "演示：开心反馈",
      settings: "设置",
      resetToday: "重置今日",
      quit: "退出"
    },
    settings: {
      title: "设置",
      welcomeTitle: "欢迎使用 PawPal",
      welcomeCopy:
        "PawPal 会住在菜单栏和屏幕底部，定时提醒你休息、喝水和保持专注。分心检测目前仅支持 macOS，需要在系统设置里允许辅助功能权限。",
      dismissWelcome: "知道了",
      appearance: "外观",
      system: "系统",
      launchAtLogin: "开机自启",
      launchAtLoginHelp: "正式打包版本会在 macOS 或 Windows 登录后启动；开发环境只保存偏好，不注册系统登录项。",
      hideOnFullscreen: "全屏时隐藏宠物",
      hideOnFullscreenHelp: "看视频或玩游戏进入全屏时自动隐藏，退出全屏后恢复；不会影响手动隐藏设置。",
      about: "关于",
      version: "版本",
      releaseNotes: "更新说明",
      openReleaseNotes: "打开 Releases",
      updates: "更新",
      checkForUpdates: "检查更新",
      checkingUpdates: "检查中…",
      updateCheckOnLaunch: "启动时检查更新",
      updateCheckOnLaunchHelp: "开启后每次启动会检查 GitHub 最新 Release；关闭时只在你手动检查时联网。",
      updateIdle: "还没有检查更新。",
      updateAvailable: (version: string) => `发现新版本 ${version}`,
      updateCurrent: (version: string) => `已是最新版本 ${version}`,
      updateError: (message: string) => `检查失败：${message}`,
      updateChecking: "正在检查 GitHub Releases…",
      latestVersion: (version: string) => `最新版本：${version}`,
      quickActions: "快捷操作",
      testTools: "测试工具",
      language: "语言",
      petAppearance: "宠物形象",
      customPet: "自定义",
      customPetAssets: "自定义素材",
      customPetRequirements: "仅支持 GIF；默认状态素材必填，其它状态可选；建议使用透明背景并保持主体大小一致",
      customPetReady: "已可使用",
      customPetMissingRequired: "需要上传默认状态素材",
      customPetRequired: "必填",
      customPetOptional: "可选",
      uploadGif: "上传 GIF",
      replaceGif: "替换 GIF",
      removeGif: "移除",
      lineDogReference: "线条小狗参照",
      referenceAsset: "参考素材",
      petStates: {
        idle: "默认状态",
        sitting: "坐下",
        happy: "开心",
        breakPrompt: "休息提醒",
        breakRunning: "休息中",
        breakDone: "休息完成",
        hydrationPrompt: "喝水提醒",
        drinking: "喝水中",
        hydrationDone: "喝水完成",
        focusGuard: "专注守护",
        focusAlert: "分心提醒",
        focusDone: "专注完成",
        sad: "难过",
        sleeping: "睡觉"
      },
      petStateDescriptions: {
        idle: "没有提醒或专注任务时显示",
        sitting: "需要安静陪伴或占位时显示",
        happy: "点击宠物或完成小互动后显示",
        breakPrompt: "休息提醒弹出时显示",
        breakRunning: "强制离屏休息倒计时时显示",
        breakDone: "确认完成休息后显示",
        hydrationPrompt: "喝水提醒弹出时显示",
        drinking: "确认喝水后的短动画",
        hydrationDone: "喝水记录完成后显示",
        focusGuard: "专注模式进行中显示",
        focusAlert: "专注时命中分心规则显示",
        focusDone: "专注计时完成后显示",
        sad: "拒绝或忽略提醒时显示",
        sleeping: "长时间安静或休息状态显示"
      },
      reminders: "提醒",
      enableBreakReminder: "开启休息提醒",
      breakInterval: "休息间隔",
      breakRunDuration: "休息时长",
      enableHydrationReminder: "开启喝水提醒",
      hydrationInterval: "喝水间隔",
      workClock: "上下班",
      customBuild: "定制版本",
      customBuildCredit: "Sin 定制 · 新增上下班倒计时",
      enableWorkClock: "显示下班倒计时",
      workStartTime: "上班时间",
      workEndTime: "下班时间",
      workDays: "工作日",
      workDayShort: ["一", "二", "三", "四", "五", "六", "日"],
      workRestDay: "今天休息",
      workDistanceToStart: "距上班",
      workDistanceToEnd: "距下班",
      workDone: "下班啦",
      enableLunch: "扣除午休",
      lunchStart: "午休开始",
      lunchEnd: "午休结束",
      enableHourlyReminder: "整点健康提醒",
      enableOvertimeReminder: "加班提醒",
      overtimeInterval: "加班提醒间隔",
      monthlySalary: "月薪",
      payMode: "计薪方式",
      payModeFixed: "固定计薪天数",
      payModePlanned: "当月工作日",
      payModeCustom: "自定义日薪",
      fixedDays: "计薪天数",
      customDaily: "日薪",
      hideEarnings: "隐藏金额",
      workCheckout: "打卡下班",
      workCheckedOut: "已打卡",
      workTodayEarned: "今日",
      workStateBefore: "未上班",
      workStateWorking: "工作中",
      workStateLunch: "午休",
      workStateAfter: "已下班",
      workStateRest: "休息日",
      workBuddy: "任务",
      enableWorkBuddy: "WorkBuddy 任务状态",
      enableWorkBuddyHelp:
        "接入 WorkBuddy 钩子后，桌宠会显示「任务中 / 等你选 / 已完成」三种状态，抬头看一眼就知道进度。",
      workBuddyNotify: "状态变化时提醒",
      workBuddyNotifyHelp: "需要你选择或任务完成时，弹出气泡并发送系统通知。",
      workBuddyIntegration: "接入状态",
      workBuddyInstalled: "已接入",
      workBuddyNotInstalled: "未接入",
      workBuddyInstall: "接入 WorkBuddy",
      workBuddyConnect: "接入",
      workBuddyInstallHint: (agent: string) => `${agent} 未接入，点「接入」写入钩子`,
      workBuddyUnsupported: "需装插件",
      workBuddyDshReadyHint: "Cordis 桥接插件已装；重启 DeepSeek Harness 后生效。",
      workBuddyDshHint: "DeepSeek Harness 没有钩子配置，要装一个桥接插件（见 README「DeepSeek Harness 接入」）",
      workBuddyOrcaReadyHint: "Orca 桥接插件已装；Orca 里 agent 的状态会同步到桌宠。",
      workBuddyOrcaHint: "Orca 要装桥接插件才能上报状态（见 README「Orca 接入」）",
      workBuddyOrcaRemovedHint: "已卸载 Orca 桥接插件，并删除事件目录。",
      diagnosticsHelp:
        "看每个 agent 装没装、这次运行有没有收到事件。显示「已接入」但事件数是 0，通常是还没重启那个 agent。",
      diagRefresh: "重新检测",
      diagCopy: "复制诊断信息",
      diagCopied: "已复制",
      diagNoEvent: "还没收到事件",
      diagJustNow: "刚刚",
      diagMinutesAgo: (n: number) => `${n} 分钟前`,
      diagHoursAgo: (n: number) => `${n} 小时前`,
      diagEventCount: (n: number) => `本次 ${n} 条`,
      diagPluginInstalled: "插件已装",
      diagMissingFile: "文件缺失",
      diagVersion: "版本",
      diagEventDir: "事件目录",
      diagAgents: "任务联动",
      credits: "积分到期提醒",
      creditsHint:
        "三家的积分都记在服务端，本地读不到余额，所以这里要你自己填。「每月几号」填的是日期（1–31），不是积分数；填了到期日或重置日，到点前桌宠会喊你。",
      creditBalance: "余额",
      creditExpiresOn: "到期日",
      creditResetDay: "每月几号",
      creditRemindDays: "提前几天",
      creditOff: "未启用",
      creditNoDate: "填个日期才会提醒",
      creditExpired: "已过期",
      creditDueToday: "今天到期",
      creditDaysLeft: (n: number) => `还剩 ${n} 天`,
      creditLink: "扫码抓取",
      creditLinkRelink: "重新抓取",
      creditLinkWaiting: "等你在浏览器里登录…",
      creditLinkTimeout: "登录超时，再点一次",
      creditLinkExpired: "登录已过期，重新扫一次",
      creditLinkUnavailable: "凭证解不开，重新扫一次",
      creditLinkNoKeychain: "系统加密不可用，没保存凭证",
      creditLinkEmpty: "接口没返回积分",
      creditLinkDisconnect: "断开",
      creditLinkConnected: (name: string) => `已连接 ${name}`,
      creditLinkSyncedAt: (time: string) => `${time} 更新`,
      creditLinkHint:
        "扫码走 WorkBuddy 官方登录，凭证用系统加密保存在本机，只在抓积分时用；随时可以断开。",
      wbSwitchSync: "从 workbuddy-switch 同步",
      wbSwitchSyncing: "同步中…",
      wbSwitchCount: (n: number) => `${n} 个账号`,
      wbSwitchUpdated: (time: string) => `${time} 同步`,
      wbSwitchEmpty: "没找到 ~/.wb-switch/accounts.json",
      wbSwitchNoToken: "读不到账号，先确认 workbuddy-switch 里有登录过的账号",
      wbSwitchHint:
        "余额是账号总量；到期日只是最早那批积分的过期时间——具体那一刻过期多少，接口不提供，所以提醒里只写「有积分要到期」。",
      workBuddyRemove: "移除接入",
      todos: "待办提醒",
      todoEnable: "待办到点提醒",
      todoEnableHint: "到点后桌宠弹气泡 + 系统通知；数据存在本机，重启不会丢。",
      todoTitle: "事项",
      todoTitlePlaceholder: "例如：提交报告",
      todoDate: "日期",
      todoTime: "时间",
      todoAdd: "添加",
      todoSave: "保存",
      todoCancel: "取消",
      todoEdit: "编辑",
      todoDelete: "删除",
      todoEmpty: "还没有待办，填一条试试",
      todoOverdue: "已过时",
      todoDoneLabel: "已完成",
      todoNeedTitle: "先写点内容",
      todoNeedTime: "日期或时间没填对",
      todoCount: (n: number) => `${n} 条未完成`,
      workBuddyRestartHint: (agent: string) => `重启 ${agent} 后生效；原配置已自动备份。`,
      workBuddyRemovedHint: (agent: string) => `已移除；重启 ${agent} 后彻底停止上报。`,
      workBuddyEventDir: "事件目录",
      workBuddyOpenDir: "打开目录",
      workBuddyShowOnPet: "在桌宠查看",
      workBuddyRedetect: "重新检测",
      workBuddyRedetecting: "检测中…",
      workBuddyEventDirHint: "钩子写事件、桌宠读事件；具体路径见「打开目录」的悬浮提示。",
      workBuddyCurrent: "当前状态",
      workBuddyPhaseRunning: "任务中",
      workBuddyPhaseNeedsInput: "等你选",
      workBuddyPhaseDone: "已完成",
      workBuddyPhaseIdle: "空闲",
      workBuddyEmptyHint: "还没收到 WorkBuddy 的任务事件。先在设置里点「接入 WorkBuddy」，再重启 WorkBuddy。",
      workBuddyTaskCount: (count: number) => `${count} 个任务`,
      focus: "专注",
      focusDuration: "专注时长",
      enableDistractionDetection: "开启分心检测",
      detectionGrace: "检测宽限时间",
      blockedApps: "屏蔽应用",
      blockedKeywords: "屏蔽关键词",
      today: "今日",
      breaks: "休息",
      waters: "喝水",
      focusMin: "专注",
      warnings: "分心",
      minuteUnit: "分钟",
      secondUnit: "秒",
      countUnit: "次",
      addListItem: "添加…",
      removeListItem: (entry: string) => `移除 ${entry}`,
      runtime: "运行状态",
      state: "状态",
      mode: "模式",
      reminder: "提醒",
      dog: "小狗",
      distraction: "分心检测",
      status: "状态",
      statusIdle: "未运行",
      statusWatching: "检测中",
      statusPermissionNeeded: "需要权限",
      statusUnsupported: "当前系统不支持",
      statusError: "检测异常",
      matched: "命中",
      app: "应用",
      checked: "检查时间",
      timers: "计时器",
      break: "休息",
      water: "喝水",
      focusEnd: "专注结束",
      updated: "更新",
      demo: "演示",
      demoBreak: "休息",
      demoWater: "喝水",
      demoFocusWarning: "分心提醒",
      demoHappy: "开心",
      resetToday: "重置今日",
      startFocus: "开始专注",
      stopFocus: "停止专注",
      diagnostics: "诊断信息",
      preloadUnavailable: "Preload 不可用",
      preloadCopy:
        "Electron preload 没有注入，桌宠控制接口暂时不可用。请重启 pnpm dev，或检查 preload 路径和 sandbox 设置。",
      off: "关闭",
      now: "现在",
      never: "从未",
      none: "无",
      visible: "显示",
      hidden: "隐藏",
      idle: "空闲",
      noActiveWindowTitle: "还没有捕获到当前窗口标题。",
      detectionOffHelp: "分心检测已关闭。开启后保存，即可预览当前活动窗口。",
      detectionWaitingHelp: "正在等待第一次活动窗口检查。",
      detectionPermissionHelp:
        "需要在系统设置里允许 PawPal 获取辅助功能权限（macOS），然后重启应用或重新开启分心检测。",
      detectionUnsupportedHelp: "当前系统暂不支持活动窗口检测，分心检测会保持关闭状态。",
      detectionErrorHelp: "活动窗口检测暂时失败。请检查权限后，重新开启分心检测或重启应用。",
      detectionPreviewHelp: "正在预览当前活动窗口。开始专注后，命中规则会触发分心提醒。",
      detectionFocusHelp: "专注期间正在检测。命中屏蔽应用或关键词会触发分心提醒。"
    },
    system: {
      unsupportedDistraction: "分心检测目前仅支持 macOS。"
    }
  },
  en: {
    bubble: {
      woof: ["woof!", "bark bark!", "arf~"],
      breakReminder: [
        "You've been sitting too long, walk for a minute!",
        "I wanna play with you~ walk for a minute!",
        "Sitting for so long… go walk for a minute!",
        "I wanna play! Walk for a minute~"
      ],
      breakDone: [
        "Yay! *tail wag*",
        "Yay yay yay I like you so much",
        "Happy!"
      ],
      breakRun: [
        (seconds: number) => `I still wanna play for ${seconds}s! Get away from the screen~`,
        (seconds: number) => `${seconds}s left, no sneaking back!`,
        (seconds: number) => `${seconds}s!`
      ],
      breakRunComplete: [
        "Done playing~ sitting back down with you",
        "I'm back! Was waiting for you~",
        "Break's over, all settled down~"
      ],
      breakIgnore: [
        "Okay… but I'll worry about you",
        "Hmm… you have to stand up next time",
        "Fine, I'll lie here and wait…"
      ],
      hydrationReminder: [
        "I'm a little thirsty… you should drink some water too?",
        "I want water! You have some too~",
        "*licks lips* …time for water~",
        "My bowl's empty! Where's your cup?"
      ],
      hydrationDone: [
        "*slurp slurp* ahh~",
        "All full!",
        "Woof, water's so good"
      ],
      focusStart: [
        (minutes: number) => `Okay, I'll keep watch for ${minutes} minutes!`,
        (minutes: number) => `Focus for ${minutes} minutes, I'm watching`
      ],
      focusWarning: [
        (rule: string) => `Hey, no ${rule}! We said we'd focus!`,
        (rule: string) => `I saw you open ${rule}~ come back!`,
        (rule: string) => `Stay away from ${rule}!`
      ],
      focusComplete: [
        "Focus time's up!",
        "Focus done! *tail wag*"
      ],
      focusCancelled: [
        "Okay, I'll keep you company for a bit",
        "All done! I'm lying down~"
      ],
      focusBack: [
        "Good, I'll keep watching~",
        "Mm! Back to work then",
        "I'll keep focusing too~"
      ],
      updateAvailable: [
        (version: string) => `Version ${version} is available. Want to see what's new?`,
        (version: string) => `PawPal has a new version: ${version}.`
      ],
      workStartSoon: [
        "5 minutes until work — get ready~",
        "Almost time to start. Fill your water cup first!",
        "Work starts soon. You've got this!"
      ],
      workStart: [
        "Work time! Let's go~",
        "Off we go! I'm right here with you",
        "Time to start. Let's do this"
      ],
      workEndSoon: [
        "15 minutes to go — start wrapping up~",
        "Almost off work. Tidy things up",
        "Just a little longer, then you're free"
      ],
      workEnd: [
        "Off work! Run~",
        "Time's up. Great job today — head home",
        "You're done! *tail wag celebration*"
      ],
      workOvertime: [
        (duration: string) => `You've been working overtime for ${duration}! Stop being a workaholic and go home`,
        (duration: string) => `Overtime again? That's ${duration} past your finish time`
      ],
      workHourly: [
        "Stand up and walk for two minutes.",
        "Take a few sips of water.",
        "Look out the window and rest your eyes.",
        "Change posture and stretch gently.",
        "Stretch and take a few slow steps."
      ],
      workCheckout: [
        "Checked out! That's it for today~",
        "All done — head home",
        "Checkout done. See you tomorrow~"
      ],
      workBuddyNeedsInput: [
        (agent: string) => `${agent} is waiting on you~`,
        (agent: string) => `${agent} has a task stuck until you pick something`,
        (agent: string) => `${agent} needs a decision — I'll wait here`
      ],
      workBuddyDone: [
        (agent: string) => `${agent} finished a task! *tail wag*`,
        (agent: string) => `${agent} closed one out — take a breather?`,
        (agent: string) => `${agent} is done! I'm keeping track`
      ],
      approvalTitle: (agent: string, tool: string) => `${agent} wants to run ${tool}`,
      approvalAllowed: "Allowed — go ahead",
      todoAck: "Got it",
      approvalDenied: "Denied — blocked",
      creditExpiring: (agent: string, days: number, balance: number | null) => {
        const when = days <= 0 ? "today" : `in ${days} day${days === 1 ? "" : "s"}`;
        const left = balance === null ? "" : `, ${balance} credits left`;
        return `${agent} credits expire ${when}${left} — go spend them`;
      },
      creditExpiringUnknown: (agent: string, days: number) => {
        const when = days <= 0 ? "today" : `in ${days} day${days === 1 ? "" : "s"}`;
        return `${agent} has credits expiring ${when} — go spend them`;
      },
      todoReminder: (title: string, when: string) => `⏰ ${when}: ${title}`,
      todoReminderMore: (title: string, when: string, more: number) =>
        `⏰ ${when}: ${title} (+${more} more)`,
    },
    actions: {
      breakDone: "I stood up",
      breakRunDone: "I'm back",
      breakSnooze: "Remind in 10 min",
      breakMute: "Leave me today",
      hydrationDone: "I drank water",
      hydrationSnooze: "Remind later",
      focusBack: "Back to work",
      focusEnd: "End Focus",
      workBuddyDismiss: "Got it",
      approvalAllow: "Allow",
      approvalDeny: "Deny",
    },
    menu: {
      showDog: "Show Pet",
      hideDog: "Hide Pet",
      startFocusMode: "Start Focus Mode",
      stopFocusMode: "Stop Focus Mode",
      demoBreakReminder: "Demo: Break Reminder",
      demoHydrationReminder: "Demo: Hydration Reminder",
      demoFocusWarning: "Demo: Distraction Nudge",
      demoHappyReaction: "Demo: Happy Reaction",
      settings: "Settings",
      resetToday: "Reset Today",
      quit: "Quit"
    },
    settings: {
      title: "Settings",
      welcomeTitle: "Welcome to PawPal",
      welcomeCopy:
        "PawPal lives in the menu bar and near the bottom of your screen. It reminds you to take breaks, drink water, and stay focused. Distraction detection is macOS-only and requires accessibility permissions.",
      dismissWelcome: "Got it",
      appearance: "Appearance",
      system: "System",
      launchAtLogin: "Launch at Login",
      launchAtLoginHelp:
        "Packaged macOS and Windows builds will start after login. Development builds only save the preference.",
      hideOnFullscreen: "Hide Pet in Full Screen",
      hideOnFullscreenHelp:
        "Automatically hide for full-screen videos and games, then restore afterward without changing your manual visibility preference.",
      about: "About",
      version: "Version",
      releaseNotes: "Release Notes",
      openReleaseNotes: "Open Releases",
      updates: "Updates",
      checkForUpdates: "Check for Updates",
      checkingUpdates: "Checking…",
      updateCheckOnLaunch: "Check Updates on Launch",
      updateCheckOnLaunchHelp:
        "When enabled, PawPal checks the latest GitHub Release on startup. Otherwise it only checks when you ask.",
      updateIdle: "Updates have not been checked yet.",
      updateAvailable: (version: string) => `Version ${version} is available.`,
      updateCurrent: (version: string) => `You are on the latest version ${version}.`,
      updateError: (message: string) => `Update check failed: ${message}`,
      updateChecking: "Checking GitHub Releases…",
      latestVersion: (version: string) => `Latest version: ${version}`,
      quickActions: "Quick Actions",
      testTools: "Test Tools",
      language: "Language",
      petAppearance: "Pet",
      customPet: "Custom",
      customPetAssets: "Custom Assets",
      customPetRequirements:
        "GIF only; the default state asset is required and other states are optional; transparent backgrounds and consistent subject size are recommended",
      customPetReady: "Ready",
      customPetMissingRequired: "Default state asset required",
      customPetRequired: "Required",
      customPetOptional: "Optional",
      uploadGif: "Upload GIF",
      replaceGif: "Replace GIF",
      removeGif: "Remove",
      lineDogReference: "Line Dog Reference",
      referenceAsset: "Reference",
      petStates: {
        idle: "Idle",
        sitting: "Sitting",
        happy: "Happy",
        breakPrompt: "Break Prompt",
        breakRunning: "Break Running",
        breakDone: "Break Done",
        hydrationPrompt: "Water Prompt",
        drinking: "Drinking",
        hydrationDone: "Water Done",
        focusGuard: "Focus Guard",
        focusAlert: "Focus Alert",
        focusDone: "Focus Done",
        sad: "Sad",
        sleeping: "Sleeping"
      },
      petStateDescriptions: {
        idle: "Shown when no reminder or focus task is active",
        sitting: "Shown for quiet companionship or placeholder moments",
        happy: "Shown after pet clicks or small completed interactions",
        breakPrompt: "Shown when a break reminder appears",
        breakRunning: "Shown during the away-from-screen break countdown",
        breakDone: "Shown after the user confirms a break",
        hydrationPrompt: "Shown when a water reminder appears",
        drinking: "Short animation after the user logs water",
        hydrationDone: "Shown after water is recorded",
        focusGuard: "Shown while Focus mode is running",
        focusAlert: "Shown when a blocked app or keyword is detected",
        focusDone: "Shown after a focus session completes",
        sad: "Shown after reminders are refused or ignored",
        sleeping: "Shown during quiet or resting moments"
      },
      reminders: "Reminders",
      enableBreakReminder: "Enable Break Reminder",
      breakInterval: "Break Interval",
      breakRunDuration: "Break Duration",
      enableHydrationReminder: "Enable Hydration Reminder",
      hydrationInterval: "Hydration Interval",
      workClock: "Work Hours",
      customBuild: "Custom Build",
      customBuildCredit: "Customized by Sin · work clock added",
      enableWorkClock: "Show Off-Work Countdown",
      workStartTime: "Start Time",
      workEndTime: "End Time",
      workDays: "Work Days",
      workDayShort: ["M", "T", "W", "T", "F", "S", "S"],
      workRestDay: "Day off",
      workDistanceToStart: "Until work",
      workDistanceToEnd: "Until off",
      workDone: "Off work",
      enableLunch: "Deduct Lunch Break",
      lunchStart: "Lunch Start",
      lunchEnd: "Lunch End",
      enableHourlyReminder: "Hourly Health Reminder",
      enableOvertimeReminder: "Overtime Reminder",
      overtimeInterval: "Overtime Interval",
      monthlySalary: "Monthly Salary",
      payMode: "Pay Mode",
      payModeFixed: "Fixed Pay Days",
      payModePlanned: "Planned Workdays",
      payModeCustom: "Custom Daily Rate",
      fixedDays: "Pay Days",
      customDaily: "Daily Rate",
      hideEarnings: "Hide Amount",
      workCheckout: "Check Out",
      workCheckedOut: "Checked Out",
      workTodayEarned: "Today",
      workStateBefore: "Not started",
      workStateWorking: "Working",
      workStateLunch: "Lunch",
      workStateAfter: "Off work",
      workStateRest: "Day off",
      workBuddy: "Tasks",
      enableWorkBuddy: "WorkBuddy Task Status",
      enableWorkBuddyHelp:
        "After connecting WorkBuddy hooks, the pet shows working / needs-you / done so one glance tells you the progress.",
      workBuddyNotify: "Notify on Status Change",
      workBuddyNotifyHelp:
        "Show a bubble and a system notification when a choice is needed or a task finishes.",
      workBuddyIntegration: "Integration",
      workBuddyInstalled: "Connected",
      workBuddyNotInstalled: "Not connected",
      workBuddyInstall: "Connect WorkBuddy",
      workBuddyConnect: "Connect",
      workBuddyInstallHint: (agent: string) => `${agent} is not connected — click Connect`,
      workBuddyUnsupported: "Needs plugin",
      workBuddyDshReadyHint: "Cordis bridge plugin installed; restart DeepSeek Harness to take effect.",
      workBuddyDshHint: "DeepSeek Harness has no hook config — install the bridge plugin (see README)",
      workBuddyOrcaReadyHint: "Orca bridge plugin installed; agent status in Orca now reaches the pet.",
      workBuddyOrcaHint: "Orca needs its bridge plugin to report status (see README)",
      workBuddyOrcaRemovedHint: "Orca bridge plugin uninstalled and its event folder removed.",
      diagnosticsHelp:
        "Shows whether each agent is wired up and whether events arrived this run. \"Connected\" with 0 events usually means the agent has not been restarted yet.",
      diagRefresh: "Re-check",
      diagCopy: "Copy diagnostics",
      diagCopied: "Copied",
      diagNoEvent: "No events yet",
      diagJustNow: "just now",
      diagMinutesAgo: (n: number) => `${n} min ago`,
      diagHoursAgo: (n: number) => `${n} h ago`,
      diagEventCount: (n: number) => `${n} this run`,
      diagPluginInstalled: "Plugin installed",
      diagMissingFile: "File missing",
      diagVersion: "Version",
      diagEventDir: "Event folder",
      diagAgents: "Agent bridge",
      credits: "Credit expiry",
      creditsHint:
        "All three track credits server-side, so the balance can't be read locally — fill it in here. \"Reset day\" wants a day of month (1–31), not an amount; set a date or a reset day and the pet will remind you.",
      creditBalance: "Balance",
      creditExpiresOn: "Expires on",
      creditResetDay: "Reset day",
      creditRemindDays: "Remind",
      creditOff: "Off",
      creditNoDate: "Add a date to get reminders",
      creditExpired: "Expired",
      creditDueToday: "Expires today",
      creditDaysLeft: (n: number) => `${n} days left`,
      creditLink: "Fetch via login",
      creditLinkRelink: "Refresh",
      creditLinkWaiting: "Waiting for you to sign in…",
      creditLinkTimeout: "Login timed out — try again",
      creditLinkExpired: "Login expired — sign in again",
      creditLinkUnavailable: "Saved credential unreadable — sign in again",
      creditLinkNoKeychain: "System encryption unavailable; nothing saved",
      creditLinkEmpty: "The API returned no credits",
      creditLinkDisconnect: "Disconnect",
      creditLinkConnected: (name: string) => `Connected as ${name}`,
      creditLinkSyncedAt: (time: string) => `updated ${time}`,
      creditLinkHint:
        "Uses WorkBuddy's official login. The credential is stored encrypted on this machine and only used to read credits; you can disconnect anytime.",
      wbSwitchSync: "Sync from workbuddy-switch",
      wbSwitchSyncing: "Syncing…",
      wbSwitchCount: (n: number) => `${n} accounts`,
      wbSwitchUpdated: (time: string) => `synced ${time}`,
      wbSwitchEmpty: "No ~/.wb-switch/accounts.json found",
      wbSwitchNoToken: "No accounts found — make sure workbuddy-switch has logged-in accounts",
      wbSwitchHint:
        "Balance is the account total; the date is only when the earliest batch expires — the API doesn't say how much, so reminders just say credits are expiring.",
      workBuddyRemove: "Disconnect",
      todos: "To-do reminders",
      todoEnable: "Remind me when due",
      todoEnableHint:
        "A bubble plus a system notification when it's due. Stored locally, survives restarts.",
      todoTitle: "Item",
      todoTitlePlaceholder: "e.g. submit the report",
      todoDate: "Date",
      todoTime: "Time",
      todoAdd: "Add",
      todoSave: "Save",
      todoCancel: "Cancel",
      todoEdit: "Edit",
      todoDelete: "Delete",
      todoEmpty: "No to-dos yet — add one below",
      todoOverdue: "Overdue",
      todoDoneLabel: "Done",
      todoNeedTitle: "Type something first",
      todoNeedTime: "Check the date and time",
      todoCount: (n: number) => `${n} open`,
      workBuddyRestartHint: (agent: string) =>
        `Restart ${agent} to take effect. The previous config is backed up.`,
      workBuddyRemovedHint: (agent: string) =>
        `Removed — restart ${agent} to stop reporting entirely.`,
      workBuddyEventDir: "Event Folder",
      workBuddyOpenDir: "Open Folder",
      workBuddyShowOnPet: "Show on Pet",
      workBuddyRedetect: "Re-detect",
      workBuddyRedetecting: "Checking…",
      workBuddyEventDirHint: "Hooks write events here and the pet reads them; hover “Open folder” to see the path.",
      workBuddyCurrent: "Current",
      workBuddyPhaseRunning: "Working",
      workBuddyPhaseNeedsInput: "Needs you",
      workBuddyPhaseDone: "Done",
      workBuddyPhaseIdle: "Idle",
      workBuddyEmptyHint:
        "No WorkBuddy events yet. Click “Connect WorkBuddy” in settings, then restart WorkBuddy.",
      workBuddyTaskCount: (count: number) => `${count} tasks`,
      focus: "Focus",
      focusDuration: "Focus Duration",
      enableDistractionDetection: "Enable Distraction Detection",
      detectionGrace: "Detection Grace",
      blockedApps: "Blocked Apps",
      blockedKeywords: "Blocked Keywords",
      today: "Today",
      breaks: "Breaks",
      waters: "Waters",
      focusMin: "Focus",
      warnings: "Distractions",
      minuteUnit: "min",
      secondUnit: "s",
      countUnit: "",
      addListItem: "Add…",
      removeListItem: (entry: string) => `Remove ${entry}`,
      runtime: "Runtime",
      state: "State",
      mode: "Mode",
      reminder: "Reminder",
      dog: "Dog",
      distraction: "Distraction",
      status: "Status",
      statusIdle: "Idle",
      statusWatching: "Watching",
      statusPermissionNeeded: "Permission needed",
      statusUnsupported: "Unsupported",
      statusError: "Detection error",
      matched: "Matched",
      app: "App",
      checked: "Checked",
      timers: "Timers",
      break: "Break",
      water: "Water",
      focusEnd: "Focus End",
      updated: "Updated",
      demo: "Demo",
      demoBreak: "Break",
      demoWater: "Water",
      demoFocusWarning: "Distraction",
      demoHappy: "Happy",
      resetToday: "Reset Today",
      startFocus: "Start Focus",
      stopFocus: "Stop Focus",
      diagnostics: "Diagnostics",
      preloadUnavailable: "Preload unavailable",
      preloadCopy:
        "Electron preload was not injected, so the pet control API is unavailable. Restart pnpm dev, or check the preload path and sandbox settings.",
      off: "off",
      now: "now",
      never: "never",
      none: "none",
      visible: "visible",
      hidden: "hidden",
      idle: "idle",
      noActiveWindowTitle: "No active window title captured yet.",
      detectionOffHelp: "Detection is off. Enable it and Save to preview the active window.",
      detectionWaitingHelp: "Waiting for the first active-window check.",
      detectionPermissionHelp:
        "Allow PawPal accessibility permissions in System Settings (macOS), then restart the app or toggle detection again.",
      detectionUnsupportedHelp:
        "Active-window detection is not supported on this system yet, so distraction detection will stay inactive.",
      detectionErrorHelp:
        "Active-window detection failed. Check permissions, then toggle detection again or restart the app.",
      detectionPreviewHelp:
        "Previewing the active window. Start Focus to trigger distraction nudges from matched rules.",
      detectionFocusHelp:
        "Watching during Focus. Matched blocked apps or keywords will trigger a distraction nudge."
    },
    system: {
      unsupportedDistraction: "Distraction detection currently supports macOS only."
    }
  }
} as const;

export type I18nBundle = (typeof I18N)[Language];

export function i18n(language: Language): I18nBundle {
  return I18N[language];
}
