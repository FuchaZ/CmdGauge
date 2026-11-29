/* CmdGauge - Command Code 用量仪表盘 (首页/用量统计/使用记录/设置/关于) + 双主题 + 中英国际化
   移植自 GoGauge (opencode-go-gauge), 数据层改为 Command Code /internal/* 接口 */
"use strict";

const $ = (id) => document.getElementById(id);

/* ================= 国际化 ================= */
const I18N = {
  zh: {
    syncing: "同步中", themeDark: "暗色", themeLight: "亮色", refresh: "刷新",
    homeTitle: "用量统计总览", today: "今天", d7: "近7天", d30: "近30天", all: "全部",
    overviewTitle: "用量概览", followRange: "数据跟随时间范围",
    todayTrend: "今日趋势", hours24: "24 小时",
    minimize: "最小化", maximize: "最大化", restore: "还原", closeWin: "关闭",
    statsTitle: "用量统计", tokenBreakdown: "Token 与成本构成",
    modelUsage: "模型用量", input: "输入", output: "输出", cost: "成本",
    usageTrend: "用量趋势", usageRecords: "使用记录", allModels: "全部模型",
    recordsPage: "使用记录", allStatus: "全部状态",
    statusCompleted: "已完成", statusFailed: "失败",
    dayUsage: "每日用量", colDay: "日期", colSuccessRate: "成功率",
    colTotalTokens: "总 TOKEN", colDuration: "耗时", colStatus: "状态",
    accountOverview: "账户总览", costTrend7d: "7 日费用趋势对比",
    todayTotalReq: "今日总请求", todayTotalTokens: "今日总 TOKEN",
    todayTotalCost: "今日总费用", todayTotalInput: "今日总输入",
    activeAccount: "当前活跃", quotaNotReady: "额度获取中…",
    sessionRemaining: "登录剩余 {n} 天", sessionExpired: "登录已过期",
    sessionUnknown: "有效期未知", sessionValidUntil: "凭证有效期至 {date}",
    overviewPanel: "账户总览面板", overviewPanelDesc: "侧边栏显示多账户总览入口，聚合展示各账户配额与用量",
    setUpdate: "软件更新", currentVersion: "当前版本", checkUpdate: "检查更新",
    checkUpdateDesc: "检查 GitHub 上是否有新版本", checkUpdateBtn: "检查更新",
    checkingUpdate: "检查中…", updateFound: "发现新版本", updateNone: "已是最新版本",
    updateFailed: "检查更新失败", goDownload: "前往下载",
    colTime: "时间", colModel: "模型", colInput: "输入", colOutput: "输出",
    colCost: "费用", colRequests: "请求", colPlan: "套餐",
    prev: "上一页", next: "下一页",
    settingsTitle: "设置", setAccount: "Command Code 账户", setLoginState: "登录状态",
    setLoginMethod: "登录方式",
    loginMethodDesc: "内置浏览器 (WebView2) 打开 commandcode.ai 登录页，自动捕获会话凭证",
    relogin: "重新登录", setLogout: "退出登录", logoutDesc: "清除本地凭证与缓存数据", logout: "退出登录",
    setAutoSync: "自动同步", autoSync: "自动增量同步", autoSyncDesc: "按间隔拉取最新用量记录",
    syncInterval: "同步间隔", syncIntervalDesc: "多久自动同步一次",
    min1: "1 分钟", min5: "5 分钟", min15: "15 分钟", min30: "30 分钟",
    syncRange: "本地保留范围",
    syncRangeDesc: "本地数据保留窗口；\"所有\"= 不裁剪。官方接口只提供最近 1 天明细，历史靠本机累积",
    d30short: "30天", d60: "60天", d90: "90天", d180: "180天",
    fullSync: "立即全量同步", fullSyncDesc: "重新拉取窗口内记录，补全数据", startFullSync: "开始全量同步",
    setAppearance: "外观", theme: "主题", themeDesc: "亮色 / 深色，顶栏按钮快捷切换",
    light: "浅色", dark: "深色", currency: "默认货币", currencyDesc: "费用主显示货币（实时汇率）",
    language: "语言 / Language", languageDesc: "界面显示语言",
    numberUnit: "数字单位", numberUnitDesc: "Token 数量的进位与单位显示",
    unitEn: "英文 (K / M / B)", unitZh: "中文 (万 / 亿)",
    setData: "数据", dataDir: "数据目录", syncInfo: "同步记录",
    officialPage: "官方用量页", openInBrowser: "在浏览器打开",
    aboutTitle: "关于", aboutIntro: "简介",
    introText: "是一款本地优先的 Command Code 用量面板：额度窗口、Token 与成本构成、模型排行、每日用量与请求明细整理在同一处，打开即见。所有数据仅保存在本地，登录凭证只用于同步官方接口。",
    aboutFeatures: "功能", feat1: "额度窗口实时监控（5 小时 / 每周 / 每月）",
    feat2: "今日用量与 24 小时趋势", feat3: "各模型 Token 与成本排行、用量趋势",
    feat4: "请求级明细与每日汇总，支持模型/状态筛选", feat5: "自动同步数据（本地累积历史），无需手动刷新",
    aboutLinks: "链接", dataSource: "数据来源", aboutThanks: "致谢",
    thanksText: "界面基于", thanksText2: "移植。",
    pageFoot: "{version} · CmdGauge · 数据仅保存在本地 · 数据来自 Command Code",
    loginTitle: "连接 Command Code",
    welcomeDesc: "本地优先的 Command Code 用量仪表盘 — 额度窗口、Token 与成本构成、模型排行、请求明细，打开即见。",
    welcomeFeat1: "额度实时监控（5 小时 / 每周 / 每月）",
    welcomeFeat2: "Token / 成本 / 耗时全维度统计与 24 小时趋势",
    welcomeFeat3: "数据仅保存在本机，安全私密",
    loginBtn: "立即登录",
    loginNote: "点击后将打开 commandcode.ai 官方登录页完成登录。",
    apikeyLogin: "使用 API Key 登录", apikeyTitle: "使用 API Key 登录",
    apikeyHint: "API Key 模式仅能获取额度与账单汇总 —— 官方 /alpha 接口不含请求级明细、每日用量与缓存指标。想要完整功能请用浏览器登录。",
    apikeyPlaceholder: "粘贴 Command Code API Key",
    apikeyEmpty: "请填写 API Key", apikeyInvalid: "API Key 无效或已过期",
    apikeyOk: "API Key 登录成功",
    authCookie: "浏览器会话", authApikey: "API Key",
    apikeyLimited: "API Key 模式：无请求明细与缓存指标",
    quitApp: "退出应用",
    w5h: "5 小时窗口", wWeekly: "每周窗口", wMonthly: "每月额度",
    remaining: "剩余", used: "已用", resetsIn: "重置于", resetsAt: "重置于",
    totalTokens: "总 TOKEN", totalRequests: "总请求", totalCost: "总费用",
    cacheCost: "缓存成本", cacheCostRatio: "缓存成本占比", ofInputCost: "占输入成本",
    cacheHitRate: "缓存命中率", cacheRead: "缓存读", cacheWrite: "缓存写",
    cacheSavings: "缓存节省", missTokens: "未命中",
    cacheNoData: "暂无缓存数据，随同步累积", fromBuckets: "来自上游 5 分钟聚合桶",
    planEstimated: "额度按套餐估算",
    billingPeriodHint: "账单周期累计（API Key 模式无请求明细）",
    noHourlyData: "API Key 模式无逐小时数据",
    noModelData: "API Key 模式无按模型数据",
    successRate: "成功率", successCount: "成功", failedCount: "失败",
    avgDuration: "平均耗时", avgCost: "平均成本",
    inputCost: "输入成本", outputCost: "输出成本",
    generated: "生成", dailyAvg: "日均", requestsUnit: "次请求",
    currentRange: "当前范围", avgPer: "均", perReq: "/次",
    noData: "暂无记录", loadFailed: "加载失败", totalN: "共", items: "条",
    pageOf: "第", ofPages: "页", pages: "页",
    loggedIn: "已登录", notLoggedIn: "未登录",
    lastSync: "上次同步", records: "条记录", updatedAt: "更新于",
    justNow: "刚刚", minAgo: "分钟前", hrAgo: "小时前", dayAgo: "天前", never: "从未同步",
    dUnit: "天", hUnit: "小时", mUnit: "分钟", soon: "即将重置",
    confirm: "确认", cancel: "取消", ok: "确定",
    fullSyncConfirm: "将重新拉取窗口内的用量记录并补齐本地数据，确定开始？", startSync: "开始同步",
    reloginConfirmNew: "将打开官方登录页重新登录当前账号，确定？",
    logoutConfirm: "退出将清除本地凭证与全部缓存数据，确定退出？", quit: "退出",
    quotaFail: "额度获取失败", retryTip: "点击右上角刷新重试",
    syncIntervalSet: "同步间隔已设为", syncRangeUpdated: "本地保留范围已更新",
    trendHint: "30 天", trend7d: "7 天", billingPeriod: "账单周期", daysLeft: "天后重置",
    plan: "套餐", monthlyGranted: "月度额度",
    setUsers: "用户管理", addUser: "添加用户", addUserTip: "登录新的 Command Code 账号并保存到本机",
    userSwitchTip: "切换用户", userCountTip: "已登录用户数",
    switchTo: "切换", currentUserBadge: "当前", renameBtn: "重命名", deleteUser: "删除",
    renameTitle: "重命名用户", save: "保存", deleteUserTitle: "删除用户",
    deleteUserConfirm: "确定删除用户「{name}」？其本地用量数据与同步记录将一并清除，且无法恢复。",
    userDeleted: "用户已删除", userRenamed: "已重命名", switchedAccount: "已切换账号",
    noUsers: "暂无账号，点击右上角「添加用户」登录",
    loggedOut: "已退出登录",
    logoutUserConfirm: "将退出「{name}」并清除其本地用量数据与同步记录，确定？",
    authExpired: "登录已过期，请重新登录",
    browserAuth: "浏览器授权登录", browserAuthShort: "浏览器授权", browserAuthDesc: "在系统默认浏览器里批准一次授权，复用你已有的 commandcode.ai 登录态，无需再输入账号密码",
    browserAuthWaiting: "等待在浏览器中批准…", browserAuthSaving: "校验 Key 并保存账号…",
    browserAuthDone: "浏览器授权成功", browserAuthCanceled: "授权已取消",
    browserAuthNote: "浏览器授权拿到的是 API Key（额度与账单汇总）；请求级明细请用「立即登录」的内置窗口捕获会话",
    browserAuthOpenFail: "无法自动打开系统浏览器，请手动打开授权页：", cliImport: "导入 CLI 登录",
    cliImportDesc: "读取官方 CLI（commandcode login）已保存的凭证，只读不修改",
    cliImportOk: "已导入 CLI 登录的账号", cliImportFail: "导入 CLI 凭证失败",
  },
  en: {
    syncing: "Syncing", themeDark: "Dark", themeLight: "Light", refresh: "Refresh",
    homeTitle: "Usage Overview", today: "Today", d7: "7 Days", d30: "30 Days", all: "All",
    overviewTitle: "Usage Overview", followRange: "Follows selected range",
    todayTrend: "Today's Trend", hours24: "24 Hours",
    minimize: "Minimize", maximize: "Maximize", restore: "Restore", closeWin: "Close",
    statsTitle: "Usage Stats", tokenBreakdown: "Tokens & Cost",
    modelUsage: "Model Usage", input: "Input", output: "Output", cost: "Cost",
    usageTrend: "Usage Trend", usageRecords: "Usage Records", allModels: "All Models",
    recordsPage: "Records", allStatus: "All Status",
    statusCompleted: "Completed", statusFailed: "Failed",
    dayUsage: "Daily Usage", colDay: "Date", colSuccessRate: "Success",
    colTotalTokens: "Total Tokens", colDuration: "Latency", colStatus: "Status",
    accountOverview: "Accounts Overview", costTrend7d: "7-Day Cost Trend",
    todayTotalReq: "Today Requests", todayTotalTokens: "Today Tokens",
    todayTotalCost: "Today Cost", todayTotalInput: "Today Input",
    activeAccount: "Active", quotaNotReady: "Fetching quota…",
    sessionRemaining: "{n}d login left", sessionExpired: "Login expired",
    sessionUnknown: "expiry unknown", sessionValidUntil: "Credentials valid until {date}",
    overviewPanel: "Accounts Panel", overviewPanelDesc: "Show multi-account overview entry in sidebar",
    setUpdate: "Software Update", currentVersion: "Current Version", checkUpdate: "Check Updates",
    checkUpdateDesc: "Check GitHub for new versions", checkUpdateBtn: "Check Updates",
    checkingUpdate: "Checking…", updateFound: "New Version Available", updateNone: "You're up to date",
    updateFailed: "Check failed", goDownload: "Go to Download",
    colTime: "Time", colModel: "Model", colInput: "Input", colOutput: "Output",
    colCost: "Cost", colRequests: "Requests", colPlan: "Plan",
    prev: "Prev", next: "Next",
    settingsTitle: "Settings", setAccount: "Command Code Account", setLoginState: "Login Status",
    setLoginMethod: "Login Method",
    loginMethodDesc: "Built-in browser (WebView2) opens commandcode.ai and captures the session automatically",
    relogin: "Re-login", setLogout: "Logout", logoutDesc: "Clear local credentials and cached data", logout: "Logout",
    setAutoSync: "Auto Sync", autoSync: "Auto incremental sync", autoSyncDesc: "Fetch latest usage records at interval",
    syncInterval: "Sync Interval", syncIntervalDesc: "How often to auto sync",
    min1: "1 min", min5: "5 min", min15: "15 min", min30: "30 min",
    syncRange: "Local Retention",
    syncRangeDesc: "Local data retention window; \"All\" = never prune. The official API only serves the last day, history accumulates locally",
    d30short: "30d", d60: "60d", d90: "90d", d180: "180d",
    fullSync: "Full Sync Now", fullSyncDesc: "Re-fetch records in window to fill gaps", startFullSync: "Start Full Sync",
    setAppearance: "Appearance", theme: "Theme", themeDesc: "Light / Dark, quick toggle in top bar",
    light: "Light", dark: "Dark", currency: "Currency", currencyDesc: "Primary currency for costs (live FX rate)",
    language: "Language", languageDesc: "Interface language",
    numberUnit: "Number Unit", numberUnitDesc: "Token number units",
    unitEn: "English (K / M / B)", unitZh: "Chinese (万 / 亿)",
    setData: "Data", dataDir: "Data Directory", syncInfo: "Sync History",
    officialPage: "Official Usage Page", openInBrowser: "Open in Browser",
    aboutTitle: "About", aboutIntro: "Intro",
    introText: "is a local-first Command Code usage dashboard: quota windows, tokens & cost breakdown, model ranking, daily usage and request records in one place. All data stays on your machine; credentials are only used to sync official APIs.",
    aboutFeatures: "Features", feat1: "Quota window monitoring (5h / weekly / monthly)",
    feat2: "Today's usage with 24-hour trend", feat3: "Per-model token & cost ranking and trend",
    feat4: "Request records and daily rollups with model/status filters", feat5: "Auto sync — history accumulates locally",
    aboutLinks: "Links", dataSource: "Data source", aboutThanks: "Thanks",
    thanksText: "UI ported from", thanksText2: ".",
    pageFoot: "{version} · CmdGauge · Local-only data · Data from Command Code",
    loginTitle: "Connect Command Code",
    welcomeDesc: "A local-first Command Code usage dashboard — quota windows, tokens & cost, model ranking and request records in one place.",
    welcomeFeat1: "Real-time quota monitoring (5h / weekly / monthly)",
    welcomeFeat2: "Full token / cost / latency stats with 24-hour trend",
    welcomeFeat3: "All data stays on your machine — private & safe",
    loginBtn: "Login Now",
    loginNote: "Clicking opens the official commandcode.ai sign-in page.",
    apikeyLogin: "Sign in with API Key", apikeyTitle: "Sign in with API Key",
    apikeyHint: "API Key mode only reaches quota and billing aggregates — the official /alpha endpoints expose no per-request records, daily rollups or cache metrics. Use browser sign-in for full features.",
    apikeyPlaceholder: "Paste your Command Code API Key",
    apikeyEmpty: "API Key is required", apikeyInvalid: "API Key is invalid or expired",
    apikeyOk: "Signed in with API Key",
    authCookie: "Browser session", authApikey: "API Key",
    apikeyLimited: "API Key mode: no request records or cache metrics",
    quitApp: "Quit App",
    w5h: "5-Hour Window", wWeekly: "Weekly Window", wMonthly: "Monthly Credits",
    remaining: "Remaining", used: "Used", resetsIn: "Resets in", resetsAt: "Resets",
    totalTokens: "Total Tokens", totalRequests: "Requests", totalCost: "Total Cost",
    cacheCost: "Cache Cost", cacheCostRatio: "Cache Cost Share", ofInputCost: "of input cost",
    cacheHitRate: "Cache Hit Rate", cacheRead: "Cache Read", cacheWrite: "Cache Write",
    cacheSavings: "Cache Saved", missTokens: "Missed",
    cacheNoData: "No cache data yet — accumulates with sync", fromBuckets: "from upstream 5-min buckets",
    planEstimated: "credits estimated from plan",
    billingPeriodHint: "Billing-period totals (API Key mode has no request records)",
    noHourlyData: "No hourly data in API Key mode",
    noModelData: "No per-model data in API Key mode",
    successRate: "Success Rate", successCount: "Succeeded", failedCount: "Failed",
    avgDuration: "Avg Latency", avgCost: "Avg Cost",
    inputCost: "Input Cost", outputCost: "Output Cost",
    generated: "generated", dailyAvg: "daily avg", requestsUnit: "requests",
    currentRange: "current range", avgPer: "avg", perReq: "/req",
    noData: "No records", loadFailed: "Failed to load", totalN: "Total", items: "records",
    pageOf: "Page", ofPages: "of", pages: "pages",
    loggedIn: "Logged in", notLoggedIn: "Not logged in",
    lastSync: "Last sync", records: "records", updatedAt: "Updated",
    justNow: "just now", minAgo: "min ago", hrAgo: "hr ago", dayAgo: "d ago", never: "Never synced",
    dUnit: "d", hUnit: "h", mUnit: "m", soon: "resets soon",
    confirm: "Confirm", cancel: "Cancel", ok: "OK",
    fullSyncConfirm: "This will re-fetch records in the window and fill local data. Continue?", startSync: "Start Sync",
    reloginConfirmNew: "This opens the official sign-in page to re-login the current account. Continue?",
    logoutConfirm: "This will clear local credentials and all cached data. Continue?", quit: "Logout",
    quotaFail: "Quota fetch failed", retryTip: "Click refresh in top bar to retry",
    syncIntervalSet: "Sync interval set to", syncRangeUpdated: "Local retention updated",
    trendHint: "30 days", trend7d: "7 days", billingPeriod: "Billing period", daysLeft: "days to reset",
    plan: "Plan", monthlyGranted: "Monthly credits",
    setUsers: "User Management", addUser: "Add User", addUserTip: "Sign in with another Command Code account",
    userSwitchTip: "Switch user", userCountTip: "Logged-in users",
    switchTo: "Switch", currentUserBadge: "Active", renameBtn: "Rename", deleteUser: "Delete",
    renameTitle: "Rename User", save: "Save", deleteUserTitle: "Delete User",
    deleteUserConfirm: "Delete user \"{name}\"? Their local usage data and sync history will be removed permanently.",
    userDeleted: "User deleted", userRenamed: "Renamed", switchedAccount: "Account switched",
    noUsers: "No accounts yet — click \"Add User\" to sign in",
    loggedOut: "Signed out",
    logoutUserConfirm: "Sign out \"{name}\" and remove their local usage data and sync history?",
    authExpired: "Session expired — please sign in again",
    browserAuth: "Sign in via Browser", browserAuthShort: "Browser Auth", browserAuthDesc: "Approve once in your default browser to reuse your existing commandcode.ai session — no passwords needed",
    browserAuthWaiting: "Waiting for approval in your browser…", browserAuthSaving: "Verifying key and saving account…",
    browserAuthDone: "Signed in via browser", browserAuthCanceled: "Authorization canceled",
    browserAuthNote: "Browser auth yields an API key (quota & billing summary). For per-request records use the built-in window via \"Login Now\"",
    browserAuthOpenFail: "Couldn't open the system browser — open this URL manually: ", cliImport: "Import CLI Login",
    cliImportDesc: "Reads the credential saved by the official CLI (commandcode login), read-only",
    cliImportOk: "Imported CLI account", cliImportFail: "Failed to import CLI credential",
  },
};
let lang = "zh";
function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key; }

