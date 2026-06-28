const scenes = [
  {
    id: "dinner",
    label: "吃饭",
    short: "饭桌 5 分钟",
    goal: "让孩子说出正在吃什么，以及喜不喜欢。",
    focusLine: "What are you eating?",
    adultGuides: [
      {
        en: "What are you eating?",
        zh: "你正在吃什么？",
        tip: "先让孩子看着碗里的东西回答，不需要背句子。"
      },
      {
        en: "Do you like it?",
        zh: "你喜欢吗？",
        tip: "如果孩子卡住，可以让他只回答 yes 或 no。"
      }
    ],
    familyBoosters: [
      {
        en: "Rice or noodles?",
        zh: "米饭还是面条？",
        tip: "选择题更容易让孩子接话。"
      },
      {
        en: "One more bite?",
        zh: "再吃一口？",
        tip: "适合任意家庭成员随口补一句。"
      }
    ],
    olderChildResponses: [
      { en: "I am eating rice and fish.", zh: "我正在吃米饭和鱼。" },
      { en: "The fish tastes good.", zh: "鱼很好吃。" },
      { en: "I like the soup best.", zh: "我最喜欢汤。" }
    ],
    youngerChildResponses: [
      { en: "rice", zh: "米饭" },
      { en: "fish", zh: "鱼" },
      { en: "yummy", zh: "好吃" }
    ],
    coachNotes: [
      "今天重点是让孩子愿意接话，不讲语法。孩子只说 rice 也算完成。",
      "如果 9 岁孩子嫌幼稚，直接让他说一句更像真实聊天的话：The fish tastes good.",
      "3 岁孩子只要能听到并模仿一个词就够，不需要重复训练。"
    ]
  },
  {
    id: "go_out",
    label: "出门",
    short: "玄关准备",
    goal: "让孩子用英语确认随身物品和出门动作。",
    focusLine: "Are you ready?",
    adultGuides: [
      {
        en: "Are you ready?",
        zh: "你准备好了吗？",
        tip: "站在门口问，不要提前上课式练习。"
      },
      {
        en: "Put on your shoes.",
        zh: "穿上鞋子。",
        tip: "配合真实动作，孩子更容易理解。"
      }
    ],
    familyBoosters: [
      { en: "Bag, please.", zh: "拿包。", tip: "短句适合忙乱出门时使用。" },
      { en: "Let's go.", zh: "走吧。", tip: "作为最后一句收尾。" }
    ],
    olderChildResponses: [
      { en: "I am ready.", zh: "我准备好了。" },
      { en: "I have my water bottle.", zh: "我带了水杯。" },
      { en: "I need my jacket.", zh: "我需要外套。" }
    ],
    youngerChildResponses: [
      { en: "shoes", zh: "鞋子" },
      { en: "bag", zh: "包" },
      { en: "go", zh: "走" }
    ],
    coachNotes: [
      "出门场景不要追求完整练习，能自然说出一两句就够。",
      "孩子拖拉时别用英语催太多，只保留一句 Let's go.",
      "3 岁孩子可以只做动作，不一定要开口。"
    ]
  },
  {
    id: "bath",
    label: "洗澡",
    short: "动作词输入",
    goal: "用简单动作词建立英语输入，不做句型压力。",
    focusLine: "Wash your hands.",
    adultGuides: [
      { en: "Wash your hands.", zh: "洗手。", tip: "边做动作边说，降低解释成本。" },
      { en: "The water is warm.", zh: "水是温的。", tip: "让孩子感受后再跟一句 warm。" }
    ],
    familyBoosters: [
      { en: "Soap, please.", zh: "肥皂。", tip: "用物品词补充互动。" },
      { en: "All clean.", zh: "洗干净了。", tip: "适合结束时使用。" }
    ],
    olderChildResponses: [
      { en: "The water is warm.", zh: "水是温的。" },
      { en: "I can wash my hands.", zh: "我会洗手。" },
      { en: "I need a towel.", zh: "我需要毛巾。" }
    ],
    youngerChildResponses: [
      { en: "water", zh: "水" },
      { en: "soap", zh: "肥皂" },
      { en: "towel", zh: "毛巾" }
    ],
    coachNotes: [
      "洗澡场景以听懂为主，不建议长时间练习。",
      "如果孩子正在玩水，只说 water、soap、towel 三个词即可。",
      "9 岁孩子可以用 I need... 句型表达真实需求。"
    ]
  },
  {
    id: "bedtime",
    label: "睡前",
    short: "轻声复盘",
    goal: "用温和英文回顾一天，适合低压力表达。",
    focusLine: "What was fun today?",
    adultGuides: [
      { en: "What was fun today?", zh: "今天什么事情有趣？", tip: "让孩子选一件事说，不追问细节。" },
      { en: "Good night. Sleep tight.", zh: "晚安，睡个好觉。", tip: "固定成睡前仪式句。" }
    ],
    familyBoosters: [
      { en: "Sweet dreams.", zh: "做个好梦。", tip: "可以作为全家都能说的收尾。" },
      { en: "One hug?", zh: "抱一下？", tip: "短句配合动作，孩子更愿意模仿。" }
    ],
    olderChildResponses: [
      { en: "Playing outside was fun.", zh: "在外面玩很有趣。" },
      { en: "I liked my English class.", zh: "我喜欢今天的英语课。" },
      { en: "I feel sleepy now.", zh: "我现在困了。" }
    ],
    youngerChildResponses: [
      { en: "night", zh: "夜晚" },
      { en: "hug", zh: "拥抱" },
      { en: "sleep", zh: "睡觉" }
    ],
    coachNotes: [
      "睡前不要纠错，稳定情绪比输出更重要。",
      "如果孩子只想听，你可以自己说一句并结束。",
      "把 Good night. Sleep tight. 固定下来，形成可复用仪式。"
    ]
  },
  {
    id: "weekend",
    label: "周末外出",
    short: "路上聊天",
    goal: "把路上看到的东西变成英语输入和简单表达。",
    focusLine: "What can you see?",
    adultGuides: [
      { en: "What can you see?", zh: "你能看到什么？", tip: "指着真实物体问，不要求孩子想象。" },
      { en: "Look at that tree.", zh: "看那棵树。", tip: "把注意力拉到眼前环境。" }
    ],
    familyBoosters: [
      { en: "Big or small?", zh: "大的还是小的？", tip: "用二选一降低回答难度。" },
      { en: "What color?", zh: "什么颜色？", tip: "适合给 3 岁孩子做输入。" }
    ],
    olderChildResponses: [
      { en: "I can see a big tree.", zh: "我能看到一棵大树。" },
      { en: "The car is very fast.", zh: "那辆车很快。" },
      { en: "I want to go to the park.", zh: "我想去公园。" }
    ],
    youngerChildResponses: [
      { en: "tree", zh: "树" },
      { en: "car", zh: "车" },
      { en: "red", zh: "红色" }
    ],
    coachNotes: [
      "周末外出适合做观察，不适合做背诵。",
      "9 岁孩子可以用 I can see... 造句，够用就停。",
      "3 岁孩子可以只说颜色或物品，不需要完整句。"
    ]
  }
];

