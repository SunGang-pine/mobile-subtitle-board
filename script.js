const elements = {
  stage: document.querySelector("#stage"),
  ticker: document.querySelector("#ticker"),
  subtitleText: document.querySelector("#subtitleText"),
  countdown: document.querySelector("#countdown"),
  stageHint: document.querySelector("#stageHint"),
  orientationHint: document.querySelector("#orientationHint"),
  messageInput: document.querySelector("#messageInput"),
  sceneSelect: document.querySelector("#sceneSelect"),
  applySceneButton: document.querySelector("#applySceneButton"),
  templateSelect: document.querySelector("#templateSelect"),
  applyTemplateButton: document.querySelector("#applyTemplateButton"),
  savePhraseButton: document.querySelector("#savePhraseButton"),
  clearPhrasesButton: document.querySelector("#clearPhrasesButton"),
  phraseList: document.querySelector("#phraseList"),
  addQueueButton: document.querySelector("#addQueueButton"),
  clearQueueButton: document.querySelector("#clearQueueButton"),
  queueList: document.querySelector("#queueList"),
  presetSelect: document.querySelector("#presetSelect"),
  modeSelect: document.querySelector("#modeSelect"),
  directionSelect: document.querySelector("#directionSelect"),
  fontSelect: document.querySelector("#fontSelect"),
  effectSelect: document.querySelector("#effectSelect"),
  weightSelect: document.querySelector("#weightSelect"),
  countdownSelect: document.querySelector("#countdownSelect"),
  positionSelect: document.querySelector("#positionSelect"),
  alignSelect: document.querySelector("#alignSelect"),
  sizeInput: document.querySelector("#sizeInput"),
  sizeOutput: document.querySelector("#sizeOutput"),
  speedInput: document.querySelector("#speedInput"),
  speedOutput: document.querySelector("#speedOutput"),
  spacingInput: document.querySelector("#spacingInput"),
  spacingOutput: document.querySelector("#spacingOutput"),
  textColorInput: document.querySelector("#textColorInput"),
  backgroundColorInput: document.querySelector("#backgroundColorInput"),
  mirrorInput: document.querySelector("#mirrorInput"),
  wakeLockInput: document.querySelector("#wakeLockInput"),
  autoNextInput: document.querySelector("#autoNextInput"),
  quickStartButton: document.querySelector("#quickStartButton"),
  playButton: document.querySelector("#playButton"),
  pauseButton: document.querySelector("#pauseButton"),
  resetButton: document.querySelector("#resetButton"),
  previousQueueButton: document.querySelector("#previousQueueButton"),
  nextQueueButton: document.querySelector("#nextQueueButton"),
  hideControlsButton: document.querySelector("#hideControlsButton"),
  helpButton: document.querySelector("#helpButton"),
  helpDialog: document.querySelector("#helpDialog"),
  closeHelpButton: document.querySelector("#closeHelpButton"),
  resetSettingsButton: document.querySelector("#resetSettingsButton"),
  copyShareButton: document.querySelector("#copyShareButton"),
  exportButton: document.querySelector("#exportButton"),
  importButton: document.querySelector("#importButton"),
  importFileInput: document.querySelector("#importFileInput"),
  fullscreenButton: document.querySelector("#fullscreenButton"),
};

const storageKey = "mobile-subtitle-board-settings";
const phrasesStorageKey = "mobile-subtitle-board-phrases";
const queueStorageKey = "mobile-subtitle-board-queue";
const defaultPhrases = ["欢迎光临", "我在这里", "生日快乐", "加油！", "请看这里"];
const quickStartQueue = ["我在这里", "欢迎光临", "请看这里"];
const defaultScene = "pickup";
const defaultSettings = {
  preset: "cleanDark",
  mode: "scroll",
  direction: "rightToLeft",
  font: "system",
  effect: "clean",
  weight: "900",
  countdown: "0",
  position: "center",
  align: "center",
  size: 96,
  speed: 90,
  spacing: 0,
  textColor: "#f4f0e8",
  backgroundColor: "#050505",
  mirror: false,
  wakeLock: false,
  autoNext: false,
};
const contentTemplates = {
  pickup: "我在出口等你",
  concert: "今天你最闪亮！",
  live: "点关注不迷路",
  shop: "今日特惠，欢迎进店",
  quiet: "请保持安静，谢谢配合",
  help: "请帮我联系工作人员",
};

