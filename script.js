/* ============================================================
   心理特质测试 · 交互逻辑
   10 题 · 四维度计分（A 理性 / B 温暖 / C 自由 / D 远见）
   特性：进度自动保存(localStorage) · 结果图片导出 · 键盘操作
   ============================================================ */

const QUESTIONS = [
  {
    title: "周末最理想的度过方式是？",
    options: [
      { text: "制定计划，高效完成清单上的一两件事", dim: "A" },
      { text: "陪家人朋友，关心他们最近过得怎么样", dim: "B" },
      { text: "临时起意，走到哪算哪", dim: "C" },
      { text: "沉浸在一部电影 / 一本书 / 一个创意里", dim: "D" },
    ],
  },
  {
    title: "面对突发问题时，你的第一反应是？",
    options: [
      { text: "拆解原因，找逻辑上的解决方案", dim: "A" },
      { text: "先安抚大家的情绪", dim: "B" },
      { text: "直接行动，试了再说", dim: "C" },
      { text: "想象各种可能性和长远影响", dim: "D" },
    ],
  },
  {
    title: "你更看重朋友的哪一点？",
    options: [
      { text: "靠谱、说到做到", dim: "A" },
      { text: "温柔、愿意倾听", dim: "B" },
      { text: "有趣、敢想敢玩", dim: "C" },
      { text: "有想法、能聊深层话题", dim: "D" },
    ],
  },
  {
    title: "做重要决定时，你的风格是？",
    options: [
      { text: "收集信息，权衡利弊", dim: "A" },
      { text: "考虑对身边人的影响", dim: "B" },
      { text: "凭感觉，机会不等人", dim: "C" },
      { text: "遵循内心愿景，哪怕慢一点", dim: "D" },
    ],
  },
  {
    title: "哪种描述更像你？",
    options: [
      { text: "我习惯把事情想透彻", dim: "A" },
      { text: "我总能察觉别人情绪的变化", dim: "B" },
      { text: "我讨厌一成不变", dim: "C" },
      { text: "我脑子里经常有画面和故事", dim: "D" },
    ],
  },
  {
    title: "如果团队意见不合，你会？",
    options: [
      { text: "列出论据，用事实说话", dim: "A" },
      { text: "帮大家找到共同点，缓和气氛", dim: "B" },
      { text: "提议先做个小实验，快速验证", dim: "C" },
      { text: "跳出争论，重新定义目标", dim: "D" },
    ],
  },
  {
    title: "你更羡慕哪种人？",
    options: [
      { text: "冷静、自律、专业", dim: "A" },
      { text: "人缘好、被大家信赖", dim: "B" },
      { text: "说走就走、体验丰富", dim: "C" },
      { text: "有信念、能把想象变成现实", dim: "D" },
    ],
  },
  {
    title: "收到陌生邀约（活动 / 机会）时，你通常？",
    options: [
      { text: "先了解详情再决定", dim: "A" },
      { text: "问问熟人怎么想", dim: "B" },
      { text: "感兴趣就直接去", dim: "C" },
      { text: "想想它是否符合我的长期方向", dim: "D" },
    ],
  },
  {
    title: "压力大的时候，你更倾向于？",
    options: [
      { text: "列清单，一步步解决", dim: "A" },
      { text: "找人倾诉，寻求支持", dim: "B" },
      { text: "运动或出去玩，转移注意", dim: "C" },
      { text: "独处，写点东西或整理思绪", dim: "D" },
    ],
  },
  {
    title: "别人最常夸你什么？",
    options: [
      { text: "头脑清楚", dim: "A" },
      { text: "善解人意", dim: "B" },
      { text: "行动力强", dim: "C" },
      { text: "有想象力", dim: "D" },
    ],
  },
];