let state = {
  page: "home",
  range: "today",
  statsRange: "7d",
  modelDim: "input",
  data: null,
  exchangeRate: 7.0,
  currency: "USD",
  numberUnit: "en",  // 数字单位: en (K/M/B) / zh (万/亿)
  darkMode: false,
  syncTimer: null,
  quotaRetryTimer: null,
  ovRetryTimer: null,
  records: { page: 1, pageSize: 7, total: 0, model: "", status: "" },
  days: { page: 1, pageSize: 7, total: 0 },
  settings: { sync_interval_sec: 300, window_days: 60, auto_sync: true },
};

const COLOR = { input: "#4f8ef7", output: "#22c55e", cost: "#d97706", cache: "#06b6d4", requests: "#7c5cf6" };
const QUOTA_LABEL = { "5h": () => t("w5h"), "Weekly": () => t("wWeekly"), "Monthly": () => t("wMonthly") };
const QUOTA_CLS = { "5h": "c-rolling", "Weekly": "c-week", "Monthly": "c-month" };
const PLAN_NAMES = {
  "individual-go": "Individual Go", "individual-pro": "Individual Pro",
  "individual-max": "Individual Max", "team": "Team", "org": "Organization",
};

/* ---------------- 格式化 ---------------- */
function fmtTokens(n) {
  n = Number(n) || 0;
  // 数字单位偏好: 中文按 1e4/1e8 进「万/亿」, 英文按 1e3/1e6/1e9 进 k/M/B
  const scales = state.numberUnit === "zh"
    ? [[1e8, "亿", 2], [1e4, "万", 2]]
    : [[1e9, "B", 2], [1e6, "M", 2], [1e3, "k", 1]];
  return fmtScaled(n, scales);
}
/* 按档位表 (除数/单位/小数位, 从大到小) 格式化数字.
   选档后必须回查**舍入后**是否够到上一档: 999999 在 k 档保留 1 位小数会进位成
   "1000.0k", 应显示 "1.00M"; 中文同理 (99999999 -> "1.00亿" 而非 "10000.00万")。*/
function fmtScaled(n, scales) {
  let idx = -1;
  for (let i = 0; i < scales.length; i++) {
    if (n >= scales[i][0]) { idx = i; break; }
  }
  if (idx < 0) return String(Math.round(n));
  const [div, unit, digits] = scales[idx];
  // 浮点容差: 999.999*1000 未必严格等于 1000000
  if (idx > 0 && Number((n / div).toFixed(digits)) * div >= scales[idx - 1][0] - div * 1e-6) {
    const [pdiv, punit, pdigits] = scales[idx - 1];
    return (n / pdiv).toFixed(pdigits) + punit;
  }
  return (n / div).toFixed(digits) + unit;
}
function fmtInt(n) { return Number(n || 0).toLocaleString("en-US"); }
/* Command Code 按美元计费且单次成本常小到 1e-5, 分档保留精度 */
function fmtMoney(usd) {
  usd = Number(usd) || 0;
  const sign = usd < 0 ? "-" : "";
  const v = Math.abs(usd);
  if (state.currency === "CNY") {
    const c = v * state.exchangeRate;
    if (c >= 1) return sign + "¥" + c.toFixed(2);
    if (c >= 0.01) return sign + "¥" + c.toFixed(4);
    if (c > 0) return sign + "¥" + c.toFixed(6);
    return "¥0";
  }
  if (v >= 1) return sign + "$" + v.toFixed(2);
  if (v >= 0.01) return sign + "$" + v.toFixed(4);
  if (v > 0) return sign + "$" + v.toFixed(6);
  return "$0";
}
/* 毫秒耗时 (接口 durationTotal 单位 ms) */
function fmtMs(ms) {
  ms = Math.max(0, Number(ms) || 0);
  if (ms < 1000) return Math.round(ms) + " ms";
  const s = ms / 1000;
  if (s < 60) return s.toFixed(1) + " s";
  const m = Math.floor(s / 60);
  return m + "m " + Math.round(s % 60) + "s";
}
/* 秒级倒计时 */
function fmtDur(sec) {
  sec = Math.max(0, Number(sec) || 0);
  const d = Math.floor(sec / 86400), h = Math.floor((sec % 86400) / 3600), m = Math.floor((sec % 3600) / 60);
  if (d > 0) return d + " " + t("dUnit") + " " + h + " " + t("hUnit");
  if (h > 0) return h + " " + t("hUnit") + " " + m + " " + t("mUnit");
  if (m > 0) return m + " " + t("mUnit");
  return t("soon");
}
function fmtDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return "—";
  const pad = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
