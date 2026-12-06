
let focusDuration = Number(localStorage.getItem("focusDuration")) || 25;
let breakDuration = Number(localStorage.getItem("breakDuration")) || 5;
let sessionCount = Number(localStorage.getItem("sessionCount")) || 0;
let soundEnabled = localStorage.getItem("soundEnabled") !== "false";

let minutes = focusDuration;
let seconds = 0;
let timer = null;
let isRunning = false;
let isFocus = true;

const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const applyBtn = document.getElementById("apply-settings");

const focusInput = document.getElementById("focus-duration");
const breakInput = document.getElementById("break-duration");

const sessionEl = document.getElementById("session-count");
const statusEl = document.getElementById("status");
const sessionTitle = document.getElementById("session-title");
const soundToggle = document.getElementById("sound-toggle");

focusInput.value = focusDuration;
breakInput.value = breakDuration;
sessionEl.textContent = sessionCount;
soundToggle.checked = soundEnabled;

function updateDisplay() {
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

function saveData() {
  localStorage.setItem("focusDuration", focusDuration);
  localStorage.setItem("breakDuration", breakDuration);
  localStorage.setItem("sessionCount", sessionCount);
  localStorage.setItem("soundEnabled", soundToggle.checked);
}

function playNotification() {
  if (!soundToggle.checked) return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) return;

  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.frequency.value = 800;
  oscillator.type = "sine";

  gain.gain.setValueAtTime(0.3, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + 0.5
  );

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.5);

  oscillator.onended = () => audioContext.close();
}

function startTimer() {
  if (isRunning) return;

  isRunning = true;

  timer = setInterval(() => {
    if (minutes === 0 && seconds === 0) {
      clearInterval(timer);
      timer = null;
      isRunning = false;
      switchSession();
      return;
    }

    if (seconds === 0) {
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }

    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  timer = null;
  isRunning = false;
}

function resetTimer() {
  pauseTimer();
  minutes = isFocus ? focusDuration : breakDuration;
  seconds = 0;
  updateDisplay();
}

function applySettings() {
  const newFocus = Number(focusInput.value);
  const newBreak = Number(breakInput.value);

  if (
    !Number.isInteger(newFocus) ||
    !Number.isInteger(newBreak) ||
    newFocus < 1 ||
    newFocus > 180 ||
    newBreak < 1 ||
    newBreak > 60
  ) {
    alert("Please enter valid durations. Focus: 1–180 minutes, Break: 1–60 minutes.");
    return;
  }

  focusDuration = newFocus;
  breakDuration = newBreak;

  saveData();
  resetTimer();

  alert("Timer settings saved successfully!");
}

function switchSession() {
  playNotification();

  if (isFocus) {
    sessionCount++;
    isFocus = false;
    minutes = breakDuration;
    statusEl.textContent = "Break";
    sessionTitle.textContent = "Break Time";
  } else {
    isFocus = true;
    minutes = focusDuration;
    statusEl.textContent = "Focus";
    sessionTitle.textContent = "Focus Time";
  }

  seconds = 0;
  sessionEl.textContent = sessionCount;

  saveData();
  updateDisplay();
  startTimer();
}

soundToggle.addEventListener("change", saveData);

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
applyBtn.addEventListener("click", applySettings);

statusEl.textContent = "Focus";
sessionTitle.textContent = "Focus Time";

updateDisplay();