/* 四类结果档案 */
const PROFILES = {
  A: {
    name: "理性架构师",
    tagline: "以逻辑为尺，以秩序为美",
    desc: "你习惯把问题拆开、看清结构再行动。做决定时你更相信事实与推理，而不是一时情绪。这种特质让你在复杂局面里依然能保持清醒，是团队里那个“靠谱的定海神针”。",
    strengths: ["逻辑清晰", "善于规划", "沉稳可靠", "执行力强"],
    tip: "偶尔也允许自己“没有理由地喜欢”一些事情，理性之外的温度会让你的世界更完整。",
  },
  B: {
    name: "温暖守护者",
    tagline: "以共情为灯，以温柔为盾",
    desc: "你对人的情绪有天然的敏感，总能在别人开口前就察觉到需要。你重视关系、愿意付出，是朋友和家人身边最安心的存在。你的温柔不是软弱，而是一种深度的力量。",
    strengths: ["善解人意", "乐于支持", "亲和力强", "懂得倾听"],
    tip: "别忘了也照顾自己。把对别人的体贴，分一点给自己，你值得同样温柔的对待。",
  },
  C: {
    name: "自由探索者",
    tagline: "以好奇为帆，以行动为桨",
    desc: "你讨厌一成不变，身体里像装着一台永动机。你相信体验比答案更重要，机会来临时你不会犹豫太久。你给身边人带来的，是那种“生活真的可以很有趣”的感染力。",
    strengths: ["行动力强", "好奇心重", "适应力强", "乐观开朗"],
    tip: "在冲出去之前，偶尔停三秒看看路——你的天赋加上一点耐心，会走得更远。",
  },
  D: {
    name: "远见梦想家",
    tagline: "以想象为翼，以信念为锚",
    desc: "你总是能看到别人看不到的可能性，脑子里装着画面、故事和更远的未来。你不满足于“现在是什么”，而更关心“可以成为什么”。你是那个让平凡生活长出翅膀的人。",
    strengths: ["想象力丰富", "洞察力强", "有信念感", "善于创新"],
    tip: "把脑海里的蓝图落成一步一步的小计划，梦想需要一双现实的鞋子才能远行。",
  },
};

const DIM_META = [
  { key: "A", label: "理性架构师" },
  { key: "B", label: "温暖守护者" },
  { key: "C", label: "自由探索者" },
  { key: "D", label: "远见梦想家" },
];

/* 维度配色（纯色兜底 + 彩色 PNG 图片填充：Edge 强制深色会过滤纯色背景，但保护栅格图片） */
const DIM_COLOR = {
  A: "#0071e3",
  B: "#ff9f0a",
  C: "#30d158",
  D: "#bf5af2",
};
const DIM_IMG = {
  A: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAANSURBVBhXY2AofPwfAAQdAlSq5WgbAAAAAElFTkSuQmCC")',
  B: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAANSURBVBhXY/g/n+s/AAbxAqimSFUyAAAAAElFTkSuQmCC")',
  C: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAANSURBVBhXYzC4GPEfAATnAlkq8OlXAAAAAElFTkSuQmCC")',
  D: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAANSURBVBhXY9gf9ek/AAbyAwvp0gRRAAAAAElFTkSuQmCC")',
};

/* ---------- 状态 ---------- */
const state = {
  view: "landing",        // landing | quiz | result
  index: 0,               // 当前题号（0 起）
  answers: [],            // 每题的选项索引（-1 表示未答）
  scores: { A: 0, B: 0, C: 0, D: 0 },
};

const STORAGE_KEY = "psych-test-progress-v1";

/* ---------- DOM ---------- */
const $ = (sel) => document.querySelector(sel);
const views = {
  landing: $("#view-landing"),
  quiz: $("#view-quiz"),
  result: $("#view-result"),
};
const quizTitle = $("#quiz-title");
const quizOptions = $("#quiz-options");
const quizCard = $("#quiz-card");
const progressFill = $("#progress-fill");
const quizCount = $("#quiz-count");
const btnNext = $("#btn-next");
const btnBack = $("#btn-back");
const btnResume = $("#btn-resume");

/* ---------- 进度持久化 ---------- */
function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      index: state.index,
      answers: state.answers,
    }));
  } catch (e) { /* 隐私模式或禁用存储时静默失败 */ }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!Array.isArray(data.answers) || data.answers.length === 0) return null;
    return data;
  } catch (e) {
    return null;
  }
}

function clearProgress() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* 忽略 */ }
}