function fmtDate(day) {
  if (!day) return "—";
  const d = new Date(day + "T00:00:00");
  if (isNaN(d)) return String(day);
  const pad = (x) => String(x).padStart(2, "0");
  const wd = lang === "zh" ? "日一二三四五六"[d.getDay()] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()];
  return lang === "zh"
    ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} 周${wd}`
    : `${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${wd}`;
}
function fmtRelative(iso) {
  if (!iso) return t("never");
  const d = new Date(iso);
  if (isNaN(d)) return t("never");
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return t("justNow");
  if (diff < 3600) return Math.floor(diff / 60) + " " + t("minAgo");
  if (diff < 86400) return Math.floor(diff / 3600) + " " + t("hrAgo");
  return Math.floor(diff / 86400) + " " + t("dayAgo");
}
function fmtPercent(v, digits = 1) { return (Number(v) || 0).toFixed(digits) + "%"; }
function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/* ---------------- API ---------------- */
async function api(path, opts = {}) {
  const resp = await fetch(path, { headers: { "Content-Type": "application/json" }, ...opts });
  if (!resp.ok) {
    let msg = "HTTP " + resp.status;
    try { const b = await resp.json(); if (b && b.error) msg = b.error; } catch (e) { /* 无 body 或非 JSON 时保持默认 */ }
    throw new Error(msg);
  }
  return resp.json();
}

/* ---------------- 语言切换 ---------------- */
function applyLang(l) {
  lang = l === "en" ? "en" : "zh";
  persistPref("lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  applyMaximized(maximized);  // 最大化按钮的 title 是动态的, 语言切换后重刷
  document.querySelectorAll("#set-lang-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.v === lang));
  // 版本号唯一来源为后端 /api/version (app/__init__.py)
  const ver = APP_VERSION ? "v" + APP_VERSION : "CmdGauge";
  const aboutSub = document.getElementById("about-sub");
  if (aboutSub) aboutSub.textContent = `${ver} · Command Code Usage Panel`;
  const pf = document.querySelector('[data-i18n="pageFoot"]');
  if (pf) pf.textContent = t("pageFoot").replace("{version}", ver);
  const sv = document.getElementById("set-version");
  if (sv) sv.textContent = APP_VERSION ? `v${APP_VERSION}` : "—";
  if (state.data) {
    renderAll(state.data);
    renderSettings();
    loadRecords().catch(() => {});
    loadDays().catch(() => {});
  }
}

/* ---------------- 弹框 / Toast ---------------- */
function showModal({ title = t("confirm"), message = "", okText = t("ok"), cancelText = t("cancel"), danger = false, onOk }) {
  const overlay = $("modal-overlay");
  $("modal-title").textContent = title;
  $("modal-message").innerHTML = message;
  $("modal-ok").textContent = okText;
  $("modal-cancel").textContent = cancelText;
  $("modal-cancel").hidden = !cancelText;
  const icon = $("modal-icon");
  icon.className = "modal-icon" + (danger ? " danger" : "");
  icon.textContent = danger ? "⚠" : "?";
  overlay.hidden = false;
  const cleanup = () => { overlay.hidden = true; $("modal-ok").onclick = null; $("modal-cancel").onclick = null; };
  // onOk 返回 false 表示校验未通过: 保持弹窗打开 (输入不丢)
  $("modal-ok").onclick = async () => {
    let keepOpen = false;
    if (onOk) keepOpen = (await onOk()) === false;
    if (!keepOpen) cleanup();
  };
  $("modal-cancel").onclick = () => { cleanup(); };
}
function toast(msg, type = "ok") {
  const wrap = $("toast-wrap");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 300); }, 3200);
}

/* ---------------- 标题栏 ---------------- */
async function pywebviewApi() {
  try { if (window.pywebview && window.pywebview.api) return window.pywebview.api; } catch (e) { /* ignore */ }
  return null;
}
/* ---------------- 最大化 / 还原 ----------------
   标题栏按钮 + 双击标题栏两种入口。窗口是 frameless, 没有系统边框/最大化按钮,
   后端按当前显示器的工作区自己算矩形 (用 Win32 SW_MAXIMIZE 会盖住任务栏),
   状态也由后端推回来 —— 拖标题栏取消最大化时前端图标要跟着换。 */
const TB_MAX_ICON = '<svg viewBox="0 0 12 12"><rect x="2.5" y="2.5" width="7" height="7" rx="1.3"/></svg>';
const TB_RESTORE_ICON = '<svg viewBox="0 0 12 12"><rect x="2" y="4.4" width="5.6" height="5.6" rx="1.2"/><path d="M4.3 4.4V3.5A1.3 1.3 0 0 1 5.6 2.2h2.9A1.3 1.3 0 0 1 9.8 3.5v2.9a1.3 1.3 0 0 1-1.3 1.3h-.9"/></svg>';
let maximized = false;  // 切语言时要按当前状态重刷按钮 title
function applyMaximized(max) {
  const btn = $("tb-max");
  if (!btn) return;
  maximized = !!max;
  btn.innerHTML = max ? TB_RESTORE_ICON : TB_MAX_ICON;
  btn.title = max ? t("restore") : t("maximize");
}
async function toggleMaximize() {
  const a = await pywebviewApi();
  if (!a || !a.toggle_maximize) return;
  try {
    const r = await a.toggle_maximize();
    applyMaximized(!!(r && r.maximized));
  } catch (e) { /* 窗口可能正在关闭 */ }
}
window.cmdgaugeOnMaximizeChange = (max) => applyMaximized(!!max);

function bindTitlebar() {
  $("tb-min").addEventListener("click", async () => { const a = await pywebviewApi(); if (a) a.minimize(); });
  $("tb-max").addEventListener("click", () => { toggleMaximize(); });
  $("tb-close").addEventListener("click", async () => { const a = await pywebviewApi(); if (a) a.close(); });
  $("tb-theme").addEventListener("click", () => applyDarkMode(document.documentElement.dataset.theme !== "dark"));
  const tb = document.querySelector(".tb");
  /* 双击标题栏切换最大化 (Windows 习惯): 原生拖拽后页面收不到 mouseup, 系统
     dblclick 事件不可靠, 改用 mousedown 时间戳自判; 按钮/用户菜单上照旧不触发 */
  let lastDown = 0;
  tb.addEventListener("mousedown", async (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("button, a, #user-menu")) return;
    e.preventDefault();
    const now = Date.now();
    if (now - lastDown < 500) {
      lastDown = 0;
      toggleMaximize();
      return;
    }
    lastDown = now;
    /* 拖动首选系统原生模态拖拽: mousedown 一次桥调用 (drag_window), 后端在 UI
       线程 ReleaseCapture + WM_NCLBUTTONDOWN+HTCAPTION 进系统 SC_MOVE 循环 ——
       拖动期间零 IPC, 光标以原生速率跟手; 快拖出窗/跨屏/DPI 全由系统处理, Win11
       拖到屏幕顶还能呼出 Snap 布局。桥未就绪/后端返回 false (最大化/失败) →
       增量 fallback。最大化必走增量: 窗口矩形是后端摆的"假最大化", 原生循环
       没有"拖离最大化自动还原"语义, 直接拖会瞬移 (move_by 会先还原再拖)。 */
    if (!maximized) {
      try {
        const a = await pywebviewApi();
        const ok = a && a.drag_window ? await a.drag_window() : false;
        if (ok) return;
      } catch (err) { /* 桥失败 → 增量 fallback */ }
    }
    startTitlebarDrag(e);
  });

  /* 增量 fallback (最大化/桥未就绪/原生失败时), 替代 pywebview easy_drag:
     Chromium/WebView2 的 e.screenX/screenY 是 DIP(逻辑像素), 而后端 move_by 用
     GetWindowRect/SetWindowPos 的物理像素坐标系 —— 增量必须乘 devicePixelRatio
     换算, 否则高 DPI/缩放屏上窗口只以鼠标的 1/scale 速度移动 ("不跟手")。
     物理像素以浮点累积、发整数、留小数余量到下一帧, 保证无取整漂移;
     moving 限制在途桥调用 ≤1 —— 快拖时调用在桥上积压会让窗口追不上光标、停手滑行。 */
  let drag = null;
  let pending = { x: 0, y: 0 };  // 物理像素 (含小数余量)
  let rafId = null;
  let moving = false;
  function startTitlebarDrag(e) {
    drag = { lx: e.screenX, ly: e.screenY, dpr: window.devicePixelRatio || 1 };
    pending = { x: 0, y: 0 };
  }
  function cancelDrag() {
    drag = null;  // 先清标志: flushDrag 发出剩余增量后不再续帧
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    flushDrag();
  }
  function flushDrag() {
    rafId = null;
    if (moving && drag) { rafId = requestAnimationFrame(flushDrag); return; }  // 在途: 下一帧再发
    if (!pending.x && !pending.y) return;
    const dx = Math.round(pending.x), dy = Math.round(pending.y);
    pending.x -= dx; pending.y -= dy;  // 保留小数余量
    if (!dx && !dy) return;
    moving = true;
    pywebviewApi().then((a) => {
      if (a && a.move_by) {
        Promise.resolve(a.move_by(dx, dy)).catch(() => {}).finally(() => { moving = false; });
      } else {
        moving = false;
      }
    }).catch(() => { moving = false; });
  }
  window.addEventListener("mousemove", (e) => {
    if (!drag) return;
    if (!(e.buttons & 1)) { cancelDrag(); return; }  // 按键已释放(mouseup 丢失): 终止幽灵拖动
    drag.dpr = window.devicePixelRatio || 1;  // 实时读: 跨屏拖动时缩放率可能中途变
    pending.x += (e.screenX - drag.lx) * drag.dpr;
    pending.y += (e.screenY - drag.ly) * drag.dpr;
    drag.lx = e.screenX;
    drag.ly = e.screenY;
    if (!rafId) rafId = requestAnimationFrame(flushDrag);
  });
  window.addEventListener("mouseup", cancelDrag);
  window.addEventListener("blur", cancelDrag);  // alt-tab/弹窗抢焦点时 mouseup 会丢
}

/* ---------------- 窗口边缘调整大小 ----------------
   frameless 窗口在 Windows 上失去系统边框, 系统不再提供边缘拖拽, 因此在前端
   捕获窗口边缘的拖拽并在后端用 SetWindowPos 实现 (与标题栏拖动 move_by 同源)。

   **热区必须是「显式声明 cursor 的覆盖层」, 不能靠 html 上的 cursor 继承**:
   实测本页面命中元素链上 body / .main 的 computed cursor 是 `default` (显式值),
   而显式声明优先于继承 —— 在 html 上设 ew-resize 会被它们整个盖掉, 指针永远是
   箭头 (用户"放在边缘没有可拖动箭头")。而自带 cursor 的 grip 元素一定能改变
   指针 (实测 hCursor 从 65539 箭头 → 65553 双向箭头)。
   另: 6px 热区在高 DPI 屏上极难命中, 实测 8px (125% 缩放约 10 物理像素) 才顺手。
   抓取层只在最外 8px, 不挡滚动条/按钮 (页面内容距窗口边缘 ≥14px)。 */
const RESIZE_EDGE_PX = 8;
const RESIZE_CORNER_PX = 14;
const EDGE_CURSOR = {
  n: "ns-resize", s: "ns-resize", e: "ew-resize", w: "ew-resize",
  ne: "nesw-resize", sw: "nesw-resize", nw: "nwse-resize", se: "nwse-resize",
};
let resizeEdge = "";
let resizeLast = { lx: 0, ly: 0 };
let resizePending = { x: 0, y: 0 };  // 物理像素 (含小数余量)
let resizeDpr = 1;
let resizeRaf = null;
let resizing = false;  // 在途 resize_by ≤1: 桥积压防护 (同标题栏 fallback 的 moving)

/* 八向抓取层: 每块自带 cursor, 悬停即变形; mousedown 委托到层容器 */
function buildResizeGrips() {
  const E = RESIZE_EDGE_PX, C = RESIZE_CORNER_PX;
  const specs = [
    ["n", `top:0;left:${C}px;right:${C}px;height:${E}px`],
    ["s", `bottom:0;left:${C}px;right:${C}px;height:${E}px`],
    ["w", `top:${C}px;bottom:${C}px;left:0;width:${E}px`],
    ["e", `top:${C}px;bottom:${C}px;right:0;width:${E}px`],
    ["nw", `top:0;left:0;width:${C}px;height:${C}px`],
    ["ne", `top:0;right:0;width:${C}px;height:${C}px`],
    ["sw", `bottom:0;left:0;width:${C}px;height:${C}px`],
    ["se", `bottom:0;right:0;width:${C}px;height:${C}px`],
  ];
  const layer = document.createElement("div");
  layer.id = "resize-grips";
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:99999";
  for (const [edge, pos] of specs) {
    const g = document.createElement("div");
    g.dataset.edge = edge;
    g.style.cssText = `position:absolute;pointer-events:auto;cursor:${EDGE_CURSOR[edge]};${pos}`;
    layer.appendChild(g);
  }
  document.body.appendChild(layer);
  return layer;
}

/* 拖动过程中鼠标会滑出抓取层, 用 body 兜住: body 的 inline cursor 覆盖它自己的
   default 声明, 再加 .resizing 让子元素 (computed 为 default 的 .main 等) 一起继承 */
function setResizeCursor(edge) {
  document.body.style.cursor = EDGE_CURSOR[edge] || "";
  document.body.classList.toggle("resizing", !!edge);
}
function flushResize() {
  resizeRaf = null;
  if (!resizeEdge || (!resizePending.x && !resizePending.y)) return;
  if (resizing) { resizeRaf = requestAnimationFrame(flushResize); return; }  // 在途: 下一帧再发
  const dx = Math.round(resizePending.x), dy = Math.round(resizePending.y);
  resizePending.x -= dx; resizePending.y -= dy;  // 保留小数余量
  if (!dx && !dy) return;
  const edge = resizeEdge;
  resizing = true;
  pywebviewApi().then((a) => {
    if (a && a.resize_by) {
      Promise.resolve(a.resize_by(edge, dx, dy)).catch(() => {}).finally(() => { resizing = false; });
    } else {
      resizing = false;
    }
  }).catch(() => { resizing = false; });
}
function cancelResize() {
  if (!resizeEdge) return;
  if (resizeRaf) { cancelAnimationFrame(resizeRaf); resizeRaf = null; }
  flushResize();  // 先把待发增量发出去 (清空 resizeEdge 后就发不了了)
  resizeEdge = "";
  setResizeCursor("");
}
function bindWindowResize() {
  const layer = buildResizeGrips();
  layer.addEventListener("pointerdown", (e) => {
    const edge = (e.target && e.target.dataset && e.target.dataset.edge) || "";
    if (!edge || e.button !== 0) return;
    layer.setPointerCapture(e.pointerId);  // 捕获后指针滑出窗口事件不断流: 拖快不冻结、回窗不突跳
    resizeEdge = edge;
    resizeDpr = window.devicePixelRatio || 1;
    resizeLast = { lx: e.screenX, ly: e.screenY };
    resizePending = { x: 0, y: 0 };
    setResizeCursor(edge);
    e.preventDefault();
  });
  window.addEventListener("pointermove", (e) => {
    if (!resizeEdge) return;
    if (!(e.buttons & 1)) { cancelResize(); return; }  // 按键已释放兜底
    resizeDpr = window.devicePixelRatio || 1;  // 实时读: 跨屏拖动时缩放率可能中途变
    resizePending.x += (e.screenX - resizeLast.lx) * resizeDpr;
    resizePending.y += (e.screenY - resizeLast.ly) * resizeDpr;
    resizeLast.lx = e.screenX;
    resizeLast.ly = e.screenY;
    if (!resizeRaf) resizeRaf = requestAnimationFrame(flushResize);
  });
  window.addEventListener("pointerup", cancelResize);
  window.addEventListener("pointercancel", cancelResize);
  window.addEventListener("blur", cancelResize);
}

/* ---------------- 显示偏好持久化 ----------------
   localStorage 按 origin 隔离, 而本机服务每次启动都用随机端口 (server.start_server
   的 port=0), 重开即整块失效 —— 「选了人民币重开变回美元」正是这个原因。
   所以服务端 /api/settings 才是权威, localStorage 只作同源缓存与旧值迁移来源。*/
function persistPref(key, value) {
  const lsKey = { currency: "cmdgauge-currency", theme: "cmdgauge-dark", lang: "cmdgauge-lang", number_unit: "cmdgauge-unit" }[key];
  if (lsKey) {
    try {
      localStorage.setItem(lsKey, key === "theme" ? (value === "dark" ? "1" : "0") : value);
    } catch (e) { /* ignore */ }
  }
  // 服务端已是该值就不写: 启动时会回读一次, 避免无谓的 PUT
  if (!state.settings || state.settings[key] === value) return;
  state.settings = { ...state.settings, [key]: value };
  api("/api/settings", { method: "PUT", body: JSON.stringify({ [key]: value }) }).catch(() => {});
}

/* 货币 / 单位 / 语言切换后需要重绘的公共部分 */
function rerenderAfterPrefChange() {
  if (!state.data) return;
  rerenderCharts();
  renderUsageBlocks(state.data.quota);
  renderOverview(state.data.totals, state.data.cache);
  renderStatsTotal(state.data.totals);
  renderDetail6(state.data.totals, state.data.cache);
  loadRecords().catch(() => {});
  loadDays().catch(() => {});
  if (state.page === "overview") loadOverview(true).catch(() => {});
}

function applyDarkMode(on) {
  state.darkMode = on;
  document.documentElement.dataset.theme = on ? "dark" : "light";
  $("tb-theme").innerHTML = `◐ <span data-i18n="${on ? "themeLight" : "themeDark"}">${on ? t("themeLight") : t("themeDark")}</span>`;
  persistPref("theme", on ? "dark" : "light");
  syncThemePills();
  refreshIcons();
  rerenderCharts();
}
function syncThemePills() {
  document.querySelectorAll("#set-theme-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.v === (state.darkMode ? "dark" : "light")));
}
function applyCurrency(cur) {
  state.currency = cur === "CNY" ? "CNY" : "USD";
  document.querySelectorAll("#set-currency-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.v === state.currency));
  persistPref("currency", state.currency);
  rerenderAfterPrefChange();
}
function applyNumberUnit(unit) {
  state.numberUnit = unit === "zh" ? "zh" : "en";
  document.querySelectorAll("#set-unit-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.v === state.numberUnit));
  persistPref("number_unit", state.numberUnit);
  rerenderAfterPrefChange();
}

/* ---------------- 页面路由 ---------------- */
function switchPage(page) {
  state.page = page;
  document.querySelectorAll(".page").forEach((p) => (p.hidden = true));
  $("page-" + page).hidden = false;
  document.querySelectorAll(".side-item").forEach((b) => b.classList.toggle("active", b.dataset.page === page));
  if (page === "home" || page === "stats") loadDashboard();
  if (page === "overview") loadOverview().catch(() => {});
  if (page === "records") { syncRecordsLayout(); loadDays().catch(() => {}); loadRecords().catch(() => {}); }
  if (page === "settings") renderSettings();
}

/* ---------------- 骨架屏 ---------------- */
function renderSkeletons() {
  const sBlock = `<div class="ub skeleton"><div class="sk-line w40"></div><div class="sk-line w20 lg"></div><div class="sk-bar"></div><div class="sk-line w60"></div></div>`;
  $("usage-blocks").innerHTML = sBlock.repeat(3);
  const sKpi = `<div class="card kpi skeleton"><div class="sk-line w30"></div><div class="sk-line w40 lg"></div><div class="sk-line w50"></div></div>`;
  $("overview-grid").innerHTML = sKpi.repeat(6);
  const trendBox = document.querySelector(".today-trend .chart-box");
  if (trendBox) trendBox.classList.add("sk-box");
  if (!$("stats-total-cards").innerHTML) $("stats-total-cards").innerHTML = sKpi.repeat(4);
  if (!$("stats-detail6").innerHTML) $("stats-detail6").innerHTML = `<div class="tc skeleton"><div class="sk-line w40"></div><div class="sk-line w50 lg"></div><div class="sk-line w30"></div></div>`.repeat(6);
}

/* ---------------- 数据加载 ---------------- */
let loadSeq = 0;
async function loadDashboard(quiet = false) {
  const seq = ++loadSeq;
  if (!state.data) renderSkeletons();
  showLoading(true);
  try {
    const range = state.page === "stats" ? state.statsRange : state.range;
    const data = await api(`/api/dashboard?range=${range}`);
    if (seq !== loadSeq) return;
    renderAll(data);
    showLoading(false);
  } catch (e) {
    if (seq === loadSeq) showLoading(false);
    if (!quiet) console.error("dashboard load failed", e);
  }
}
function showLoading(show) { $("top-loading").hidden = !show; }

/* ---------------- 首页: 额度块 ---------------- */
function renderUsageBlocks(quota) {
  const row = $("usage-blocks");
  if (!quota || !quota.success) {
    if (quota && !quota.success) {
      clearTimeout(state.quotaRetryTimer);
      state.quotaRetryCount = 0;
      row.innerHTML = `<div class="ub ub-error">${t("quotaFail")}：${escapeHtml(quota.error || "?")}，${t("retryTip")}</div>`;
      return;
    }
    // quota 为 null (未登录/接口不可用): 有限次重试, 避免每 5 秒永久轮询
    if (state.quotaRetryTimer) clearTimeout(state.quotaRetryTimer);
    if ((state.quotaRetryCount || 0) >= 5) {
      state.quotaRetryCount = 0;
      return;  // 停止重试, 保留骨架; 下次 loadDashboard 会重新开始
    }
    state.quotaRetryCount = (state.quotaRetryCount || 0) + 1;
    state.quotaRetryTimer = setTimeout(() => loadDashboard(true), 5000);
    row.innerHTML = `<div class="ub skeleton"><div class="sk-line w40"></div><div class="sk-line w20 lg"></div><div class="sk-bar"></div><div class="sk-line w60"></div></div>`.repeat(3);
    return;
  }
  state.quotaRetryCount = 0;
  if (state.quotaRetryTimer) { clearTimeout(state.quotaRetryTimer); state.quotaRetryTimer = null; }
  // API Key 模式上游不返回 monthlyCreditsGranted, 后端回落到套餐映射 —— UI 需标明
  const monthlyEstimated = quota.monthly_granted_from_plan === true;
  const blocks = [];
  for (const w of quota.windows || []) {
    const pct = Math.max(0, Math.min(100, Number(w.used_percent) || 0));
    const reset = w.reset_in_sec > 0
      ? `${t("resetsIn")} ${fmtDur(w.reset_in_sec)}`
      : (w.exceeded ? t("used") : "—");
    const note = w.label === "Monthly" && monthlyEstimated ? ` · ${t("planEstimated")}` : "";
    blocks.push(`
      <div class="ub ${QUOTA_CLS[w.label] || "c-month"}">
        <div class="ub-head"><span class="ub-l">${(QUOTA_LABEL[w.label] || (() => escapeHtml(w.label)))()}</span><span class="ub-rem">${t("remaining")} ${fmtMoney(w.remaining)}</span></div>
        <div class="ub-bar"><div class="ub-bar-fill" style="width:${pct}%"></div></div>
        <div class="ub-meta"><span>${t("used")} ${fmtMoney(w.used)} / ${fmtMoney(w.total)} · ${fmtPercent(pct)}${note}</span><span>${reset}</span></div>
      </div>`);
  }
  if (!blocks.length) {
    blocks.push(`<div class="ub ub-error">${t("quotaNotReady")}</div>`);
  }
  row.innerHTML = blocks.join("");
}

/* ---------------- 首页: 用量概览 6 格 ---------------- */
function renderOverview(totals, cache) {
  totals = totals || {};
  cache = cache || {};
  const reqs = Number(totals.request_count) || 0;
  // 缓存命中率来自上游 5 分钟聚合桶; 桶尚未覆盖到该区间时显示「—」而非误导性的 0%
  const hasCache = Number(cache.bucket_count) > 0;
  const cacheCard = hasCache
    ? {
        cls: "c-cyan",
        l: t("cacheHitRate"),
        v: fmtPercent(cache.hit_rate),
        s: `${t("cacheRead")} ${fmtTokens(cache.cache_read_tokens)} · ${t("missTokens")} ${fmtTokens(cache.miss_tokens)}`,
      }
    : { cls: "c-cyan", l: t("cacheHitRate"), v: "—", s: t("cacheNoData") };
  const cards = [
    { cls: "c-amber", l: t("totalCost"), v: fmtMoney(totals.total_cost_usd), s: `${t("avgPer")} ${fmtMoney(totals.avg_cost_usd)}${t("perReq")}` },
    { cls: "c-slate", l: t("totalRequests"), v: fmtInt(reqs), s: `${t("currentRange")} · ${fmtInt(totals.model_count)} ${lang === "zh" ? "个模型" : "models"}` },
    { cls: "c-blue", l: t("totalTokens"), v: fmtTokens(totals.total_tokens), s: `${t("input")} ${fmtTokens(totals.total_input_tokens)} · ${t("output")} ${fmtTokens(totals.total_output_tokens)}` },
    cacheCard,
    { cls: "c-green", l: t("successRate"), v: fmtPercent(totals.success_rate), s: `${t("successCount")} ${fmtInt(totals.success_count)} · ${t("failedCount")} ${fmtInt(totals.failed_count)}` },
    { cls: "c-violet", l: t("avgDuration"), v: fmtMs(totals.avg_duration_ms), s: `${fmtInt(reqs)} ${t("requestsUnit")}` },
  ];
  $("overview-grid").innerHTML = cards.map((c) => `
    <div class="card kpi ${c.cls}"><div class="kpi-l">${c.l}</div><div class="kpi-v">${c.v}</div><div class="kpi-s">${c.s}</div></div>`).join("");
}

/* ---------------- 首页: 今日趋势 24h ---------------- */
let cToday = null;
function chartToday(trend) {
  const canvas = $("today-chart");
  if (cToday) cToday.destroy();
  const box = canvas ? canvas.parentElement : null;
  if (box) box.classList.remove("sk-box");
  if (!trend || !trend.length) { cToday = null; return; }
  cToday = new Chart(canvas, {
    type: "bar",
    data: {
      labels: trend.map((d) => d.hour),
      datasets: [
        { label: t("input"), data: trend.map((d) => d.input), backgroundColor: COLOR.input, borderRadius: 2, barPercentage: 0.8 },
        { label: t("output"), data: trend.map((d) => d.output), backgroundColor: COLOR.output, borderRadius: 2, barPercentage: 0.8 },
      ],
    },
    options: {
      responsive: false, maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { labels: { usePointStyle: true, boxWidth: 8, font: { size: 11 }, color: cssVar("--text2") } },
        tooltip: {
          callbacks: {
            // 除 token 数外再标出对应的金额 (输入成本 / 输出成本, 按当前货币显示)
            label: (item) => {
              const d = trend[item.dataIndex] || {};
              const cost = item.datasetIndex === 0 ? d.input_cost : d.output_cost;
              return ` ${item.dataset.label}: ${fmtInt(item.parsed.y)} · ${fmtMoney(cost)}`;
            },
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: cssVar("--text3"), font: { size: 10 }, maxTicksLimit: 8 } },
        y: { grid: { color: cssVar("--grid") }, ticks: { color: cssVar("--text3"), font: { size: 10 }, callback: (v) => fmtTokens(v) } },
      },
    },
  });
  fitChartCanvas(canvas, cToday);
}

/* ---------------- 统计页: 4 总卡 + 6 明细 ---------------- */
function renderStatsTotal(totals) {
  totals = totals || {};
  const cards = [
    { cls: "c-amber", l: t("totalCost"), v: fmtMoney(totals.total_cost_usd), s: `${t("avgPer")} ${fmtMoney(totals.avg_cost_usd)}${t("perReq")}` },
    { cls: "c-slate", l: t("totalRequests"), v: fmtInt(totals.request_count), s: `${t("currentRange")} · ${fmtPercent(totals.success_rate)} ${t("successRate")}` },
    { cls: "c-blue", l: t("totalTokens"), v: fmtTokens(totals.total_tokens), s: `${t("input")} ${fmtTokens(totals.total_input_tokens)} · ${t("output")} ${fmtTokens(totals.total_output_tokens)}` },
    { cls: "c-violet", l: t("avgDuration"), v: fmtMs(totals.avg_duration_ms), s: `${fmtInt(totals.request_count)} ${t("requestsUnit")}` },
  ];
  $("stats-total-cards").innerHTML = cards.map((c) => `
    <div class="card kpi ${c.cls}"><div class="kpi-l">${c.l}</div><div class="kpi-v">${c.v}</div><div class="kpi-s">${c.s}</div></div>`).join("");
}
function renderDetail6(totals, cache) {
  totals = totals || {};
  cache = cache || {};
  const tokens = Number(totals.total_tokens) || 0;
  const inTok = Number(totals.total_input_tokens) || 0;
  const outTok = Number(totals.total_output_tokens) || 0;
  const buckets = Number(cache.bucket_count) || 0;
  const noCache = t("cacheNoData");
  const cards = [
    { l: t("input"), v: fmtTokens(inTok), s: tokens ? fmtPercent(inTok / tokens * 100) : "0%" },
    { l: t("output"), v: fmtTokens(outTok), s: tokens ? fmtPercent(outTok / tokens * 100) : "0%" },
    { l: t("totalTokens"), v: fmtTokens(tokens), s: `${fmtInt(totals.request_count)} ${t("requestsUnit")}` },
    {
      l: t("cacheRead"),
      v: buckets ? fmtTokens(cache.cache_read_tokens) : "—",
      s: buckets ? `${t("cacheHitRate")} ${fmtPercent(cache.hit_rate)}` : noCache,
    },
    {
      l: t("cacheWrite"),
      v: buckets ? fmtTokens(cache.cache_creation_tokens) : "—",
      s: buckets ? `${t("missTokens")} ${fmtTokens(cache.miss_tokens)}` : noCache,
    },
    {
      l: t("cacheSavings"),
      v: buckets ? fmtMoney(cache.cache_savings) : "—",
      s: buckets ? t("fromBuckets") : noCache,
    },
    { l: t("inputCost"), v: fmtMoney(totals.total_input_cost), s: `${t("cacheCost")} ${fmtMoney(totals.total_cache_cost)}` },
    { l: t("outputCost"), v: fmtMoney(totals.total_output_cost), s: `${t("cacheCostRatio")} ${fmtPercent(totals.cache_cost_ratio)}` },
  ];
  $("stats-detail6").innerHTML = cards.map((c) => `
    <div class="tc"><div class="tc-l">${c.l}</div><div class="tc-v">${c.v}</div><div class="tc-s">${c.s}</div></div>`).join("");
}

/* ---------------- 统计页: 模型用量 ---------------- */
let cModel = null;
function chartModel(models) {
  const canvas = $("mr-chart");
  if (cModel) cModel.destroy();
  if (!models || !models.length) { cModel = null; $("mr-list").innerHTML = ""; return; }
  const dim = state.modelDim;
  const getVal = (m) => (dim === "input" ? m.total_input_tokens : dim === "output" ? m.total_output_tokens : m.total_cost_usd);
  const fmt = dim === "cost" ? (v) => fmtMoney(v) : fmtTokens;
  const sorted = [...models].sort((a, b) => getVal(b) - getVal(a));
  const top = sorted.slice(0, 6);
  const total = sorted.reduce((s, m) => s + getVal(m), 0);
  const palette = [COLOR.input, COLOR.output, COLOR.cost, COLOR.cache, COLOR.requests, "#ec4899"];
  cModel = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: top.map((m) => m.model),
      datasets: [{ data: top.map(getVal), backgroundColor: palette, borderWidth: 2, borderColor: cssVar("--card") }],
    },
    options: {
      responsive: false, maintainAspectRatio: false, cutout: "60%",
      plugins: {
        legend: { position: "right", labels: { usePointStyle: true, boxWidth: 8, font: { size: 11 }, color: cssVar("--text2") } },
        tooltip: { callbacks: { label: (it) => ` ${it.label}: ${fmt(it.parsed)}${total ? ` (${((it.parsed / total) * 100).toFixed(1)}%)` : ""}` } },
      },
    },
  });
  /* 排行列表必须先写进 DOM 再量图表尺寸: fitChartCanvas 按盒子当前高度 resize,
     空列表量的高度偏大, 列表渲染后盒子被压回, 画布就盖到列表上 */
  $("mr-list").innerHTML = sorted.slice(0, 3).map((m, i) => `
    <div class="mr-item"><span class="mr-rank">#${i + 1}</span>
    <span class="mr-name">${modelIcon(m.model)}<span class="txt">${escapeHtml(m.model)}</span></span>
    <span class="mr-sub">${fmtInt(m.request_count)} ${t("requestsUnit")}${m.hit_rate != null ? ` · ${t("cacheHitRate")} ${fmtPercent(m.hit_rate)}` : ""}</span>
    <span class="mr-cost">${fmtMoney(m.total_cost_usd)}</span></div>`).join("");
  fitChartCanvas(canvas, cModel);
}

/* ---------------- 统计页: 用量趋势 ---------------- */
let cTrend = null;
/* 提示条文案跟随实际生效的范围 (取后端回显的 data.range: 非法参数会被回落成 30d) */
function trendHintText(range) {
  if (range === "today") return t("hours24");
  if (range === "7d") return t("trend7d");
  if (range === "all") return t("all");
  return t("trendHint");
}
function chartTrend(trend) {
  const canvas = $("trend-chart");
  if (cTrend) cTrend.destroy();
  const hint = $("trend-hint");
  if (hint) hint.textContent = trendHintText(state.data?.range);
  if (!trend || !trend.length) { cTrend = null; return; }
  // 「今天」时后端按小时返回 "HH:00" (trend_granularity=hour), 其余按天才截成 "MM-DD"
  const hourly = state.data?.trend_granularity === "hour";
  cTrend = new Chart(canvas, {
    data: {
      labels: trend.map((d) => (hourly ? d.date : d.date.slice(5))),
      datasets: [
        { type: "line", label: t("totalCost"), data: trend.map((d) => d.total_cost_usd), borderColor: COLOR.input, borderWidth: 2, pointRadius: 1.5, tension: 0.3, yAxisID: "y" },
        { type: "line", label: t("totalRequests"), data: trend.map((d) => d.request_count), borderColor: COLOR.output, borderWidth: 2, pointRadius: 1.5, tension: 0.3, yAxisID: "y1", borderDash: [4, 3] },
        { type: "line", label: t("totalTokens"), data: trend.map((d) => d.total_tokens), borderColor: COLOR.requests, borderWidth: 2, pointRadius: 1.5, tension: 0.3, yAxisID: "y2" },
      ],
    },
    options: {
      responsive: false, maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { labels: { usePointStyle: true, boxWidth: 8, font: { size: 11 }, color: cssVar("--text2") } },
        tooltip: {
          callbacks: {
            label: (item) => {
              if (item.dataset.label === t("totalTokens")) return ` ${item.dataset.label}: ${fmtTokens(item.parsed.y)}`;
              if (item.dataset.label === t("totalRequests")) return ` ${item.dataset.label}: ${fmtInt(item.parsed.y)}`;
              return ` ${item.dataset.label}: ${fmtMoney(item.parsed.y)}`;
            },
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: cssVar("--text3"), font: { size: 10 }, maxTicksLimit: 8 } },
        y: { position: "left", grid: { color: cssVar("--grid") }, ticks: { color: cssVar("--text3"), font: { size: 10 }, callback: (v) => fmtMoney(v) } },
        y1: { position: "right", grid: { display: false }, ticks: { color: cssVar("--text3"), font: { size: 10 } } },
        y2: { position: "right", display: false },
      },
    },
  });
  fitChartCanvas(canvas, cTrend);
}

/* ---------------- 每日用量 ---------------- */
let daySeq = 0;
async function loadDays() {
  const seq = ++daySeq;
  const body = $("day-body");
  const PAGE = state.days.pageSize;
  try {
    const q = new URLSearchParams({ page: state.days.page, page_size: PAGE });
    const data = await api(`/api/usage/days?${q}`);
    if (seq !== daySeq) return;
    state.days.total = data.total;
    $("day-count").textContent = `${t("totalN")} ${fmtInt(data.total)} ${t("dUnit")}`;
    if (!data.records.length) {
      body.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text3);padding:20px">${t("noData")}</td></tr>`;
    } else {
      let html = data.records.map((d) => `
        <tr><td>${escapeHtml(fmtDate(d.day))}</td>
        <td class="num">${fmtInt(d.request_count)}</td>
        <td class="num">${fmtPercent(d.success_rate)}</td>
        <td class="num">${fmtTokens(d.total_input_tokens)}</td>
        <td class="num">${fmtTokens(d.total_output_tokens)}</td>
        <td class="num">${fmtTokens(d.total_tokens)}</td>
        <td class="num">${fmtMs(d.avg_duration_ms)}</td>
        <td class="num">${fmtMoney(d.total_cost_usd)}</td></tr>`).join("");
      if (data.records.length < PAGE) {
        html += ('<tr>' + '<td>&nbsp;</td>'.repeat(8) + '</tr>').repeat(Math.max(0, PAGE - data.records.length));
      }
      body.innerHTML = html;
    }
    const totalPages = Math.max(1, Math.ceil(data.total / PAGE));
    if (state.days.page > totalPages) {
      // 同步/裁剪后总页数变少: 当前页越界时回退到末页并重载一次, 避免停在空页
      state.days.page = totalPages;
      loadDays();
      return;
    }
    $("day-pager").textContent = `${t("pageOf")} ${state.days.page} / ${totalPages} ${t("pages")}`;
    $("day-prev").disabled = state.days.page <= 1;
    $("day-next").disabled = state.days.page >= totalPages;
  } catch (e) {
    if (seq === daySeq) body.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--red);padding:20px">${t("loadFailed")}: ${escapeHtml(e.message)}</td></tr>`;
  }
}