const coachActions = [
  "孩子只说单词怎么办？",
  "孩子觉得英文很尴尬怎么办？",
  "今天时间很短怎么做？"
];

const coachReplies = [
  "先接住单词：Yes, rice. 再补一句 You are eating rice. 不要求孩子重复。",
  "成人先自然说，不要求孩子表演。把英文藏在真实动作里，压力会小很多。",
  "只做一问一答即可。今天完成一句成人引导和一个孩子回应，就算有效。"
];

const iconMap = {
  adultGuides:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"></path><path d="M4 21a8 8 0 0 1 16 0"></path></svg>',
  familyBoosters:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"></path></svg>',
  olderChildResponses:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5"></path><path d="M4 5h10a4 4 0 0 1 0 8H4"></path><path d="M14 13l6 6"></path></svg>',
  youngerChildResponses:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 8h14"></path><path d="M7 16h10"></path></svg>'
};

const groupConfig = [
  ["adultGuides", "成人引导", "谁带孩子都可以用"],
  ["familyBoosters", "家庭互动", "任意家庭成员可选补一句"],
  ["olderChildResponses", "9 岁回应", "完整短句，不强求背诵"],
  ["youngerChildResponses", "3 岁回应", "单词或短短语就够"]
];

let activeSceneId = "dinner";
let activeCoachIndex = 0;
let checkIns = loadCheckIns();
let availableEnglishVoices = [];
let selectedVoiceURI = localStorage.getItem("familyEnglishVoiceURI") || "";
let selectedSpeed = localStorage.getItem("familyEnglishSpeed") || "slow";