/* 从答案重建分数（保证恢复时计分一致） */
function rebuildScores() {
  const s = { A: 0, B: 0, C: 0, D: 0 };
  state.answers.forEach((optIdx, qi) => {
    const q = QUESTIONS[qi];
    if (q && optIdx >= 0 && q.options[optIdx]) {
      s[q.options[optIdx].dim]++;
    }
  });
  state.scores = s;
}

/* 首页「继续上次测试」按钮的显示状态 */
function updateResumeBtn() {
  const p = loadProgress();
  btnResume.hidden = !p || state.view !== "landing";
}

/* ---------- 视图切换 ---------- */
function showView(name) {
  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle("is-active", key === name);
  });
  state.view = name;
  updateResumeBtn();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- 渲染题目 ---------- */
function renderQuestion() {
  const q = QUESTIONS[state.index];
  quizTitle.textContent = `Q${state.index + 1} · ${q.title}`;
  quizCount.textContent = `${state.index + 1} / ${QUESTIONS.length}`;
  // 进度条：第 1 题 0% → 最后一题 100%
  const pct = Math.round((state.index / (QUESTIONS.length - 1)) * 100);
  progressFill.style.width = `${pct}%`;

  quizOptions.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.dataset.idx = String(i);
    btn.innerHTML = `<span class="opt-radio"></span><span>${opt.text}</span>`;
    quizOptions.appendChild(btn);
  });

  // 恢复已选状态
  const prev = state.answers[state.index];
  if (prev !== undefined && prev >= 0) {
    const btns = quizOptions.querySelectorAll(".option");
    btns[prev].classList.add("is-selected");
    btnNext.disabled = false;
  } else {
    btnNext.disabled = true;
  }

  btnBack.style.visibility = state.index === 0 ? "hidden" : "visible";
  btnNext.textContent = state.index === QUESTIONS.length - 1 ? "查看结果" : "下一题";

  // 入场动画
  quizCard.classList.remove("anim-in");
  void quizCard.offsetWidth; // 触发重排以重启动画
  quizCard.classList.add("anim-in");
}

function selectOption(optIndex) {
  state.answers[state.index] = optIndex;
  const btns = quizOptions.querySelectorAll(".option");
  btns.forEach((b, i) => b.classList.toggle("is-selected", i === optIndex));
  btnNext.disabled = false;
  saveProgress();
}

function nextQuestion() {
  const q = QUESTIONS[state.index];
  const optIndex = state.answers[state.index];
  if (optIndex === undefined || optIndex < 0) return;

  if (state.index < QUESTIONS.length - 1) {
    state.index++;
    renderQuestion();
    saveProgress();
  } else {
    showResult(); // 内部会 clearProgress（完成测试不留存档）
  }
}

function prevQuestion() {
  if (state.index === 0) return;
  state.index--;
  renderQuestion();
  saveProgress();
}

/* ---------- 结果 ---------- */
function topType() {
  let top = "A";
  for (const k of Object.keys(state.scores)) {
    if (state.scores[k] > state.scores[top]) top = k;
  }
  return top;
}