/* ---------------- 使用记录 ---------------- */
let recSeq = 0;
async function loadRecords() {
  const seq = ++recSeq;
  const body = $("records-body");
  const PAGE = state.records.pageSize;
  try {
    const q = new URLSearchParams({ page: state.records.page, page_size: PAGE });
    if (state.records.model) q.set("model", state.records.model);
    if (state.records.status) q.set("status", state.records.status);
    const data = await api(`/api/usage/records?${q}`);
    if (seq !== recSeq) return;
    state.records.total = data.total;
    const sel = $("rec-model-filter");
    sel.innerHTML = '<option value="">' + t("allModels") + '</option>' + data.models.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join("");
    sel.value = state.records.model || "";
    if (sel.value !== (state.records.model || "")) {
      // 当前筛选的模型已不在列表中 (被清理/改名): 同步回 state, 避免界面与查询条件脱节
      state.records.model = "";
      state.records.page = 1;
    }
    const ssel = $("rec-status-filter");
    if (ssel) ssel.value = state.records.status || "";
    $("rec-count").textContent = `${t("totalN")} ${fmtInt(data.total)} ${t("items")}`;
    if (!data.records.length) {
      body.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text3);padding:24px">${t("noData")}</td></tr>`;
    } else {
      let html = data.records.map((r) => {
        const ok = !r.status || r.status === "completed";
        return `
        <tr><td>${fmtDateTime(r.created_at)}</td>
        <td><span class="model-cell">${modelIcon(r.model)}${escapeHtml(r.model)}</span></td>
        <td class="num">${fmtTokens(r.input_tokens)}</td>
        <td class="num">${fmtTokens(r.output_tokens)}</td>
        <td class="num">${fmtTokens(r.total_tokens)}</td>
        <td class="num">${fmtMs(r.duration_ms)}</td>
        <td><span class="badge ${ok ? "ok" : "no"}">${escapeHtml(r.status || "—")}</span></td>
        <td class="num">${fmtMoney(r.cost_usd)}</td></tr>`;
      }).join("");
      if (data.records.length < PAGE) {
        html += ('<tr>' + '<td>&nbsp;</td>'.repeat(8) + '</tr>').repeat(Math.max(0, PAGE - data.records.length));
      }
      body.innerHTML = html;
    }
    const totalPages = Math.max(1, Math.ceil(data.total / PAGE));
    if (state.records.page > totalPages) {
      // 同步/裁剪后总页数变少: 当前页越界时回退到末页并重载一次, 避免停在空页
      state.records.page = totalPages;
      loadRecords();
      return;
    }
    $("rec-pager").textContent = `${t("pageOf")} ${state.records.page} / ${totalPages} ${t("pages")}`;
    $("pg-prev").disabled = state.records.page <= 1;
    $("pg-next").disabled = state.records.page >= totalPages;
  } catch (e) {
    if (seq === recSeq) body.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--red);padding:24px">${t("loadFailed")}: ${escapeHtml(e.message)}</td></tr>`;
  }
}