const sceneTabs = document.querySelector("#sceneTabs");
const talkMenu = document.querySelector("#talkMenu");
const sceneTitle = document.querySelector("#sceneTitle");
const sceneGoal = document.querySelector("#sceneGoal");
const coachNote = document.querySelector("#coachNote");
const coachActionsEl = document.querySelector("#coachActions");
const progressStrip = document.querySelector("#progressStrip");
const streakCount = document.querySelector("#streakCount");
const todayText = document.querySelector("#todayText");
const playSceneBtn = document.querySelector("#playSceneBtn");
const refreshCoachBtn = document.querySelector("#refreshCoachBtn");
const checkForm = document.querySelector("#checkForm");
const completionState = document.querySelector("#completionState");
const voiceSelect = document.querySelector("#voiceSelect");
const voiceHint = document.querySelector("#voiceHint");
const speedControls = document.querySelector("#speedControls");

function loadCheckIns() {
  try {
    return JSON.parse(localStorage.getItem("familyEnglishCheckIns") || "[]");
  } catch {
    return [];
  }
}

function saveCheckIns() {
  localStorage.setItem("familyEnglishCheckIns", JSON.stringify(checkIns));
}

function getTodayKey(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

function formatToday() {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short"
  });
  todayText.textContent = `${formatter.format(new Date())} · 今日 5 分钟家庭英语`;
}

function currentScene() {
  return scenes.find((scene) => scene.id === activeSceneId) || scenes[0];
}

function renderSceneTabs() {
  sceneTabs.innerHTML = scenes
    .map(
      (scene) => `
        <button class="scene-tab" type="button" data-scene="${scene.id}" aria-selected="${scene.id === activeSceneId}">
          <strong>${scene.label}</strong>
          <span>${scene.short}</span>
        </button>
      `
    )
    .join("");
}

function renderProgress() {
  const today = getTodayKey();
  const recentDays = Array.from({ length: 7 }, (_, index) => {
    const offset = index - 6;
    const key = getTodayKey(offset);
    const done = checkIns.some((item) => item.date === key && item.completed);
    return { key, done, today: key === today };
  });

  progressStrip.innerHTML = recentDays
    .map((day) => {
      const date = new Date(day.key);
      const label = `${date.getMonth() + 1}/${date.getDate()}`;
      const stateText = day.done ? "完成" : day.today ? "今日" : "待用";
      return `
        <div class="day-mark ${day.done ? "done" : ""} ${day.today ? "today" : ""}">
          <span>${label}</span>
          <strong>${stateText}</strong>
        </div>
      `;
    })
    .join("");

  const doneCount = recentDays.filter((day) => day.done).length;
  streakCount.textContent = `${doneCount}/7`;

  const todayDone = checkIns.some((item) => item.date === today && item.sceneId === activeSceneId && item.completed);
  completionState.textContent = todayDone ? "已完成" : "未完成";
  completionState.style.color = todayDone ? "var(--green-dark)" : "var(--coral)";
}

function playIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z"></path>
    </svg>
  `;
}

function renderLine(line, groupKey, index) {
  return `
    <div class="line-row">
      <button class="play-line" type="button" data-text="${escapeAttr(line.en)}" aria-label="播放 ${escapeAttr(line.en)}">
        ${playIcon()}
      </button>
      <div>
        <p class="english">${line.en}</p>
        <p class="translation">${line.zh}</p>
        ${line.tip ? `<p class="tip">${line.tip}</p>` : ""}
      </div>
    </div>
  `;
}

function renderTalkMenu() {
  const scene = currentScene();
  talkMenu.innerHTML = groupConfig
    .map(([key, title, subtitle]) => {
      const lines = scene[key] || [];
      return `
        <section class="line-group" aria-labelledby="${key}-title">
          <div class="group-title">
            <span class="group-icon">${iconMap[key]}</span>
            <div>
              <h3 id="${key}-title">${title}</h3>
              <span>${subtitle}</span>
            </div>
          </div>
          <div class="line-list">
            ${lines.map((line, index) => renderLine(line, key, index)).join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderCoach() {
  const scene = currentScene();
  const sceneNote = scene.coachNotes[activeCoachIndex % scene.coachNotes.length];
  coachNote.textContent = sceneNote;

  coachActionsEl.innerHTML = coachActions
    .map(
      (label, index) => `
        <button class="coach-action ${index === activeCoachIndex ? "active" : ""}" type="button" data-coach="${index}">
          ${label}
          ${index === activeCoachIndex ? `<br><span>${coachReplies[index]}</span>` : ""}
        </button>
      `
    )
    .join("");
}

function renderTask() {
  const scene = currentScene();
  sceneTitle.textContent = scene.label;
  sceneGoal.textContent = scene.goal;
  renderSceneTabs();
  renderProgress();
  renderTalkMenu();
  renderCoach();
}

function voiceScore(voice) {
  const name = voice.name.toLowerCase();
  let score = 0;

  if (/^en[-_]?us/i.test(voice.lang)) score += 40;
  if (/^en[-_]?gb/i.test(voice.lang)) score += 30;
  if (/samantha|ava|allison|susan|karen|moira|serena|victoria/.test(name)) score += 50;
  if (/jenny|aria|natural|premium|enhanced/.test(name)) score += 40;
  if (/google us english|google uk english/.test(name)) score += 35;
  if (/daniel|alex/.test(name)) score += 18;
  if (/compact|default|ting-ting|mei-jia|sin-ji/.test(name)) score -= 40;

  return score;
}

function loadVoices() {
  if (!("speechSynthesis" in window)) {
    voiceSelect.innerHTML = '<option value="">当前浏览器不支持播放</option>';
    voiceSelect.disabled = true;
    voiceHint.textContent = "当前浏览器不支持 Web Speech，正式版建议接入云端 TTS。";
    return;
  }

  availableEnglishVoices = window.speechSynthesis
    .getVoices()
    .filter((voice) => /^en[-_]/i.test(voice.lang))
    .sort((a, b) => voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name));

  if (!availableEnglishVoices.length) {
    voiceSelect.innerHTML = '<option value="">没有检测到英文声线</option>';
    voiceSelect.disabled = true;
    voiceHint.textContent = "没有检测到英文声线。可以先试系统设置里的英文语音，正式版建议接入 TTS。";
    return;
  }

  const selectedStillExists = availableEnglishVoices.some((voice) => voice.voiceURI === selectedVoiceURI);
  if (!selectedStillExists) {
    selectedVoiceURI = availableEnglishVoices[0].voiceURI;
    localStorage.setItem("familyEnglishVoiceURI", selectedVoiceURI);
  }

  voiceSelect.disabled = false;
  voiceSelect.innerHTML = availableEnglishVoices
    .map((voice, index) => {
      const recommended = index === 0 ? " · 推荐" : "";
      const selected = voice.voiceURI === selectedVoiceURI ? "selected" : "";
      return `<option value="${escapeAttr(voice.voiceURI)}" ${selected}>${voice.name} (${voice.lang})${recommended}</option>`;
    })
    .join("");

  const current = availableEnglishVoices.find((voice) => voice.voiceURI === selectedVoiceURI);
  voiceHint.textContent = current
    ? `当前使用：${current.name}。如果还是怪，换一个英文声线试试；正式版建议用稳定 TTS。`
    : "请选择一个英文声线。";
}