function showResult() {
  clearProgress(); // 测试已完成，清除未完成存档
  rebuildScores(); // 从 answers 重建分数，避免 selectOption 未同步更新 scores
  const profile = PROFILES[topType()];

  $("#result-title").textContent = profile.name;
  $("#result-tagline").textContent = profile.tagline;
  $("#result-desc").textContent = `${profile.desc} ${profile.tip}`;

  const strengthsBox = $("#result-strengths");
  strengthsBox.innerHTML = "";
  profile.strengths.forEach((s, i) => {
    const tag = document.createElement("span");
    tag.className = "strength-tag fade-item";
    tag.style.animationDelay = `${0.15 + i * 0.08}s`;
    tag.textContent = s;
    strengthsBox.appendChild(tag);
  });

  const barsBox = $("#dimension-bars");
  barsBox.innerHTML = "";
  DIM_META.forEach((d, i) => {
    const pct = Math.round((state.scores[d.key] / QUESTIONS.length) * 100);
    const row = document.createElement("div");
    row.className = "dim-row fade-item";
    row.style.animationDelay = `${0.1 + i * 0.1}s`;
    // 内联：初始宽度 0 → 下一帧过渡到最终宽度（带动画）；
    // 纯色兜底 + PNG 图片填充（图片不受强制深色过滤）
    row.innerHTML = `
      <span class="dim-name">${d.label}</span>
      <span class="dim-track"><span class="dim-fill fill-${d.key.toLowerCase()}"
        data-w="${pct}"
        style="width:0%;background-color:${DIM_COLOR[d.key]};background-image:${DIM_IMG[d.key]};background-size:100% 100%;background-repeat:no-repeat;"></span></span>
      <span class="dim-pct">${pct}%</span>
    `;
    barsBox.appendChild(row);
  });

  // 动画：先以 0 宽渲染，下一帧过渡到目标宽度
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      barsBox.querySelectorAll(".dim-fill").forEach((f) => {
        f.style.width = `${f.dataset.w}%`;
      });
    });
  });

  showView("result");

  // 结果卡片逐张浮现
  document.querySelectorAll(".result-card").forEach((card, i) => {
    card.classList.add("fade-item");
    card.style.animationDelay = `${0.25 + i * 0.12}s`;
  });

  // 保险：再次确认宽度（防止任何样式重置）
  setTimeout(() => {
    document.querySelectorAll(".dim-fill").forEach((f) => {
      f.style.width = `${f.dataset.w}%`;
    });
  }, 450);
}

/* ---------- 结果图片导出（Canvas） ---------- */
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = Array.from(text);
  let line = "";
  let cy = y;
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = ch;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  return cy;
}