const scenePresets = {
  pickup: {
    label: "接人",
    queue: ["我在出口等你", "看这里", "电话联系我"],
    settings: {
      ...defaultSettings,
      preset: "warmPickup",
      mode: "static",
      textColor: "#16130c",
      backgroundColor: "#fff7e3",
      effect: "clean",
      size: 112,
      speed: 90,
    },
  },
  concert: {
    label: "应援",
    queue: ["今天你最闪亮！", "我们一直都在", "加油！"],
    settings: {
      ...defaultSettings,
      preset: "concert",
      mode: "scroll",
      textColor: "#f9f871",
      backgroundColor: "#050505",
      effect: "glow",
      size: 116,
      speed: 118,
      spacing: 3,
    },
  },
  live: {
    label: "直播",
    queue: ["点关注不迷路", "欢迎来到直播间", "喜欢记得点个赞"],
    settings: {
      ...defaultSettings,
      preset: "blue",
      mode: "scroll",
      textColor: "#f7fbff",
      backgroundColor: "#063e8a",
      effect: "outline",
      size: 106,
      speed: 98,
      autoNext: true,
    },
  },
  shop: {
    label: "门店",
    queue: ["今日特惠，欢迎进店", "新品上架", "买二送一"],
    settings: {
      ...defaultSettings,
      preset: "shop",
      mode: "blink",
      textColor: "#ff3b30",
      backgroundColor: "#fff4d7",
      effect: "outline",
      size: 104,
      speed: 90,
      spacing: 2,
    },
  },
};

const fontMap = {
  system: '"Microsoft YaHei", "PingFang SC", system-ui, sans-serif',
  song: '"SimSun", "Songti SC", serif',
  mono: '"Cascadia Mono", "Consolas", monospace',
  serif: '"Times New Roman", "Noto Serif SC", serif',
};

const presets = {
  cleanDark: {
    textColor: "#f4f0e8",
    backgroundColor: "#050505",
    effect: "clean",
    font: "system",
    weight: "900",
    size: 112,
    spacing: 0,
  },
  warmPickup: {
    textColor: "#16130c",
    backgroundColor: "#fff7e3",
    effect: "clean",
    font: "system",
    weight: "900",
    size: 106,
    spacing: 1,
  },
  concert: {
    textColor: "#f9f871",
    backgroundColor: "#050505",
    effect: "glow",
    font: "system",
    weight: "900",
    size: 112,
    spacing: 3,
  },
  shop: {
    textColor: "#ff3b30",
    backgroundColor: "#fff4d7",
    effect: "outline",
    font: "song",
    weight: "900",
    size: 102,
    spacing: 2,
  },
  matrix: {
    textColor: "#63ff7a",
    backgroundColor: "#031208",
    effect: "glow",
    font: "mono",
    weight: "700",
    size: 100,
    spacing: 3,
  },
  blue: {
    textColor: "#f7fbff",
    backgroundColor: "#063e8a",
    effect: "outline",
    font: "system",
    weight: "900",
    size: 108,
    spacing: 1,
  },
  alert: {
    textColor: "#ffffff",
    backgroundColor: "#c90000",
    effect: "clean",
    font: "system",
    weight: "900",
    size: 116,
    spacing: 0,
  },
};

let animationFrame = 0;
let lastTimestamp = 0;
let position = 0;
let isPlaying = true;
let wakeLock = null;
let countdownTimer = 0;
let phrases = [];
let queue = [];
let activeQueueIndex = -1;
let touchStart = null;
let stageHintTimer = 0;

function getSettings() {
  return {
    message: elements.messageInput.value.trim() || " ",
    preset: elements.presetSelect.value,
    mode: elements.modeSelect.value,
    direction: elements.directionSelect.value,
    font: elements.fontSelect.value,
    effect: elements.effectSelect.value,
    weight: elements.weightSelect.value,
    countdown: elements.countdownSelect.value,
    position: elements.positionSelect.value,
    align: elements.alignSelect.value,
    size: Number(elements.sizeInput.value),
    speed: Number(elements.speedInput.value),
    spacing: Number(elements.spacingInput.value),
    textColor: elements.textColorInput.value,
    backgroundColor: elements.backgroundColorInput.value,
    mirror: elements.mirrorInput.checked,
    wakeLock: elements.wakeLockInput.checked,
    autoNext: elements.autoNextInput.checked,
  };
}