/* ---------------- 模型图标 ----------------
   Command Code 的模型 id 形如 "deepseek/deepseek-v4.1-flash"、"moonshotai/Kimi-K3"、
   "gpt-5.6-luna", 先按关键字匹配到图标, 未命中回落到 default.svg */
const MODEL_ICONS = [
  [/deepseek/i, "deepseek"],
  [/glm|zhipu/i, "glm"],
  [/kimi|moonshot/i, "kimi"],
  [/minimax|abab/i, "minimax"],
  [/qwen|tongyi/i, "qwen"],
  [/mimo/i, "mimo"],
  [/grok|x-?ai/i, "grok"],
  [/llama|meta/i, "meta"],
  [/hunyuan|\bhy\d?/i, "hy"],
  [/gpt|openai|o[1-9][\s-]|codex/i, "gpt"],
];
function modelIcon(m) {
  const s = String(m || "");
  const dark = document.documentElement.dataset.theme === "dark";
  let name = "default";
  for (const [re, icon] of MODEL_ICONS) {
    if (re.test(s)) { name = icon; break; }
  }
  const themed = dark && ["gpt", "grok", "mimo"].includes(name) ? `${name}-color` : name;
  return `<img src="icons/${themed}.svg" alt="${escapeHtml(m)}" title="${escapeHtml(m)}" data-model="${escapeHtml(m)}" style="width:16px;height:16px">`;
}
function refreshIcons() {
  if (!document.getElementById("page-stats").hidden) chartModel(state.data?.models);
  // 记录页的模型图标带主题变体 (暗色 -color.svg), 切主题时就地重建
  if (!document.getElementById("page-records").hidden) {
    document.querySelectorAll("#records-body img[data-model]").forEach((img) => {
      img.outerHTML = modelIcon(img.dataset.model);
    });
  }
}

/* ---------------- 组装 ---------------- */
function renderAll(data) {
  state.data = data;
  if (data.exchange_rate?.usd_cny) state.exchangeRate = data.exchange_rate.usd_cny;
  // 口径提示: API Key 模式只有账单周期汇总 (无明细/逐小时/按模型)
  const billingOnly = data.totals_source === "billing-period";
  const ovHint = $("ov-hint");
  if (ovHint) ovHint.textContent = billingOnly ? t("billingPeriodHint") : t("followRange");
  const todayHint = $("today-hint");
  if (todayHint) todayHint.textContent = billingOnly ? t("noHourlyData") : t("hours24");
  renderUsageBlocks(data.quota);
  renderOverview(data.totals, data.cache);
  const homeVisible = !document.getElementById("page-home").hidden;
  const statsVisible = !document.getElementById("page-stats").hidden;
  // 只重建当前可见页面的图表 (hidden 页面 canvas 尺寸为 0, 创建会失败)
  if (homeVisible) chartToday(data.today_trend);
  if (statsVisible) {
    renderStatsTotal(data.totals);
    renderDetail6(data.totals, data.cache);
    chartModel(data.models);
    chartTrend(data.trend);
    // 「30 天」提示条改由 chartTrend 按 data.range 刷新, 这里不再写死,
    // 否则会把跟随时期的动态文案覆盖回固定的 30 天。
  }
  $("tb-sync").textContent = data.logged_in
    ? `${t("lastSync")} ${fmtRelative(data.sync?.last_sync_at)} · ${fmtInt(data.sync?.total_records || 0)} ${t("records")}`
    : t("notLoggedIn");
  const accLabel = data.account_name || data.account?.login || "";
  $("tb-login").innerHTML = data.logged_in ? `<b>${t("loggedIn")}</b>${accLabel ? " · " + escapeHtml(accLabel) : ""}` : t("notLoggedIn");
  $("tb-login").style.color = data.logged_in ? "" : "var(--red)";
  $("tb-login").title = t("userSwitchTip");
  const uc = $("tb-user-count");
  if (uc) {
    uc.hidden = !(Number(data.accounts_logged_in) > 0);
    uc.textContent = String(data.accounts_logged_in ?? 0);
    uc.title = t("userCountTip");
  }
  const st = data.server_time || "";
  if (st) $("tb-updated").textContent = `${t("updatedAt")} ${st.slice(0, 16).replace("T", " ")}`;
  renderSyncBanner(data.progress);
  renderSettingsSyncProgress(data.progress);
}

/* ---------------- 同步 ---------------- */
async function startSync(mode) {
  $("tb-refresh").disabled = true;
  $("btn-full-sync").disabled = true;
  try { await api("/api/sync?mode=" + mode, { method: "POST" }); } catch (e) { console.error(e); }
  pollUntilIdle();
}
function pollUntilIdle() {
  if (state.syncTimer) clearInterval(state.syncTimer);
  let failures = 0;
  state.syncTimer = setInterval(async () => {
    try {
      const st = await api("/api/state");
      failures = 0;
      renderSyncBanner(st.progress);
      renderSettingsSyncProgress(st.progress);
      if (!st.progress.running) {
        clearInterval(state.syncTimer); state.syncTimer = null;
        $("tb-refresh").disabled = false;
        $("btn-full-sync").disabled = false;
        await loadDashboard();
        if (state.page === "settings") renderSettings();
        if (state.page === "overview") loadOverview(true).catch(() => {});
      }
    } catch (e) {
      // /api/state 持续不可达: 退出轮询并恢复按钮, 避免永久禁用
      if (++failures >= 4) {
        clearInterval(state.syncTimer); state.syncTimer = null;
        $("tb-refresh").disabled = false;
        $("btn-full-sync").disabled = false;
        toast(t("loadFailed"), "err");
      }
    }
  }, 2500);
}
function renderSyncBanner(progress) {
  $("sync-indicator").hidden = !(progress && progress.running);
}
function renderSettingsSyncProgress(progress) {
  if (!progress || !progress.running) {
    $("set-sync-progress-desc").textContent = t("fullSyncDesc");
    $("set-sync-progress-val").textContent = "";
    return;
  }
  $("set-sync-progress-desc").textContent = `${t("syncing")}${progress.account ? " · " + progress.account : ""}`;
  $("set-sync-progress-val").textContent = `${t("totalN")} ${fmtInt(progress.inserted)}`;
  $("btn-full-sync").disabled = true;
  $("tb-refresh").disabled = true;
  if (!state.syncTimer) pollUntilIdle();
}