function buildResultImage(profile) {
  return new Promise((resolve) => {
    const W = 1080, H = 1520;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const center = W / 2;

    // 背景
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#f5f5f7");
    bg.addColorStop(1, "#e3e3ea");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 顶部光斑
    const glow = ctx.createRadialGradient(160, 80, 10, 160, 80, 360);
    glow.addColorStop(0, "rgba(0,113,227,0.16)");
    glow.addColorStop(1, "rgba(0,113,227,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 500);
    const glow2 = ctx.createRadialGradient(W - 160, H - 120, 10, W - 160, H - 120, 380);
    glow2.addColorStop(0, "rgba(191,90,242,0.14)");
    glow2.addColorStop(1, "rgba(191,90,242,0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, H - 520, W, 520);

    // 品牌
    ctx.textAlign = "center";
    ctx.fillStyle = "#86868b";
    ctx.font = "600 30px 'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.fillText("✦ 心 · 质 · 心理特质测试", center, 110);

    // 结果标题
    ctx.fillStyle = "#1d1d1f";
    ctx.font = "700 96px 'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.fillText(profile.name, center, 320);

    // 分隔线
    ctx.strokeStyle = "rgba(0,0,0,0.12)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(center - 90, 372);
    ctx.lineTo(center + 90, 372);
    ctx.stroke();

    // tagline
    ctx.fillStyle = "#6e6e73";
    ctx.font = "500 40px 'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.fillText(profile.tagline, center, 440);

    // 描述（自动换行）
    ctx.fillStyle = "#3a3a3c";
    ctx.font = "400 34px 'PingFang SC','Microsoft YaHei',sans-serif";
    wrapText(ctx, profile.desc, 96, 560, W - 192, 58);

    // 维度条
    const barY = 960;
    const barX = 130, barW = 760;
    ctx.textAlign = "left";
    DIM_META.forEach((d, i) => {
      const y = barY + i * 120;
      ctx.fillStyle = "#1d1d1f";
      ctx.font = "500 32px 'PingFang SC','Microsoft YaHei',sans-serif";
      ctx.fillText(d.label, barX, y);
      const pct = Math.round((state.scores[d.key] / QUESTIONS.length) * 100);
      // 轨道
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      roundRect(ctx, barX, y + 14, barW, 18, 9);
      ctx.fill();
      // 填充
      ctx.fillStyle = DIM_COLOR[d.key];
      if (pct > 0) {
        roundRect(ctx, barX, y + 14, (barW * pct) / 100, 18, 9);
        ctx.fill();
      }
      ctx.fillStyle = "#1d1d1f";
      ctx.font = "600 32px 'PingFang SC','Microsoft YaHei',sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(`${pct}%`, W - 130, y);
      ctx.textAlign = "left";
    });

    // 底部提示
    ctx.textAlign = "center";
    ctx.fillStyle = "#86868b";
    ctx.font = "400 26px 'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.fillText("本测试仅供自我探索与娱乐参考，不构成专业心理评估", center, H - 90);

    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/* ---------- 保存 / 分享结果 ---------- */
function flashSaved(text) {
  const btn = $("#btn-share");
  const old = btn.textContent;
  btn.textContent = text;
  setTimeout(() => { btn.textContent = old; }, 1800);
}

async function shareResult() {
  const profile = PROFILES[topType()];
  const text = `我做了「心理特质测试」，结果是：${profile.name} —— ${profile.tagline}`;
  const url = location.href.split("#")[0];

  // 生成结果图片
  const blob = await buildResultImage(profile);
  const file = new File([blob], "我的心理测试结果.png", { type: "image/png" });

  // 优先使用系统分享（移动端体验最佳）
  if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ title: "心理特质测试", text, url, files: [file] });
      flashSaved("已分享 ✓");
      return;
    } catch (err) {
      if (err.name === "AbortError") return; // 用户主动取消
      // 其他失败则走下载兜底
    }
  }

  // 兜底：下载结果图片
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "我的心理测试结果.png";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  flashSaved("已保存 ✓");
}

/* ---------- 重置 ---------- */
function resetAll() {
  state.index = 0;
  state.answers = [];
  state.scores = { A: 0, B: 0, C: 0, D: 0 };
  clearProgress();
}

/* ---------- 事件绑定 ---------- */
$("#btn-start").addEventListener("click", () => {
  resetAll();
  showView("quiz");
  renderQuestion();
});

$("#btn-resume").addEventListener("click", () => {
  const p = loadProgress();
  if (!p) return;
  state.index = Math.min(Math.max(p.index, 0), QUESTIONS.length - 1);
  state.answers = QUESTIONS.map((_, i) => (p.answers[i] !== undefined ? p.answers[i] : -1));
  rebuildScores();
  showView("quiz");
  renderQuestion();
});

$("#btn-next").addEventListener("click", nextQuestion);
$("#btn-back").addEventListener("click", prevQuestion);
$("#btn-retake").addEventListener("click", () => {
  resetAll();
  showView("quiz");
  renderQuestion();
});
$("#btn-share").addEventListener("click", shareResult);

/* 选项点击：事件委托（避免每题重建 N 个监听器） */
quizOptions.addEventListener("click", (e) => {
  const btn = e.target.closest(".option");
  if (!btn) return;
  selectOption(Number(btn.dataset.idx));
});

/* 键盘操作：数字键 1-4 选择，回车下一题 */
document.addEventListener("keydown", (e) => {
  if (state.view !== "quiz") return;
  const num = parseInt(e.key, 10);
  if (num >= 1 && num <= 4) {
    const btns = quizOptions.querySelectorAll(".option");
    if (btns[num - 1]) {
      e.preventDefault(); // 防止聚焦在按钮上时重复触发
      selectOption(num - 1);
    }
  } else if (e.key === "Enter" && !btnNext.disabled) {
    e.preventDefault(); // 防止按钮默认激活导致 nextQuestion 触发两次
    nextQuestion();
  }
});

/* 测试中途离开页面时提醒（避免误关丢失进度） */
window.addEventListener("beforeunload", (e) => {
  if (state.view !== "quiz") return;
  const answered = state.answers.some((a) => a >= 0);
  if (!answered) return;
  e.preventDefault();
  e.returnValue = "";
});

/* 页面加载：有存档时显示「继续上次测试」 */
updateResumeBtn();

/* 演示模式：URL 加 #demo 自动作答并直达结果页（预览/测试用） */
if (location.hash === "#demo") {
  resetAll();
  const pattern = ["A", "B", "C", "D", "A", "B", "C", "D", "A", "B"];
  QUESTIONS.forEach((q, i) => {
    const idx = q.options.findIndex((o) => o.dim === pattern[i]);
    state.answers[i] = idx;
    state.scores[pattern[i]]++;
  });
  setTimeout(showResult, 300);
}