function saveSettings() {
  localStorage.setItem(storageKey, JSON.stringify(getSettings()));
}

function setCheckboxValue(input, value) {
  input.checked = value === true;
}

function setSettings(settings = {}) {
  elements.messageInput.value = settings.message ?? elements.messageInput.value;
  elements.presetSelect.value = settings.preset ?? elements.presetSelect.value;
  elements.modeSelect.value = settings.mode ?? elements.modeSelect.value;
  elements.directionSelect.value = settings.direction ?? elements.directionSelect.value;
  elements.fontSelect.value = settings.font ?? elements.fontSelect.value;
  elements.effectSelect.value = settings.effect ?? elements.effectSelect.value;
  elements.weightSelect.value = settings.weight ?? elements.weightSelect.value;
  elements.countdownSelect.value = settings.countdown ?? elements.countdownSelect.value;
  elements.positionSelect.value = settings.position ?? elements.positionSelect.value;
  elements.alignSelect.value = settings.align ?? elements.alignSelect.value;
  elements.sizeInput.value = settings.size ?? elements.sizeInput.value;
  elements.speedInput.value = settings.speed ?? elements.speedInput.value;
  elements.spacingInput.value = settings.spacing ?? elements.spacingInput.value;
  elements.textColorInput.value = settings.textColor ?? elements.textColorInput.value;
  elements.backgroundColorInput.value = settings.backgroundColor ?? elements.backgroundColorInput.value;
  if ("mirror" in settings) {
    setCheckboxValue(elements.mirrorInput, settings.mirror);
  }
  if ("wakeLock" in settings) {
    setCheckboxValue(elements.wakeLockInput, settings.wakeLock);
  }
  if ("autoNext" in settings) {
    setCheckboxValue(elements.autoNextInput, settings.autoNext);
  }
}