function renderSpeedControls() {
  speedControls.querySelectorAll("[data-speed]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.speed === selectedSpeed));
  });
}

function speak(text, button) {
  if (!("speechSynthesis" in window)) {
    alert("当前浏览器不支持语音播放。");
    return;
  }

  if (!availableEnglishVoices.length) {
    loadVoices();
  }

  window.speechSynthesis.cancel();
  document.querySelectorAll(".play-line.playing, .icon-button.playing").forEach((item) => item.classList.remove("playing"));

  const utterance = new SpeechSynthesisUtterance(text);
  const selectedVoice = availableEnglishVoices.find((voice) => voice.voiceURI === selectedVoiceURI) || availableEnglishVoices[0];
  const rateMap = {
    slow: 0.72,
    normal: 0.88,
    fast125: 1.25,
    fast150: 1.5
  };

  if (selectedVoice) {
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;
  } else {
    utterance.lang = "en-US";
  }

  utterance.rate = rateMap[selectedSpeed] || rateMap.slow;
  utterance.pitch = 1;

  if (button) {
    button.classList.add("playing");
    utterance.onend = () => button.classList.remove("playing");
    utterance.onerror = () => button.classList.remove("playing");
  }

  window.speechSynthesis.speak(utterance);
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

sceneTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-scene]");
  if (!button) return;
  activeSceneId = button.dataset.scene;
  activeCoachIndex = 0;
  renderTask();
});

talkMenu.addEventListener("click", (event) => {
  const button = event.target.closest("[data-text]");
  if (!button) return;
  speak(button.dataset.text, button);
});

coachActionsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-coach]");
  if (!button) return;
  activeCoachIndex = Number(button.dataset.coach);
  renderCoach();
});

refreshCoachBtn.addEventListener("click", () => {
  activeCoachIndex = (activeCoachIndex + 1) % coachActions.length;
  renderCoach();
});

voiceSelect.addEventListener("change", () => {
  selectedVoiceURI = voiceSelect.value;
  localStorage.setItem("familyEnglishVoiceURI", selectedVoiceURI);
  loadVoices();
});

speedControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-speed]");
  if (!button) return;
  selectedSpeed = button.dataset.speed;
  localStorage.setItem("familyEnglishSpeed", selectedSpeed);
  renderSpeedControls();
});

playSceneBtn.addEventListener("click", () => {
  speak(currentScene().focusLine, playSceneBtn);
});

checkForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(checkForm);
  const today = getTodayKey();
  const entry = {
    date: today,
    sceneId: activeSceneId,
    completed: true,
    olderChildMood: formData.get("olderMood") || "not_recorded",
    youngerChildMood: formData.get("youngerMood") || "not_recorded",
    adultNote: formData.get("adultNote") || ""
  };

  checkIns = checkIns.filter((item) => !(item.date === today && item.sceneId === activeSceneId));
  checkIns.push(entry);
  saveCheckIns();
  renderProgress();
  completionState.textContent = "已完成";
});

formatToday();
renderSpeedControls();
loadVoices();
if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
  window.setTimeout(loadVoices, 300);
}
renderTask();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch((error) => {
      console.warn("Service worker registration failed:", error);
    });
  });
}