/* ---------------- 账户总览面板 (多账户聚合) ---------------- */
let ovSeq = 0;
let cOvTrendChart = null;
const OV_COLORS = ["#7c5cf6", "#4f8ef7", "#22c55e", "#d97706", "#06b6d4", "#ec4899"];

function applyOverviewPanel(show) {
  const btn = document.getElementById("side-overview");
  if (btn) btn.hidden = !show;
  if (!show && state.page === "overview") switchPage("home");
}

async function loadOverview(quiet = false) {
  const seq = ++ovSeq;
  if (!quiet) {
    const sKpi = `<div class="card kpi skeleton"><div class="sk-line w30"></div><div class="sk-line w40 lg"></div><div class="sk-line w50"></div></div>`;
    $("ov-summary-cards").innerHTML = sKpi.repeat(4);
    $("ov-accounts").innerHTML = `<div class="card ov-acc skeleton" style="height:140px"></div>`.repeat(2);
  }
  try {
    const data = await api("/api/accounts/overview");
    if (seq !== ovSeq) return;
    if (data.exchange_rate?.usd_cny) state.exchangeRate = data.exchange_rate.usd_cny;
    renderAccountOverview(data);
    const missing = (data.accounts || []).some((a) => a.logged_in && !a.quota);
    clearTimeout(state.ovRetryTimer);
    if (missing) state.ovRetryTimer = setTimeout(() => { if (state.page === "overview") loadOverview(true); }, 5000);
  } catch (e) {
    if (!quiet) toast(e.message || t("loadFailed"), "err");
  }
}

function renderAccountOverview(data) {
  const accounts = (data.accounts || []).map((a, i) => ({ ...a, color: OV_COLORS[i % OV_COLORS.length] }));
  const sum = accounts.reduce((acc, a) => {
    const tt = a.today || {};
    acc.req += tt.request_count || 0;
    acc.in += tt.total_input_tokens || 0;
    acc.out += tt.total_output_tokens || 0;
    acc.tok += tt.total_tokens || 0;
    acc.cost += tt.total_cost_usd || 0;
    return acc;
  }, { req: 0, in: 0, out: 0, tok: 0, cost: 0 });
  const cards = [
    { cls: "c-violet", l: t("todayTotalReq"), v: fmtInt(sum.req) },
    { cls: "c-blue", l: t("todayTotalTokens"), v: fmtTokens(sum.tok) },
    { cls: "c-cyan", l: t("todayTotalInput"), v: fmtTokens(sum.in) },
    { cls: "c-amber", l: t("todayTotalCost"), v: fmtMoney(sum.cost) },
  ];
  $("ov-summary-cards").innerHTML = cards.map((c) => `
    <div class="card kpi ${c.cls}"><div class="kpi-l">${c.l}</div><div class="kpi-v">${c.v}</div></div>`).join("");

  chartOvTrend(accounts);

  $("ov-accounts").innerHTML = accounts.length
    ? accounts.map((a) => renderAccountCard(a)).join("")
    : `<div class="card ov-acc"><div class="ov-quota-empty">${t("noUsers")}</div></div>`;
}

/* 会话有效期徽章: 数据来自后端保活探测 (better-auth /auth/get-session 的 expiresAt)。
   cookie 是 7 天滑动会话, 靠后台定期探测续期; 临近到期标黄, 已过期标红 —— 那
   就意味着需要重新登录了。 */
function sessionBadgeHtml(a) {
  if (!a || a.auth_type === "apikey") return ""; // API Key 无会话概念
  const exp = a.session_expires_at;
  if (!exp) return `<span class="sess">${t("sessionUnknown")}</span>`;
  const ms = Date.parse(exp) - Date.now();
  if (!Number.isFinite(ms)) return "";
  const days = ms / 86400000;
  const title = t("sessionValidUntil").replace("{date}", exp.slice(0, 10));
  if (days <= 0) return `<span class="sess danger" title="${escapeHtml(title)}">${t("sessionExpired")}</span>`;
  const cls = days <= 2 ? "danger" : days <= 4 ? "warn" : "ok";
  // 天数取整: 剩余 29.99 天该显示「30 天」而不是被 floor 成 29
  const num = days >= 10 ? String(Math.round(days)) : days.toFixed(1);
  const txt = t("sessionRemaining").replace("{n}", num);
  return `<span class="sess ${cls}" title="${escapeHtml(title)}">${txt}</span>`;
}


function renderAccountCard(a) {
  let quotaHtml;
  const q = a.quota;
  if (q && q.success && (q.windows || []).length) {
    quotaHtml = `<div class="ov-quota-grid">${q.windows.map((w) => {
      const pct = Math.max(0, Math.min(100, Number(w.used_percent) || 0));
      return `<div class="ub ${QUOTA_CLS[w.label] || "c-month"} ov-ub">
        <div class="ub-head"><span class="ub-l">${(QUOTA_LABEL[w.label] || (() => escapeHtml(w.label)))()}</span><span class="ub-rem">${t("remaining")} ${fmtMoney(w.remaining)}</span></div>
        <div class="ub-bar"><div class="ub-bar-fill" style="width:${pct}%"></div></div>
        <div class="ub-meta"><span>${t("used")} ${fmtMoney(w.used)} / ${fmtMoney(w.total)}</span><span>${w.reset_in_sec > 0 ? t("resetsIn") + " " + fmtDur(w.reset_in_sec) : fmtPercent(pct)}</span></div>
      </div>`;
    }).join("")}</div>`;
  } else {
    quotaHtml = `<div class="ov-quota-empty">${q && q.error ? escapeHtml(t("quotaFail") + "：" + q.error) : t("quotaNotReady")}</div>`;
  }
  const tt = a.today || {};
  const spark = sparklineSvg((a.today_trend || []).map((d) => (Number(d.input) || 0) + (Number(d.output) || 0)), a.color);
  // 套餐名优先用后端映射 (quota.plan_name), 回退到前端兜底表/原始 planId
  const plan = q?.plan_name || (q?.plan_id ? (PLAN_NAMES[q.plan_id] || q.plan_id) : "");
  return `<div class="card ov-acc">
    <div class="ov-acc-head">
      <span class="ov-acc-name">${escapeHtml(a.name)}</span>
      <span class="ov-acc-badges">${a.active ? `<span class="plan-badge">${t("activeAccount")}</span>` : ""}${plan ? `<span class="plan-badge">${escapeHtml(plan)}</span>` : ""}${a.auth_type === "apikey" ? `<span class="plan-badge">${t("authApikey")}</span>` : ""}${sessionBadgeHtml(a)}</span>
      <span class="ov-acc-sync">${t("lastSync")} ${fmtRelative(a.last_sync_at)}</span>
    </div>
    ${quotaHtml}
    <div class="tc-grid ov-today">
      <div class="tc"><div class="tc-l">${t("totalRequests")}</div><div class="tc-v">${fmtInt(tt.request_count)}</div></div>
      <div class="tc"><div class="tc-l">${t("input")}</div><div class="tc-v">${fmtTokens(tt.total_input_tokens)}</div></div>
      <div class="tc"><div class="tc-l">${t("output")}</div><div class="tc-v">${fmtTokens(tt.total_output_tokens)}</div></div>
      <div class="tc"><div class="tc-l">${t("colTotalTokens")}</div><div class="tc-v">${fmtTokens(tt.total_tokens)}</div></div>
      <div class="tc"><div class="tc-l">${t("colCost")}</div><div class="tc-v">${fmtMoney(tt.total_cost_usd)}</div></div>
      <div class="tc"><div class="tc-l">${t("todayTrend")}</div><div class="tc-v ov-spark">${spark}</div></div>
    </div>
  </div>`;
}

/* 24h 迷你趋势: 纯 SVG 折线 (无 Chart 实例, 轻量随卡片渲染) */
function sparklineSvg(values, color) {
  const w = 120, h = 30, n = values.length;
  if (!n) return `<svg viewBox="0 0 ${w} ${h}" class="spark"></svg>`;
  const max = Math.max(...values, 1);
  const step = n > 1 ? w / (n - 1) : w;
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(h - 2 - (v / max) * (h - 4)).toFixed(1)}`);
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" preserveAspectRatio="none">
    <polyline points="${pts.join(" ")}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
    <polyline points="0,${h} ${pts.join(" ")} ${w},${h}" fill="${color}" opacity="0.12" stroke="none"/>
  </svg>`;
}

/* 7 日费用对比: 全部账号合计为 总费用/请求/Token 三条线 */
function chartOvTrend(accounts) {
  const canvas = $("ov-trend-chart");
  if (!canvas) return;
  if (cOvTrendChart) { cOvTrendChart.destroy(); cOvTrendChart = null; }
  const dated = accounts.filter((a) => (a.daily7 || []).length);
  if (!dated.length) return;
  const dateSet = new Set();
  dated.forEach((a) => a.daily7.forEach((d) => dateSet.add(d.date)));
  const labels = [...dateSet].sort();
  const costSum = {}, reqSum = {}, tokSum = {};
  dated.forEach((a) => a.daily7.forEach((d) => {
    costSum[d.date] = (costSum[d.date] || 0) + (d.total_cost_usd || 0);
    reqSum[d.date] = (reqSum[d.date] || 0) + (d.request_count || 0);
    tokSum[d.date] = (tokSum[d.date] || 0) + (d.total_tokens || 0);
  }));
  cOvTrendChart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: t("totalCost"), data: labels.map((dt) => costSum[dt] || 0), borderColor: COLOR.input, borderWidth: 2, pointRadius: 1.5, tension: 0.3, yAxisID: "y" },
        { label: t("totalRequests"), data: labels.map((dt) => reqSum[dt] || 0), borderColor: COLOR.output, borderWidth: 2, pointRadius: 1.5, tension: 0.3, borderDash: [4, 3], yAxisID: "y1" },
        { label: t("totalTokens"), data: labels.map((dt) => tokSum[dt] || 0), borderColor: COLOR.requests, borderWidth: 2, pointRadius: 1.5, tension: 0.3, borderDash: [4, 3], yAxisID: "y2" },
      ],
    },
    options: {
      responsive: false, maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { labels: { usePointStyle: true, boxWidth: 8, font: { size: 11 }, color: cssVar("--text2") } },
        tooltip: { callbacks: { label: (it) => it.dataset.label === t("totalRequests") ? ` ${it.dataset.label}: ${fmtInt(it.parsed.y)}` : it.dataset.label === t("totalTokens") ? ` ${it.dataset.label}: ${fmtTokens(it.parsed.y)}` : ` ${it.dataset.label}: ${fmtMoney(it.parsed.y)}` } },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: cssVar("--text3"), font: { size: 10 }, maxTicksLimit: 7 } },
        y: { position: "left", grid: { color: cssVar("--grid") }, ticks: { color: cssVar("--text3"), font: { size: 10 }, callback: (v) => fmtMoney(v) } },
        y1: { position: "right", grid: { display: false }, ticks: { color: cssVar("--text3"), font: { size: 10 } } },
        y2: { position: "right", display: false },
      },
    },
  });
  fitChartCanvas(canvas, cOvTrendChart);
}

/* ---------------- 设置页 ---------------- */
async function renderSettings() {
  try {
    const st = await api("/api/state");
    $("set-sync-info").textContent = st.sync && st.sync.last_sync_at
      ? `${t("lastSync")} ${fmtDateTime(st.sync.last_sync_at)} (${st.sync.last_sync_status || "-"}) · ${t("totalN")} ${fmtInt(st.sync.total_records || 0)} ${t("items")}`
      : t("never");
    $("set-datadir").textContent = st.datadir || "—";
    const urlEl = $("set-official-url");
    if (urlEl) urlEl.textContent = st.usage_page_url || "—";
    const link = $("about-usage-link");
    if (link && st.usage_page_url) link.href = st.usage_page_url;
    const settings = await api("/api/settings");
    state.settings = settings;
    syncSettingsPills();
    $("set-auto-sync").checked = settings.auto_sync !== false;
    $("set-overview-panel").checked = settings.show_accounts_panel === true;
    await fetchAccounts();
  } catch (e) { /* ignore */ }
}
function syncSettingsPills() {
  const s = state.settings;
  document.querySelectorAll("#set-interval-pills .pill").forEach((b) => b.classList.toggle("active", Number(b.dataset.v) === Number(s.sync_interval_sec)));
  document.querySelectorAll("#set-window-pills .pill").forEach((b) => b.classList.toggle("active", (s.window_days == null ? "all" : String(s.window_days)) === b.dataset.v));
}

/* ---------------- 多用户: 顶栏切换器 ---------------- */
let loginWatchTimer = null;
function startLoginWatch() {
  stopLoginWatch();
  let baseline = "";
  const startedAt = Date.now();
  const poll = async () => {
    if (Date.now() - startedAt > 5 * 60 * 1000) { stopLoginWatch(); return; }
    try {
      const r = await api("/api/accounts");
      // updated_at 也必须进签名: 重新登录一个"本来就有 token"的账号时 has_token 与
      // name 都不变, 只有凭证时间戳会变 —— 不带它就检测不到登录已完成。
      const sig = JSON.stringify((r.accounts || []).map((a) => [a.id, a.has_token, a.name, a.updated_at])) + "|" + r.active_id;
      if (!baseline) { baseline = sig; return; }
      if (sig !== baseline) {
        stopLoginWatch();
        await loadDashboard();
        if (state.page === "settings") renderSettings().catch(() => {});
        else if (state.page === "records") { loadDays().catch(() => {}); loadRecords().catch(() => {}); }
        if (state.page === "overview") loadOverview(true).catch(() => {});
      }
    } catch (e) { /* ignore */ }
  };
  poll();
  loginWatchTimer = setInterval(poll, 2000);
}
function stopLoginWatch() {
  if (loginWatchTimer) { clearInterval(loginWatchTimer); loginWatchTimer = null; }
}

