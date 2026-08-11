import { episodes } from "./content/week-01.mjs";
import {
  addCalibrationResult,
  getNextEpisode,
  markEpisodeComplete,
  readCompletedIds,
  readPlaybackPosition
} from "./state.mjs";

const STORAGE = Object.freeze({
  completed: "family-language-v2-completed",
  playback: "family-language-v2-playback",
  calibration: "family-language-v2-calibration"
});

const $ = (id) => document.getElementById(id);
const homeView = $("homeView");
const playerView = $("playerView");
const audio = $("episodeAudio");
const todayTitle = $("todayTitle");
const todayOrder = $("todayOrder");
const todayHook = $("todayHook");
const playerTitle = $("playerTitle");
const playerOrder = $("playerOrder");
const playerTime = $("playerTime");
const episodeList = $("episodeList");
const completionCount = $("completionCount");
const completionCard = $("completionCard");
const togglePlaybackButton = $("togglePlaybackButton");
const toggleIcon = $("toggleIcon");
const toggleLabel = $("toggleLabel");
const progressFill = $("progressFill");
const elapsedTime = $("elapsedTime");
const remainingTime = $("remainingTime");
const hintText = $("hintText");
const showHintButton = $("showHintButton");
const calibrationActions = $("calibrationActions");
const calibrationSaveButton = $("calibrationSaveButton");
const calibrationNote = $("calibrationNote");
const audioDownloadList = $("audioDownloadList");

let completedIds = readCompletedIds(readStorage(STORAGE.completed));
let selectedEpisode = getNextEpisode(episodes, completedIds) ?? episodes.at(-1) ?? null;
let restoringPosition = false;
let lastPlaybackSaveAt = 0;
let selectedCalibrationEpisodeId = null;
let calibrationDraft = null;

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The player remains usable when the browser blocks local storage.
  }
}