function loadSettings() {
  const saved = localStorage.getItem(storageKey);

  if (!saved) {
    return;
  }

  try {
    setSettings(JSON.parse(saved));
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function loadArrayStorage(key, fallback) {
  const saved = localStorage.getItem(key);

  if (!saved) {
    return [...fallback];
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter(Boolean).slice(0, 30) : [...fallback];
  } catch {
    return [...fallback];
  }
}

function loadPhrases() {
  phrases = loadArrayStorage(phrasesStorageKey, defaultPhrases).slice(0, 12);
}

function savePhrases() {
  localStorage.setItem(phrasesStorageKey, JSON.stringify(phrases));
}

function loadQueue() {
  queue = loadArrayStorage(queueStorageKey, []);
  activeQueueIndex = queue.length ? 0 : -1;
}

function saveQueue() {
  localStorage.setItem(queueStorageKey, JSON.stringify(queue));
}

function getProjectData() {
  return {
    version: 2,
    settings: getSettings(),
    phrases,
    queue,
    activeQueueIndex,
  };
}

function applyProjectData(data) {
  if (!data || typeof data !== "object") {
    return;
  }

  setSettings(data.settings || {});

  if (Array.isArray(data.phrases)) {
    phrases = data.phrases.filter(Boolean).slice(0, 12);
    savePhrases();
    renderPhrases();
  }

  if (Array.isArray(data.queue)) {
    queue = data.queue.filter(Boolean).slice(0, 30);
    activeQueueIndex = Math.min(Math.max(Number(data.activeQueueIndex) || 0, 0), queue.length - 1);
    if (!queue.length) {
      activeQueueIndex = -1;
    }
    saveQueue();
    renderQueue();
  }

  applySettings();
}

function readSharedConfig() {
  const marker = "#board=";

  if (!location.hash.startsWith(marker)) {
    return;
  }

  try {
    const payload = decodeURIComponent(location.hash.slice(marker.length));
    const json = decodeURIComponent(escape(atob(payload)));
    applyProjectData(JSON.parse(json));
  } catch {
    location.hash = "";
  }
}

function encodeShareData() {
  const json = JSON.stringify(getProjectData());
  return btoa(unescape(encodeURIComponent(json)));
}

function setButtonFeedback(button, label) {
  const original = button.textContent;
  button.textContent = label;
  setTimeout(() => {
    button.textContent = original;
  }, 1200);
}

function renderPhrases() {
  elements.phraseList.replaceChildren();

  if (!phrases.length) {
    const empty = document.createElement("button");
    empty.className = "phrase-chip empty";
    empty.type = "button";
    empty.textContent = "暂无常用字幕";
    empty.disabled = true;
    elements.phraseList.append(empty);
    return;
  }

  phrases.forEach((phrase) => {
    const chip = document.createElement("button");
    chip.className = "phrase-chip";
    chip.type = "button";
    chip.textContent = phrase;
    chip.title = phrase;
    chip.addEventListener("click", () => {
      elements.messageInput.value = phrase;
      activeQueueIndex = -1;
      applySettings();
      resetPosition();
    });
    elements.phraseList.append(chip);
  });
}

function renderQueue() {
  elements.queueList.replaceChildren();

  if (!queue.length) {
    const empty = document.createElement("div");
    empty.className = "queue-card empty";
    empty.textContent = "队列为空";
    elements.queueList.append(empty);
    return;
  }

  queue.forEach((message, index) => {
    const item = document.createElement("div");
    item.className = `queue-card ${index === activeQueueIndex ? "active" : ""}`;

    const selectButton = document.createElement("button");
    selectButton.className = "queue-select";
    selectButton.type = "button";
    selectButton.textContent = `${index + 1}. ${message}`;
    selectButton.title = message;
    selectButton.addEventListener("click", () => selectQueueIndex(index));

    const tools = document.createElement("div");
    tools.className = "queue-tools";

    const upButton = document.createElement("button");
    upButton.className = "icon-button";
    upButton.type = "button";
    upButton.textContent = "上";
    upButton.title = "上移";
    upButton.disabled = index === 0;
    upButton.addEventListener("click", () => reorderQueueItem(index, -1));

    const downButton = document.createElement("button");
    downButton.className = "icon-button";
    downButton.type = "button";
    downButton.textContent = "下";
    downButton.title = "下移";
    downButton.disabled = index === queue.length - 1;
    downButton.addEventListener("click", () => reorderQueueItem(index, 1));

    const deleteButton = document.createElement("button");
    deleteButton.className = "icon-button";
    deleteButton.type = "button";
    deleteButton.textContent = "删";
    deleteButton.title = "删除";
    deleteButton.addEventListener("click", () => removeQueueItem(index));

    tools.append(upButton, downButton, deleteButton);
    item.append(selectButton, tools);
    elements.queueList.append(item);
  });
}

function saveCurrentPhrase() {
  const phrase = elements.messageInput.value.trim();

  if (!phrase) {
    return;
  }

  phrases = [phrase, ...phrases.filter((item) => item !== phrase)].slice(0, 12);
  savePhrases();
  renderPhrases();
}

function applyContentTemplate() {
  const template = contentTemplates[elements.templateSelect.value];

  if (!template) {
    return;
  }

  elements.messageInput.value = template;
  activeQueueIndex = -1;
  applySettings();
  resetPosition();
}

function applyScenePreset() {
  const scene = scenePresets[elements.sceneSelect.value];

  if (!scene) {
    return;
  }

  queue = [...scene.queue];
  activeQueueIndex = 0;
  elements.messageInput.value = queue[0];
  setSettings({
    ...scene.settings,
    message: queue[0],
  });
  saveQueue();
  renderQueue();
  applySettings();
  resetPosition();
  showStageHint(`${scene.label}方案已套用：可直接进入演示模式。`);
}

function addCurrentToQueue() {
  const message = elements.messageInput.value.trim();

  if (!message) {
    return;
  }

  queue.push(message);
  activeQueueIndex = queue.length - 1;
  saveQueue();
  renderQueue();
}

function selectQueueIndex(index) {
  if (!queue.length) {
    return;
  }

  activeQueueIndex = (index + queue.length) % queue.length;
  elements.messageInput.value = queue[activeQueueIndex];
  saveQueue();
  renderQueue();
  applySettings();
  resetPosition();
}

function moveQueue(step) {
  if (!queue.length) {
    return;
  }

  const nextIndex = activeQueueIndex === -1 ? 0 : activeQueueIndex + step;
  selectQueueIndex(nextIndex);
}

function reorderQueueItem(index, direction) {
  const targetIndex = index + direction;

  if (targetIndex < 0 || targetIndex >= queue.length) {
    return;
  }

  [queue[index], queue[targetIndex]] = [queue[targetIndex], queue[index]];

  if (activeQueueIndex === index) {
    activeQueueIndex = targetIndex;
  } else if (activeQueueIndex === targetIndex) {
    activeQueueIndex = index;
  }

  saveQueue();
  renderQueue();
}

function removeQueueItem(index) {
  const removedActiveItem = index === activeQueueIndex;

  queue.splice(index, 1);

  if (!queue.length) {
    activeQueueIndex = -1;
  } else if (activeQueueIndex > index) {
    activeQueueIndex -= 1;
  } else if (activeQueueIndex >= queue.length) {
    activeQueueIndex = queue.length - 1;
  }

  if (removedActiveItem && activeQueueIndex !== -1) {
    elements.messageInput.value = queue[activeQueueIndex];
    applySettings();
    resetPosition();
  }

  saveQueue();
  renderQueue();
}

function getStageYPercent() {
  const map = {
    top: 26,
    center: 50,
    bottom: 74,
  };

  return map[elements.positionSelect.value] || 50;
}

function getHorizontalDirection() {
  return elements.directionSelect.value === "leftToRight" ? "leftToRight" : "rightToLeft";
}

function getVerticalDirection() {
  return elements.directionSelect.value === "topToBottom" ? "topToBottom" : "bottomToTop";
}

function getMirrorScale() {
  return elements.mirrorInput.checked ? " scaleX(-1)" : "";
}

function getVisibleStartPosition(containerSize, contentSize) {
  if (contentSize >= containerSize) {
    return Math.round(containerSize * 0.08);
  }

  return Math.round((containerSize - contentSize) / 2);
}

function setTickerPosition(nextPosition) {
  const mode = elements.modeSelect.value;

  position = nextPosition;

  if (mode === "vertical") {
    elements.ticker.style.transform = `translate3d(-50%, ${position}px, 0)${getMirrorScale()}`;
    return;
  }

  elements.ticker.style.transform = `translate3d(${position}px, -${getStageYPercent()}%, 0)${getMirrorScale()}`;
}

function resetPosition() {
  const mode = elements.modeSelect.value;

  if (mode === "static" || mode === "blink") {
    elements.ticker.style.transform = `translate3d(0, -${getStageYPercent()}%, 0)${getMirrorScale()}`;
    return;
  }

  if (mode === "vertical") {
    const stageHeight = elements.stage.clientHeight;
    const textHeight = elements.ticker.scrollHeight;
    setTickerPosition(getVisibleStartPosition(stageHeight, textHeight));
    return;
  }

  const stageWidth = elements.stage.clientWidth;
  const textWidth = elements.ticker.scrollWidth;
  setTickerPosition(getVisibleStartPosition(stageWidth, textWidth));
}

function applySettings({ shouldReset = true } = {}) {
  const settings = getSettings();
  const isStaticLike = settings.mode === "static" || settings.mode === "blink";

  elements.subtitleText.textContent = settings.message;
  elements.sizeOutput.value = settings.size;
  elements.speedOutput.value = settings.speed;
  elements.spacingOutput.value = settings.spacing;
  elements.stage.style.backgroundColor = settings.backgroundColor;
  elements.ticker.style.color = settings.textColor;
  elements.ticker.style.fontSize = `${settings.size}px`;
  elements.ticker.style.fontFamily = fontMap[settings.font] || fontMap.system;
  elements.ticker.style.fontWeight = settings.weight;
  elements.ticker.style.letterSpacing = `${settings.spacing}px`;
  elements.ticker.style.textAlign = settings.align;
  elements.ticker.style.top = settings.mode === "vertical" ? "0" : `${getStageYPercent()}%`;
  elements.ticker.className = `ticker ${isStaticLike ? "static" : ""} ${settings.mode === "vertical" ? "vertical" : ""} ${settings.mode === "blink" ? "blink" : ""} ${settings.effect}`;

  if (isStaticLike) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    resetPosition();
  } else if (shouldReset) {
    resetPosition();
    startAnimation();
  }

  saveSettings();
}

function applyPreset(name) {
  const preset = presets[name];

  if (!preset) {
    return;
  }

  elements.textColorInput.value = preset.textColor;
  elements.backgroundColorInput.value = preset.backgroundColor;
  elements.effectSelect.value = preset.effect;
  elements.fontSelect.value = preset.font;
  elements.weightSelect.value = preset.weight;
  elements.sizeInput.value = preset.size;
  elements.spacingInput.value = preset.spacing;
  applySettings();
}

function resetSettingsToDefault() {
  const currentMessage = elements.messageInput.value;
  elements.sceneSelect.value = defaultScene;
  setSettings({
    ...defaultSettings,
    message: currentMessage,
  });
  applySettings();
  resetPosition();
  syncWakeLock();
  setButtonFeedback(elements.resetSettingsButton, "已恢复初始配置");
}

function showStageHint(message, duration = 3600) {
  clearTimeout(stageHintTimer);
  elements.stageHint.textContent = message;
  elements.stageHint.hidden = false;
  elements.stageHint.classList.remove("fade-out");

  stageHintTimer = setTimeout(() => {
    elements.stageHint.classList.add("fade-out");
    stageHintTimer = setTimeout(() => {
      elements.stageHint.hidden = true;
      elements.stageHint.classList.remove("fade-out");
    }, 220);
  }, duration);
}

function applyQuickStart() {
  queue = [...quickStartQueue];
  activeQueueIndex = 0;
  elements.messageInput.value = queue[0];
  setSettings({
    ...defaultSettings,
    message: queue[0],
  });
  saveQueue();
  renderQueue();
  applySettings();
  resetPosition();
  showStageHint("快速开始已就绪：点“演示模式”后可左右滑切字幕，上下滑调字号。");
}

async function syncWakeLock() {
  if (!("wakeLock" in navigator)) {
    elements.wakeLockInput.checked = false;
    return;
  }

  if (!elements.wakeLockInput.checked) {
    if (wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
    return;
  }

  try {
    wakeLock = await navigator.wakeLock.request("screen");
    wakeLock.addEventListener("release", () => {
      wakeLock = null;
      elements.wakeLockInput.checked = false;
      saveSettings();
    });
  } catch {
    elements.wakeLockInput.checked = false;
  }
}

function handleLoopComplete() {
  if (elements.autoNextInput.checked && queue.length > 1) {
    moveQueue(1);
    return true;
  }

  return false;
}

function tick(timestamp) {
  const settings = getSettings();

  if (!isPlaying || settings.mode === "static" || settings.mode === "blink") {
    lastTimestamp = timestamp;
    animationFrame = requestAnimationFrame(tick);
    return;
  }

  if (!lastTimestamp) {
    lastTimestamp = timestamp;
  }

  const deltaSeconds = (timestamp - lastTimestamp) / 1000;
  const distance = settings.speed * deltaSeconds;
  let wrapped = false;

  if (settings.mode === "vertical") {
    const stageHeight = elements.stage.clientHeight;
    const textHeight = elements.ticker.scrollHeight;

    if (getVerticalDirection() === "topToBottom") {
      position += distance;
      wrapped = position > stageHeight;
      if (wrapped) {
        position = -textHeight;
      }
    } else {
      position -= distance;
      wrapped = position < -textHeight;
      if (wrapped) {
        position = stageHeight;
      }
    }
  } else if (getHorizontalDirection() === "leftToRight") {
    const stageWidth = elements.stage.clientWidth;
    const textWidth = elements.ticker.scrollWidth;
    position += distance;
    wrapped = position > stageWidth;
    if (wrapped) {
      position = -textWidth;
    }
  } else {
    const stageWidth = elements.stage.clientWidth;
    const textWidth = elements.ticker.scrollWidth;
    position -= distance;
    wrapped = position < -textWidth;
    if (wrapped) {
      position = stageWidth;
    }
  }

  if (wrapped && handleLoopComplete()) {
    lastTimestamp = timestamp;
    animationFrame = requestAnimationFrame(tick);
    return;
  }

  setTickerPosition(position);
  lastTimestamp = timestamp;
  animationFrame = requestAnimationFrame(tick);
}

function startAnimation() {
  if (animationFrame) {
    return;
  }

  lastTimestamp = 0;
  animationFrame = requestAnimationFrame(tick);
}

function play() {
  isPlaying = true;
  startAnimation();
}

function playWithCountdown() {
  const seconds = Number(elements.countdownSelect.value);

  if (!seconds) {
    play();
    return;
  }

  pause();
  clearInterval(countdownTimer);
  let remaining = seconds;
  elements.countdown.hidden = false;
  elements.countdown.textContent = remaining;

  countdownTimer = setInterval(() => {
    remaining -= 1;

    if (remaining <= 0) {
      clearInterval(countdownTimer);
      elements.countdown.hidden = true;
      elements.countdown.textContent = "";
      resetPosition();
      play();
      return;
    }

    elements.countdown.textContent = remaining;
  }, 1000);
}

function pause() {
  isPlaying = false;
  clearInterval(countdownTimer);
  elements.countdown.hidden = true;
  elements.countdown.textContent = "";
}

async function enterFullscreen() {
  document.body.classList.toggle("fullscreen-mode");

  if (!document.fullscreenElement && elements.stage.requestFullscreen) {
    try {
      await elements.stage.requestFullscreen();
    } catch {
      document.body.classList.add("fullscreen-mode");
    }
  } else if (document.fullscreenElement) {
    await document.exitFullscreen();
  }

  setTimeout(resetPosition, 80);
}

async function copyShareLink() {
  const url = `${location.href.split("#")[0]}#board=${encodeURIComponent(encodeShareData())}`;

  try {
    await navigator.clipboard.writeText(url);
    setButtonFeedback(elements.copyShareButton, "已复制");
  } catch {
    setButtonFeedback(elements.copyShareButton, "复制失败");
  }
}

function exportConfig() {
  const blob = new Blob([JSON.stringify(getProjectData(), null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "subtitle-board-config.json";
  link.click();
  URL.revokeObjectURL(link.href);
}

function importConfig(file) {
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      applyProjectData(JSON.parse(String(reader.result)));
      setButtonFeedback(elements.importButton, "已导入");
    } catch {
      setButtonFeedback(elements.importButton, "导入失败");
    }
  });
  reader.readAsText(file);
}

function updateNumberInput(input, delta, min, max) {
  const nextValue = Math.min(max, Math.max(min, Number(input.value) + delta));
  input.value = nextValue;
  elements.presetSelect.value = "custom";
  applySettings();
}

function handleStageTap() {
  if (document.body.classList.contains("controls-hidden") && !document.fullscreenElement) {
    document.body.classList.remove("controls-hidden");
    setTimeout(resetPosition, 80);
    return;
  }

  if (document.body.classList.contains("controls-hidden") || document.fullscreenElement) {
    isPlaying ? pause() : play();
  }
}

function handleStageSwipe(deltaX, deltaY) {
  const absX = Math.abs(deltaX);
  const absY = Math.abs(deltaY);

  if (Math.max(absX, absY) < 38) {
    return false;
  }

  if (absX > absY) {
    moveQueue(deltaX < 0 ? 1 : -1);
    return true;
  }

  updateNumberInput(elements.sizeInput, deltaY < 0 ? 4 : -4, 36, 180);
  return true;
}

function bindEvents() {
  const liveInputs = [
    elements.messageInput,
    elements.directionSelect,
    elements.fontSelect,
    elements.effectSelect,
    elements.weightSelect,
    elements.countdownSelect,
    elements.positionSelect,
    elements.alignSelect,
    elements.sizeInput,
    elements.speedInput,
    elements.spacingInput,
    elements.textColorInput,
    elements.backgroundColorInput,
    elements.mirrorInput,
    elements.autoNextInput,
  ];
  const customInputs = [
    elements.fontSelect,
    elements.effectSelect,
    elements.weightSelect,
    elements.sizeInput,
    elements.spacingInput,
    elements.textColorInput,
    elements.backgroundColorInput,
  ];

  liveInputs.forEach((input) => {
    input.addEventListener("input", () => {
      if (customInputs.includes(input)) {
        elements.presetSelect.value = "custom";
      }
      applySettings();
    });
    input.addEventListener("change", () => {
      if (customInputs.includes(input)) {
        elements.presetSelect.value = "custom";
      }
      applySettings();
    });
  });

  elements.modeSelect.addEventListener("input", () => {
    applySettings();
    document.body.classList.toggle("controls-hidden", false);
  });
  elements.modeSelect.addEventListener("change", () => applySettings());
  elements.presetSelect.addEventListener("change", () => applyPreset(elements.presetSelect.value));
  elements.wakeLockInput.addEventListener("change", () => {
    applySettings({ shouldReset: false });
    syncWakeLock();
  });

  elements.playButton.addEventListener("click", playWithCountdown);
  elements.quickStartButton.addEventListener("click", applyQuickStart);
  elements.pauseButton.addEventListener("click", pause);
  elements.resetButton.addEventListener("click", () => {
    clearInterval(countdownTimer);
    elements.countdown.hidden = true;
    elements.countdown.textContent = "";
    isPlaying = true;
    resetPosition();
    startAnimation();
  });
  elements.previousQueueButton.addEventListener("click", () => moveQueue(-1));
  elements.nextQueueButton.addEventListener("click", () => moveQueue(1));
  elements.applySceneButton.addEventListener("click", applyScenePreset);
  elements.sceneSelect.addEventListener("change", applyScenePreset);
  elements.savePhraseButton.addEventListener("click", saveCurrentPhrase);
  elements.applyTemplateButton.addEventListener("click", applyContentTemplate);
  elements.templateSelect.addEventListener("change", applyContentTemplate);
  elements.clearPhrasesButton.addEventListener("click", () => {
    phrases = [];
    savePhrases();
    renderPhrases();
  });
  elements.addQueueButton.addEventListener("click", addCurrentToQueue);
  elements.clearQueueButton.addEventListener("click", () => {
    queue = [];
    activeQueueIndex = -1;
    saveQueue();
    renderQueue();
  });
  elements.hideControlsButton.addEventListener("click", () => {
    document.body.classList.toggle("controls-hidden", true);
    setTimeout(resetPosition, 80);
    showStageHint("演示模式：左右滑切换字幕，上下滑调字号，点一下恢复控制。");
  });
  elements.helpButton.addEventListener("click", () => {
    if (typeof elements.helpDialog.showModal === "function") {
      elements.helpDialog.showModal();
    } else {
      elements.helpDialog.setAttribute("open", "");
    }
  });
  elements.closeHelpButton.addEventListener("click", () => {
    closeHelpDialog();
  });
  elements.helpDialog.addEventListener("click", (event) => {
    if (event.target === elements.helpDialog) {
      closeHelpDialog();
    }
  });
  elements.resetSettingsButton.addEventListener("click", resetSettingsToDefault);
  elements.copyShareButton.addEventListener("click", copyShareLink);
  elements.exportButton.addEventListener("click", exportConfig);
  elements.importButton.addEventListener("click", () => elements.importFileInput.click());
  elements.importFileInput.addEventListener("change", () => {
    importConfig(elements.importFileInput.files[0]);
    elements.importFileInput.value = "";
  });
  elements.fullscreenButton.addEventListener("click", enterFullscreen);
  elements.stage.addEventListener("click", handleStageTap);
  elements.stage.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    touchStart = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }, { passive: true });
  elements.stage.addEventListener("touchend", (event) => {
    if (!touchStart) {
      return;
    }

    const touch = event.changedTouches[0];
    const swiped = handleStageSwipe(touch.clientX - touchStart.x, touch.clientY - touchStart.y);
    touchStart = null;

    if (swiped) {
      event.preventDefault();
    }
  }, { passive: false });

  document.addEventListener("keydown", (event) => {
    const tagName = event.target.tagName;

    if (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT") {
      return;
    }

    if (event.key === " ") {
      event.preventDefault();
      isPlaying ? pause() : play();
    } else if (event.key.toLowerCase() === "h") {
      document.body.classList.toggle("controls-hidden");
      setTimeout(resetPosition, 80);
    } else if (event.key.toLowerCase() === "f") {
      enterFullscreen();
    } else if (event.key === "ArrowRight") {
      moveQueue(1);
    } else if (event.key === "ArrowLeft") {
      moveQueue(-1);
    } else if (event.key === "+" || event.key === "=") {
      updateNumberInput(elements.sizeInput, 4, 36, 180);
    } else if (event.key === "-" || event.key === "_") {
      updateNumberInput(elements.sizeInput, -4, 36, 180);
    } else if (event.key === "]") {
      updateNumberInput(elements.speedInput, 5, 20, 220);
    } else if (event.key === "[") {
      updateNumberInput(elements.speedInput, -5, 20, 220);
    }
  });

  document.addEventListener("fullscreenchange", () => {
    document.body.classList.toggle("fullscreen-mode", Boolean(document.fullscreenElement));
    setTimeout(resetPosition, 80);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && elements.wakeLockInput.checked) {
      syncWakeLock();
    }
  });

  window.addEventListener("resize", () => {
    applySettings({ shouldReset: false });
    resetPosition();
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") {
    return;
  }

  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}

function closeHelpDialog() {
  if (typeof elements.helpDialog.close === "function") {
    elements.helpDialog.close();
  } else {
    elements.helpDialog.removeAttribute("open");
  }
}

loadSettings();
loadPhrases();
loadQueue();
bindEvents();
renderPhrases();
renderQueue();
readSharedConfig();
applySettings();
syncWakeLock();
registerServiceWorker();