async function toggleUserMenu(force) {
  const menu = $("user-menu");
  if (!menu) return;
  const show = force !== undefined ? force : menu.hidden;
  if (!show) { menu.hidden = true; return; }
  try {
    const r = await api("/api/accounts");
    renderUserMenu((r.accounts || []).filter((a) => a.has_token), r.active_id);
    menu.hidden = false;
  } catch (e) { toast(t("loadFailed"), "err"); }
}
function renderUserMenu(accounts, activeId) {
  const menu = $("user-menu");
  menu.innerHTML = (accounts.length ? accounts.map((a) => `
    <div class="um-item" data-id="${a.id}">
      <span class="um-check">${a.id === activeId ? "✓" : ""}</span>
      <span class="um-meta">
        <span class="um-name">${escapeHtml(a.name)}</span>
        <span class="um-ws">${escapeHtml(a.login || "—")}${a.has_token ? "" : " · " + t("notLoggedIn")}</span>
      </span>
    </div>`).join("") : `<div class="um-item um-empty">${t("noUsers")}</div>`) +
    `<div class="um-item um-manage" id="um-manage"><span class="um-check">⚙</span><span class="um-meta"><span class="um-name">${t("setUsers")}</span></span></div>`;
  menu.querySelectorAll(".um-item[data-id]").forEach((el) => {
    el.addEventListener("click", async () => {
      const id = Number(el.dataset.id);
      toggleUserMenu(false);
      if (id === activeId) return;
      try {
        await api("/api/accounts/switch", { method: "POST", body: JSON.stringify({ id }) });
        toast(t("switchedAccount"));
        await loadDashboard();
        if (state.page === "settings") renderSettings().catch(() => {});
        else if (state.page === "records") { loadDays().catch(() => {}); loadRecords().catch(() => {}); }
        if (state.page === "overview") loadOverview(true).catch(() => {});
      } catch (e) { toast(e.message || t("loadFailed"), "err"); }
    });
  });
  const mg = $("um-manage");
  if (mg) mg.addEventListener("click", () => { toggleUserMenu(false); switchPage("settings"); });
}

/* ---------------- 多用户: 设置页列表 ---------------- */
async function fetchAccounts() {
  const r = await api("/api/accounts");
  renderUsersList(r.accounts || [], r.active_id);
}
function renderUsersList(accounts, activeId) {
  const box = $("users-list");
  if (!box) return;
  const users = (accounts || []).filter((a) => a.has_token);
  if (!users.length) {
    box.innerHTML = `<div class="hint" style="padding:12px 16px">${t("noUsers")}</div>`;
    return;
  }
  box.innerHTML = users.map((a) => {
    const isActive = a.id === activeId;
    const actions = isActive
      ? `<button class="btn" data-act="relogin">${t("relogin")}</button>
         <button class="btn" data-act="rename">${t("renameBtn")}</button>
         <button class="btn btn-danger" data-act="logout">${t("logout")}</button>`
      : `<button class="btn" data-act="switch">${t("switchTo")}</button>
         <button class="btn" data-act="relogin">${t("relogin")}</button>
         <button class="btn" data-act="rename">${t("renameBtn")}</button>
         <button class="btn btn-danger" data-act="delete">${t("deleteUser")}</button>`;
    return `
    <div class="user-row${isActive ? " active" : ""}" data-id="${a.id}">
      <div class="ur-meta">
        <div class="ur-name">${escapeHtml(a.name)}${isActive ? `<span class="badge ok ur-badge">${t("currentUserBadge")}</span>` : ""}${sessionBadgeHtml(a)}</div>
        <div class="ur-ws">${escapeHtml(a.login || "—")} · ${t("loggedIn")} · ${a.auth_type === "apikey" ? t("authApikey") : t("authCookie")}</div>
      </div>
      <div class="ur-actions">${actions}</div>
    </div>`;
  }).join("");
}
async function onUserRowAction(id, act) {
  if (act === "switch") {
    try {
      await api("/api/accounts/switch", { method: "POST", body: JSON.stringify({ id }) });
      toast(t("switchedAccount"));
      await loadDashboard();
      renderSettings().catch(() => {});
      if (state.page === "overview") loadOverview(true).catch(() => {});
    } catch (e) { toast(e.message || t("loadFailed"), "err"); }
    return;
  }
  if (act === "relogin") {
    // 非活跃账号必须先切过去: 登录成功后 on_login_success 写入的是**活跃账号**的凭证
    // (db.save_token 作用于 active_account_id), 不切就会把新凭证盖到别的账号上。
    try {
      const cur = await api("/api/accounts");
      if (cur.active_id !== id) {
        await api("/api/accounts/switch", { method: "POST", body: JSON.stringify({ id }) });
        toast(t("switchedAccount"));
        await loadDashboard();
      }
    } catch (e) { toast(e.message || t("loadFailed"), "err"); return; }
    startLoginWatch();
    const a = await pywebviewApi();
    if (a && a.open_login) { a.open_login("relogin"); return; }
    try {
      await api("/api/relogin", { method: "POST", body: "{}" });
      toast(t("loginNote"));
    } catch (e) { toast(e.message || t("loadFailed"), "err"); }
    return;
  }
  if (act === "logout") {
    const accounts = (await api("/api/accounts").catch(() => ({ accounts: [] }))).accounts || [];
    const acc = accounts.find((x) => x.id === id);
    showModal({
      title: t("logout"), danger: true,
      message: escapeHtml(t("logoutUserConfirm").replace("{name}", acc ? acc.name : "")),
      okText: t("confirm"),
      onOk: async () => {
        try {
          await api("/api/logout", { method: "POST", body: "{}" });
          toast(t("loggedOut"));
          const r = await api("/api/accounts").catch(() => ({ accounts: [] }));
          renderUsersList(r.accounts || [], r.active_id);
          await loadDashboard();
          if (state.page === "overview") loadOverview(true).catch(() => {});
          if (!(r.accounts || []).some((x) => x.has_token)) showLoginOverlay(true);
        } catch (e) { toast(e.message || t("loadFailed"), "err"); }
      },
    });
    return;
  }
  const accounts = (await api("/api/accounts").catch(() => ({ accounts: [] }))).accounts || [];
  const acc = accounts.find((x) => x.id === id);
  if (act === "rename") {
    let renamed = acc ? acc.name : "";
    showModal({
      title: t("renameTitle"),
      message: `<input id="rename-input" class="select" maxlength="50" value="${escapeHtml(renamed)}">`,
      okText: t("save"),
      onOk: async () => {
        try {
          await api("/api/accounts/rename", { method: "POST", body: JSON.stringify({ id, name: renamed }) });
          toast(t("userRenamed"));
          renderSettings().catch(() => {});
          loadDashboard(true);
          if (state.page === "overview") loadOverview(true).catch(() => {});
        } catch (e) { toast(e.message || t("loadFailed"), "err"); }
      },
    });
    const input = $("rename-input");
    if (input) {
      input.addEventListener("input", () => { renamed = input.value; });
      input.focus();
    }
    return;
  }
  if (act === "delete") {
    showModal({
      title: t("deleteUserTitle"), danger: true,
      message: escapeHtml(t("deleteUserConfirm").replace("{name}", acc ? acc.name : `#${id}`)),
      okText: t("confirm"),
      onOk: async () => {
        try {
          const r = await api("/api/accounts/delete", { method: "POST", body: JSON.stringify({ id }) });
          toast(t("userDeleted"));
          await loadDashboard();
          renderSettings().catch(() => {});
          if (state.page === "overview") loadOverview(true).catch(() => {});
          if ((r.remaining ?? 1) === 0) showLoginOverlay(true);
        } catch (e) { toast(e.message || t("loadFailed"), "err"); }
      },
    });
  }
}

/* ---------------- API Key 登录 (备选认证) ---------------- */

/* 提示输入 API Key → 交给后端校验 (/api/login/apikey)。仅 /alpha/* 可用,
   因此功能限于额度与汇总: 官方该组接口没有请求级明细与缓存桶。 */
function promptApiKey(mode = "relogin") {
  let key = "";
  showModal({
    title: t("apikeyTitle"),
    message: `<div class="hint" style="margin-bottom:8px;line-height:1.5">${t("apikeyHint")}</div>`
      + `<input id="apikey-input" class="select" style="width:100%" `
      + `placeholder="${escapeHtml(t("apikeyPlaceholder"))}" autocomplete="off">`,
    okText: t("ok"),
    onOk: async () => {
      const value = key.trim();
      if (!value) { toast(t("apikeyEmpty"), "err"); return false; }  // 校验未过: 留在弹窗
      try {
        await api(`/api/login/apikey?mode=${mode}`, {
          method: "POST",
          body: JSON.stringify({ key: value }),
        });
        toast(t("apikeyOk"));
        showLoginOverlay(false);
        await loadDashboard();
        renderSettings().catch(() => {});
        if (state.page === "overview") loadOverview(true).catch(() => {});
      } catch (e) {
        toast(e.message || t("apikeyInvalid"), "err");
        return false;  // 校验失败: 留在弹窗, 不丢已输入的 Key
      }
    },
  });
  const input = $("apikey-input");
  if (input) {
    input.addEventListener("input", () => { key = input.value; });
    input.focus();
  }
}

/* ---------------- 浏览器授权登录 (复用系统浏览器登录态) ----------------
   官方 CLI 同款 loopback 授权: 后端起本地回调服务器并打开系统默认浏览器,
   弹窗轮询 /api/login/browser/status; 用户在自己浏览器里批准后官网把
   API Key 回发到 127.0.0.1 回调, 后端校验入库。 */
let browserAuthTimer = null;
function stopBrowserAuthPoll() {
  if (browserAuthTimer) { clearInterval(browserAuthTimer); browserAuthTimer = null; }
}
function promptBrowserAuth(mode = "relogin") {
  stopBrowserAuthPoll();
  fetch(`/api/login/browser?mode=${mode}`, { method: "POST" })
    .then((r) => r.json())
    .then((r) => {
      if (!r.ok) { toast(r.error || t("loadFailed"), "err"); return; }
      let note = t("browserAuthWaiting");
      if (r.warning) note = `${t("browserAuthOpenFail")}<br><span class="mono-note">${escapeHtml(r.url)}</span>`;
      showModal({
        title: t("browserAuth"),
        message: `<div class="hint" style="line-height:1.6">${t("browserAuthDesc")}<br><br>${t("browserAuthNote")}</div>`
          + `<div class="hint" style="margin-top:10px;font-weight:600">${note}</div>`,
        okText: t("browserAuthCanceled"),
        cancelText: "",
        onOk: async () => {
          stopBrowserAuthPoll();
          await fetch("/api/login/browser/cancel", { method: "POST" }).catch(() => {});
        },
      });
      browserAuthTimer = setInterval(async () => {
        try {
          const st = await (await fetch("/api/login/browser/status")).json();
          if (st.phase === "saving") {
            document.getElementById("modal-message").lastElementChild.textContent = t("browserAuthSaving");
          } else if (st.phase === "done") {
            stopBrowserAuthPoll();
            document.getElementById("modal-overlay").hidden = true;
            toast(`${t("browserAuthDone")}${st.account && st.account.name ? " · " + st.account.name : ""}`);
            showLoginOverlay(false);
            await loadDashboard();
            renderSettings().catch(() => {});
            if (state.page === "overview") loadOverview(true).catch(() => {});
          } else if (st.phase === "failed" || st.phase === "canceled") {
            stopBrowserAuthPoll();
            document.getElementById("modal-overlay").hidden = true;
            toast(st.error || t("browserAuthCanceled"), st.phase === "canceled" ? "ok" : "err");
          }
        } catch (e) { /* 下轮再试 */ }
      }, 1500);
    })
    .catch(() => toast(t("loadFailed"), "err"));
}
function importCliLogin(mode = "relogin") {
  const btn = $("btn-add-cli");
  if (btn) btn.disabled = true;
  api(`/api/login/cli?mode=${mode}`, { method: "POST" })
    .then((r) => {
      toast(`${t("cliImportOk")}${r.name ? " · " + r.name : ""}`);
      showLoginOverlay(false);
      loadDashboard();
      renderSettings().catch(() => {});
      if (state.page === "overview") loadOverview(true).catch(() => {});
    })
    .catch((e) => toast(`${t("cliImportFail")}: ${e.message}`, "err"))
    .finally(() => { if (btn) btn.disabled = false; });
}

/* ---------------- 登录状态 ---------------- */
let loginPollTimer = null;
function showLoginOverlay(show) {
  $("login-overlay").hidden = !show;
  if (show) {
    if (loginPollTimer) clearInterval(loginPollTimer);
    loginPollTimer = setInterval(async () => {
      try {
        const st = await api("/api/state");
        if (st.logged_in) {
          clearInterval(loginPollTimer);
          loginPollTimer = null;
          showLoginOverlay(false);
          await loadDashboard();
          renderSettings().catch(() => {});
          if (state.page === "overview") loadOverview(true).catch(() => {});
        }
      } catch (e) { /* ignore */ }
    }, 2000);
  } else if (loginPollTimer) {
    clearInterval(loginPollTimer);
    loginPollTimer = null;
  }
}
let stateRetryCount = 0;
async function checkState() {
  try {
    const st = await api("/api/state");
    stateRetryCount = 0;
    if (!st.logged_in) { showLoginOverlay(true); return; }
    showLoginOverlay(false);
    if (st.progress && st.progress.running) pollUntilIdle();
    await loadDashboard();
  } catch (e) {
    console.error("state check failed", e);
    // 启动时后端尚未就绪: 有限次自动重试, 避免首屏永久空白
    if (++stateRetryCount <= 10) setTimeout(checkState, 3000);
  }
}

/* 登录成功通知 (后端 evaluate_js 触发): 就地刷新数据/顶栏/账户列表 */
window.cmdgaugeOnLoginSuccess = async function () {
  try {
    const st = await api("/api/state");
    if (st.logged_in) showLoginOverlay(false);
  } catch (e) { /* ignore */ }
  loadDashboard().catch(() => {});
  if (state.page === "settings") renderSettings().catch(() => {});
  else if (state.page === "records") { loadDays().catch(() => {}); loadRecords().catch(() => {}); }
};