function readCalibrationEntries() {
  try {
    const parsed = JSON.parse(readStorage(STORAGE.calibration));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatTime(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";
  const seconds = Math.floor(totalSeconds);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function currentDuration() {
  return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
}

function savePlaybackPosition(force = false) {
  if (!selectedEpisode || audio.ended || audio.currentTime <= 0) return;
  const now = Date.now();
  if (!force && now - lastPlaybackSaveAt < 1000) return;
  writeStorage(STORAGE.playback, JSON.stringify({ episodeId: selectedEpisode.id, seconds: audio.currentTime }));
  lastPlaybackSaveAt = now;
}

function updateProgress() {
  const duration = currentDuration();
  const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  progressFill.style.width = duration ? `${Math.min(100, (current / duration) * 100)}%` : "0%";
  elapsedTime.textContent = formatTime(current);
  remainingTime.textContent = duration ? `剩余 ${formatTime(Math.max(0, duration - current))}` : selectedEpisode?.durationLabel ?? "约 15 分钟";
}

function updatePlaybackButton() {
  const isPlaying = !audio.paused && !audio.ended;
  toggleIcon.textContent = isPlaying ? "Ⅱ" : "▶";
  toggleLabel.textContent = isPlaying ? "暂停" : "播放这一集";
}

function updateTodayCard() {
  const nextEpisode = getNextEpisode(episodes, completedIds);
  const displayEpisode = nextEpisode ?? selectedEpisode ?? episodes.at(-1);
  if (!displayEpisode) return;

  todayOrder.textContent = nextEpisode ? `第 ${displayEpisode.order} 集` : "本周已听完";
  todayTitle.textContent = nextEpisode ? displayEpisode.title : "这一周听完了";
  todayHook.textContent = nextEpisode ? displayEpisode.hook : "从下面选一集，重听喜欢的谜案、笑点和答案吧。";
  $("startTodayButton").lastChild.textContent = nextEpisode ? "在 iPad 播放这一集" : "重听这一集";
  completionCard.hidden = Boolean(nextEpisode);
}

function renderEpisodeList() {
  episodeList.replaceChildren();
  episodes.forEach((episode) => {
    const completed = completedIds.includes(episode.id);
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = `episode-button${episode.id === selectedEpisode?.id ? " is-selected" : ""}${completed ? " is-complete" : ""}`;
    button.setAttribute("aria-label", `第 ${episode.order} 集：${episode.title}${completed ? "，已完成" : ""}`);
    const title = document.createElement("span");
    title.className = "episode-title";
    title.textContent = episode.title;
    const status = document.createElement("span");
    status.className = `episode-status${completed ? " complete" : ""}`;
    status.textContent = completed ? "已听完 ✓" : episode.durationLabel;
    button.append(title, status);
    button.addEventListener("click", () => openEpisode(episode, false));
    item.append(button);
    episodeList.append(item);
  });
  completionCount.textContent = `${completedIds.length} / ${episodes.length}`;
}

function renderAudioDownloads() {
  audioDownloadList.replaceChildren();
  episodes.forEach((episode) => {
    const weekday = `周${"一二三四五六日"[episode.order - 1]}`;
    const link = document.createElement("a");
    link.href = episode.audioSrc;
    link.download = `${String(episode.order).padStart(2, "0")}-${weekday}-${episode.title}.mp3`;
    link.textContent = `${weekday} · ${episode.title}`;
    audioDownloadList.append(link);
  });
}

function renderCalibration() {
  calibrationActions.replaceChildren();
  const calibrationEpisodes = episodes.slice(0, 3);
  const entries = readCalibrationEntries();
  const completedCalibrationEpisodes = calibrationEpisodes.filter((episode) => completedIds.includes(episode.id));
  $("calibrationEpisodes").replaceChildren();
  if (completedCalibrationEpisodes.length === 0) {
    calibrationNote.textContent = "先听完今天这一集，结束后再记下最接近的一项。";
    calibrationSaveButton.hidden = true;
    return;
  }
  calibrationSaveButton.hidden = false;
  if (!completedCalibrationEpisodes.some((episode) => episode.id === selectedCalibrationEpisodeId)) {
    selectedCalibrationEpisodeId = completedCalibrationEpisodes[0].id;
    calibrationDraft = null;
  }

  completedCalibrationEpisodes.forEach((episode) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `calibration-episode${episode.id === selectedCalibrationEpisodeId ? " is-selected" : ""}`;
    button.textContent = `第 ${episode.order} 集`;
    button.addEventListener("click", () => {
      selectedCalibrationEpisodeId = episode.id;
      calibrationDraft = null;
      renderCalibration();
    });
    $("calibrationEpisodes").append(button);
  });

  const calibrationEpisode = completedCalibrationEpisodes.find((episode) => episode.id === selectedCalibrationEpisodeId);
  const latest = entries.find((entry) => entry?.episodeId === calibrationEpisode.id);
  if (!calibrationDraft || calibrationDraft.episodeId !== calibrationEpisode.id) {
    calibrationDraft = {
      episodeId: calibrationEpisode.id,
      recalledSomething: typeof latest?.recalledSomething === "boolean" ? latest.recalledSomething : null,
      wantsMore: typeof latest?.wantsMore === "boolean" ? latest.wantsMore : null,
    };
  }

  [
    ["recalledSomething", "她能说出至少一个人物、线索或笑点吗？", [[true, "能说出"], [false, "说不出"]]],
    ["wantsMore", "她还愿意继续听下一集吗？", [[true, "愿意"], [false, "不愿意"]]],
  ].forEach(([key, question, choices]) => {
    const group = document.createElement("div");
    group.className = "calibration-question";
    const label = document.createElement("p");
    label.textContent = question;
    const controls = document.createElement("div");
    controls.className = "calibration-choice";
    choices.forEach(([value, text]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.className = calibrationDraft[key] === value ? "is-selected" : "";
      button.setAttribute("aria-pressed", String(calibrationDraft[key] === value));
      button.addEventListener("click", () => {
        calibrationDraft = { ...calibrationDraft, [key]: value };
        renderCalibration();
      });
      controls.append(button);
    });
    group.append(label, controls);
    calibrationActions.append(group);
  });
  calibrationSaveButton.disabled = typeof calibrationDraft.recalledSomething !== "boolean" || typeof calibrationDraft.wantsMore !== "boolean";
  calibrationNote.textContent = latest
    ? `第 ${calibrationEpisode.order} 集已记录；可直接改选后重新保存。`
    : "两项都选好后再保存。";
}

function renderHome() {
  updateTodayCard();
  renderEpisodeList();
  renderAudioDownloads();
  renderCalibration();
}

function switchView(view) {
  const showingPlayer = view === "player";
  homeView.hidden = showingPlayer;
  playerView.hidden = !showingPlayer;
  window.scrollTo(0, 0);
}

function loadSelectedAudio() {
  if (!selectedEpisode) return;
  audio.pause();
  audio.removeAttribute("src");
  audio.src = selectedEpisode.audioSrc;
  audio.load();
  restoringPosition = true;
  playerTitle.textContent = selectedEpisode.title;
  playerOrder.textContent = `第 ${selectedEpisode.order} 集`;
  playerTime.textContent = selectedEpisode.durationLabel;
  hintText.textContent = selectedEpisode.hint;
  hintText.hidden = true;
  showHintButton.hidden = false;
  progressFill.style.width = "0%";
  elapsedTime.textContent = "0:00";
  remainingTime.textContent = selectedEpisode.durationLabel;
  updatePlaybackButton();
}

function openEpisode(episode, shouldPlay) {
  selectedEpisode = episode;
  renderHome();
  switchView("player");
  loadSelectedAudio();
  if (shouldPlay) {
    // This is only called from an explicit user click; there is never automatic playback.
    audio.play().catch(() => {
      toggleLabel.textContent = "点一下开始播放";
    });
  }
}

function markCurrentEpisodeComplete() {
  if (!selectedEpisode) return;
  completedIds = markEpisodeComplete(completedIds, selectedEpisode.id);
  writeStorage(STORAGE.completed, JSON.stringify(completedIds));
  writeStorage(STORAGE.playback, JSON.stringify({ episodeId: selectedEpisode.id, seconds: 0 }));
  renderHome();
}

$("startTodayButton").addEventListener("click", () => openEpisode(getNextEpisode(episodes, completedIds) ?? selectedEpisode, true));
$("backToHomeButton").addEventListener("click", () => {
  savePlaybackPosition(true);
  audio.pause();
  switchView("home");
});
togglePlaybackButton.addEventListener("click", () => {
  if (audio.paused || audio.ended) {
    audio.play().catch(() => { toggleLabel.textContent = "点一下开始播放"; });
  } else {
    audio.pause();
  }
});
showHintButton.addEventListener("click", () => {
  const isHidden = hintText.hidden;
  hintText.hidden = !isHidden;
  showHintButton.textContent = isHidden ? "收起提示" : "没听懂，看一句提示";
});
calibrationSaveButton.addEventListener("click", () => {
  if (!calibrationDraft || typeof calibrationDraft.recalledSomething !== "boolean" || typeof calibrationDraft.wantsMore !== "boolean") return;
  const updated = addCalibrationResult(
    readCalibrationEntries(),
    calibrationDraft.episodeId,
    calibrationDraft,
    new Date().toISOString(),
  );
  writeStorage(STORAGE.calibration, JSON.stringify(updated));
  calibrationNote.textContent = "已保存。之后可选回这一集修改。";
});
audio.addEventListener("loadedmetadata", () => {
  if (restoringPosition && selectedEpisode) {
    audio.currentTime = readPlaybackPosition(readStorage(STORAGE.playback), selectedEpisode.id, currentDuration());
    restoringPosition = false;
  }
  updateProgress();
});
audio.addEventListener("timeupdate", () => { updateProgress(); savePlaybackPosition(); });
audio.addEventListener("play", updatePlaybackButton);
audio.addEventListener("pause", updatePlaybackButton);
audio.addEventListener("ended", () => { updateProgress(); updatePlaybackButton(); markCurrentEpisodeComplete(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") savePlaybackPosition(true); });
window.addEventListener("beforeunload", () => savePlaybackPosition(true));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

renderHome();