/* ---------------- 事件绑定 ---------------- */
function bindEvents() {
  document.querySelectorAll(".side-item").forEach((btn) => btn.addEventListener("click", () => switchPage(btn.dataset.page)));

  document.querySelectorAll("#home-pills .pill").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#home-pills .pill").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); state.range = b.dataset.r; loadDashboard();
  }));
  document.querySelectorAll("#stats-pills .pill").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#stats-pills .pill").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); state.statsRange = b.dataset.r; loadDashboard();
  }));
  $("mr-dim").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#mr-dim button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); state.modelDim = b.dataset.dim;
    if (state.data) chartModel(state.data.models);
  });
  $("tb-refresh").addEventListener("click", () => startSync("incremental"));
  $("btn-full-sync").addEventListener("click", () => {
    showModal({ title: t("fullSync"), message: t("fullSyncConfirm"), okText: t("startSync"), onOk: () => startSync("full") });
  });
  $("pg-prev").addEventListener("click", () => { if (state.records.page > 1) { state.records.page--; loadRecords(); } });
  $("pg-next").addEventListener("click", () => { state.records.page++; loadRecords(); });
  $("day-prev").addEventListener("click", () => { if (state.days.page > 1) { state.days.page--; loadDays(); } });
  $("day-next").addEventListener("click", () => { state.days.page++; loadDays(); });
  $("rec-model-filter").addEventListener("change", (e) => { state.records.model = e.target.value; state.records.page = 1; loadRecords(); });
  const sfil = $("rec-status-filter");
  if (sfil) sfil.addEventListener("change", (e) => { state.records.status = e.target.value; state.records.page = 1; loadRecords(); });
  const obtn = $("btn-open-official");
  if (obtn) obtn.addEventListener("click", () => { api("/api/open/usage", { method: "POST" }).catch(() => {}); });

  $("btn-check-update").addEventListener("click", async () => {
    const btn = $("btn-check-update");
    const desc = $("set-update-desc");
    const prevText = btn.textContent;
    btn.disabled = true;
    btn.textContent = t("checkingUpdate");
    try {
      const r = await api("/api/update/check");
      if (r.error) throw new Error(r.error);
      if (r.has_update) {
        desc.textContent = `${t("updateFound")} ${r.latest}`;
        showModal({
          title: t("updateFound"),
          message: `<b>${escapeHtml(r.latest)}</b> (${t("currentVersion")} v${escapeHtml(r.current)})<br><br>${escapeHtml((r.notes || "").slice(0, 300)) || ""}`,
          okText: t("goDownload"),
          onOk: () => { api("/api/update/open", { method: "POST" }).catch(() => {}); },
        });
      } else {
        desc.textContent = `${t("updateNone")} (v${r.current})`;
        toast(t("updateNone"));
      }
    } catch (e) {
      desc.textContent = `${t("updateFailed")}: ${t("checkUpdateDesc")}`;
      showModal({ title: t("updateFailed"), message: escapeHtml(e.message || ""), okText: t("ok") });
    } finally {
      btn.disabled = false;
      btn.textContent = prevText;
    }
  });

  document.querySelectorAll("#set-interval-pills .pill").forEach((b) => b.addEventListener("click", async () => {
    await api("/api/settings", { method: "PUT", body: JSON.stringify({ sync_interval_sec: Number(b.dataset.v) }) });
    state.settings = await api("/api/settings");
    syncSettingsPills(); restartAutoSync(); toast(`${t("syncIntervalSet")} ${b.textContent}`);
  }));
  document.querySelectorAll("#set-window-pills .pill").forEach((b) => b.addEventListener("click", async () => {
    const v = b.dataset.v === "all" ? null : Number(b.dataset.v);
    await api("/api/settings", { method: "PUT", body: JSON.stringify({ window_days: v }) });
    state.settings = await api("/api/settings");
    syncSettingsPills();
    toast(t("syncRangeUpdated"));
  }));
  document.querySelectorAll("#set-theme-pills .pill").forEach((b) => b.addEventListener("click", () => applyDarkMode(b.dataset.v === "dark")));
  document.querySelectorAll("#set-currency-pills .pill").forEach((b) => b.addEventListener("click", () => applyCurrency(b.dataset.v)));
  document.querySelectorAll("#set-unit-pills .pill").forEach((b) => b.addEventListener("click", () => applyNumberUnit(b.dataset.v)));
  document.querySelectorAll("#set-lang-pills .pill").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.v)));
  $("set-auto-sync").addEventListener("change", (e) => {
    state.settings.auto_sync = e.target.checked;
    api("/api/settings", { method: "PUT", body: JSON.stringify({ auto_sync: e.target.checked }) }).catch(() => {});
    restartAutoSync();
  });
  $("set-overview-panel").addEventListener("change", (e) => {
    state.settings.show_accounts_panel = e.target.checked;
    api("/api/settings", { method: "PUT", body: JSON.stringify({ show_accounts_panel: e.target.checked }) }).catch(() => {});
    applyOverviewPanel(e.target.checked);
  });

  $("tb-login").addEventListener("click", () => toggleUserMenu());
  document.addEventListener("click", (e) => {
    const menu = $("user-menu");
    if (menu && !menu.hidden && !e.target.closest(".user-switch")) toggleUserMenu(false);
  });
  $("btn-add-user").addEventListener("click", async () => {
    startLoginWatch();
    const a = await pywebviewApi();
    if (a && a.open_login) { a.open_login("add"); return; }
    try {
      await api("/api/accounts/add", { method: "POST", body: "{}" });
      toast(t("loginNote"));
    } catch (e) { toast(e.message || t("loadFailed"), "err"); }
  });
  $("users-list").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const row = e.target.closest(".user-row");
    if (!row) return;
    onUserRowAction(Number(row.dataset.id), btn.dataset.act).catch((err) => toast(String(err.message || err), "err"));
  });
  $("btn-login").addEventListener("click", async () => {
    startLoginWatch();
    const a = await pywebviewApi();
    if (a && a.open_login) { a.open_login(); return; }
    $("btn-login").disabled = true;
    $("btn-login").textContent = t("loginBtn") + "…";
    await api("/api/relogin", { method: "POST" });
  });
  $("btn-quit-app").addEventListener("click", async () => {
    const a = await pywebviewApi();
    if (a) a.quit();
  });
  // API Key 登录入口 (欢迎页 / 设置页)
  const apkLogin = $("btn-login-apikey");
  if (apkLogin) apkLogin.addEventListener("click", () => promptApiKey("relogin"));
  const apkAdd = $("btn-add-apikey");
  if (apkAdd) apkAdd.addEventListener("click", () => promptApiKey("add"));
  // 浏览器授权登录 (复用系统浏览器登录态) + CLI 导入
  const browserLogin = $("btn-login-browser");
  if (browserLogin) browserLogin.addEventListener("click", () => promptBrowserAuth("relogin"));
  const browserAdd = $("btn-add-browser");
  if (browserAdd) browserAdd.addEventListener("click", () => promptBrowserAuth("add"));
  const cliAdd = $("btn-add-cli");
  if (cliAdd) cliAdd.addEventListener("click", () => importCliLogin("add"));
  bindTitlebar();
  bindWindowResize();
}

/* ---------------- 自动同步 ---------------- */
let autoSyncTimer = null;
function restartAutoSync() {
  if (autoSyncTimer) clearInterval(autoSyncTimer);
  if (state.settings.auto_sync === false) return;
  const sec = Math.max(30, Number(state.settings?.sync_interval_sec) || 300) * 1000;
  // 同步与配额刷新已由后端常驻调度线程负责 (app/server.py `_scheduler_worker`):
  // 窗口最小化到托盘后 WebView2 会节流 setInterval, 前端定时器撑不起同步职责,
  // 而且它只能刷新"活跃账号"的配额。这里只按同一间隔把最新数据拉回界面。
  autoSyncTimer = setInterval(async () => {
    try {
      await loadDashboard();
      if (state.page === "settings") renderSettings().catch(() => {});
      if (state.page === "overview") loadOverview(true).catch(() => {});
    } catch (e) { /* 静默: 下一轮再试, 避免托盘态刷屏报错 */ }
  }, sec);
}

/* ---------------- 图表辅助 ---------------- */
function cssVar(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim() || "#8a94a8";
}
function rerenderCharts() {
  if (!state.data) return;
  if (!document.getElementById("page-home").hidden) chartToday(state.data.today_trend);
  if (!document.getElementById("page-stats").hidden) {
    chartModel(state.data.models);
    chartTrend(state.data.trend);
  }
  if (!document.getElementById("page-overview").hidden) {
    // 总览页: 账号卡片已渲染过时重建 (chartOvTrend 依赖 accounts, 从卡片数据重取)
    loadOverview(true).catch(() => {});
  }
}

/* 按 .chart-box 的内容区显式设定图表尺寸。
   Chart.js 全是 responsive:false (WebView2 里 responsive:true 碰到隐藏页
   容器尺寸为 0 会死循环), 于是 canvas 尺寸**不会**自己跟随容器变化 —— 窗口
   缩放后必须显式 resize(w,h)。矮窗口下今日趋势图因此能跟着 CSS 变矮, 而不是
   用固定高度把首页撑出滚动条。
   隐藏页 (clientWidth/Height 为 0) 直接跳过: 给 0 尺寸会触发 Chart.js 死循环。 */
function fitChartCanvas(canvas, chart) {
  if (!canvas || !chart) return;
  const box = canvas.parentElement;
  if (!box) return;
  const cs = getComputedStyle(box);
  const w = Math.floor(box.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0));
  const h = Math.floor(box.clientHeight - parseFloat(cs.paddingTop || 0) - parseFloat(cs.paddingBottom || 0));
  if (w <= 0 || h <= 0) return;
  chart.resize(w, h);
}
/* 窗口尺寸变化: 长防抖 (250ms) 后给可见页的图表量一次尺寸 */
function safeResize(chart) {
  if (!chart || !chart.canvas) return;
  fitChartCanvas(chart.canvas, chart);
}
/* 记录页行高 + 每页条数跟随窗口高度。
   行高: 原实现 tr 用 calc((100% - 28px)/7), 百分比按表格自身高度解析 —— 表格
   高度又由行撑出, 循环参照只能停在内容高 (44px), 窗口一矮就整体溢出、页面开始
   滚动, 视觉上像「渲染只跟着窗口变大走」。表格必须保持真实 table 显示
   (display:flex 会拆掉列对齐算法), 所以这里量出单卡可用高度后把行高写成像素
   CSS 变量 --rec-row-h (无循环参照); height 在表格布局里是最小高度, 富余高度
   会被均分回各行, 大窗口下照样弹满卡片。
   每页条数: 行有内容下限 (状态徽章撑出的 ~44px, 紧凑样式 ~34px), 最小窗口
   680px 下 7 行塞不下, 按可用高度算出能放下的行数 (3~10), 塞不下就减行数
   而不是裁掉末行。实测 chrome = 卡片头 40 + 表头 28 + 分页条 44 (紧凑 ~108)。 */
const REC_ROW_FLOOR = 44;    // 行内容下限: 状态徽章 33px + 上下内边距 10px + 边框
const REC_ROW_FLOOR_COMPACT = 34; // @media(max-height:820px) 紧凑内边距下
const REC_CHROME = 112;      // 卡片头 40 + 表头 28 + 分页条 44 (+ 表格外边距)
const REC_CHROME_COMPACT = 108;
function syncRecordsLayout() {
  const page = document.getElementById("page-records");
  const card = page && page.querySelector(".card.records");
  if (!page || page.hidden || !card || !card.clientHeight) return;  // 未渲染/隐藏
  const compact = window.matchMedia("(max-height: 820px)").matches;
  const floor = compact ? REC_ROW_FLOOR_COMPACT : REC_ROW_FLOOR;
  const usable = Math.max(0, card.clientHeight - (compact ? REC_CHROME_COMPACT : REC_CHROME));
  page.style.setProperty("--rec-row-h", floor + "px");
  // 每页条数跟随可用高度 (3~10), 变了就回到第一页重拉两张表
  const n = Math.max(3, Math.min(10, Math.floor(usable / floor)));
  if (n !== state.records.pageSize || n !== state.days.pageSize) {
    state.records.pageSize = n;
    state.days.pageSize = n;
    state.records.page = 1;
    state.days.page = 1;
    loadRecords().catch(() => {});
    loadDays().catch(() => {});
  }
}
let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (!document.getElementById("page-home").hidden) safeResize(cToday);
    if (!document.getElementById("page-stats").hidden) {
      safeResize(cModel);
      safeResize(cTrend);
    }
    if (!document.getElementById("page-overview").hidden) safeResize(cOvTrendChart);
    syncRecordsLayout();
  }, 250);
});

/* ---------------- 启动 ---------------- */
let APP_VERSION = "";
(async function init() {
  /* 显示偏好的加载顺序: localStorage 按 origin 隔离, 而本机服务每次启动都是随机端口,
     重开即整块为空 —— 所以 localStorage 有值就用它 (同源缓存/旧值迁移), 否则回落到
     服务端 /api/settings 里存的选择, 保证「选人民币重开仍是人民币」。 */
  let dark = false, cur = "USD", l = "zh", unit = "en";
  let lsDark = null, lsCur = null, lsLang = null, lsUnit = null;
  try {
    lsDark = localStorage.getItem("cmdgauge-dark");
    lsCur = localStorage.getItem("cmdgauge-currency");
    lsLang = localStorage.getItem("cmdgauge-lang");
    lsUnit = localStorage.getItem("cmdgauge-unit");
  } catch (e) { /* ignore */ }
  if (lsDark != null) dark = lsDark === "1";
  if (lsCur) cur = lsCur;
  if (lsLang) l = lsLang;
  if (lsUnit) unit = lsUnit;
  try { const v = await api("/api/version"); APP_VERSION = v.version || ""; } catch (e) { /* ignore */ }
  try { state.settings = await api("/api/settings"); } catch (e) { /* ignore */ }
  const s = state.settings || {};
  if (lsDark == null && s.theme) dark = s.theme === "dark";
  if (!lsCur && s.currency) cur = s.currency;
  if (!lsLang && s.lang) l = s.lang;
  if (!lsUnit && s.number_unit) unit = s.number_unit;
  applyLang(l);
  applyDarkMode(dark);
  applyCurrency(cur);
  applyNumberUnit(unit);
  bindEvents();
  syncSettingsPills();
  $("set-auto-sync").checked = state.settings.auto_sync !== false;
  $("set-overview-panel").checked = state.settings.show_accounts_panel === true;
  applyOverviewPanel(state.settings.show_accounts_panel === true);
  await checkState();
  restartAutoSync();
})();
