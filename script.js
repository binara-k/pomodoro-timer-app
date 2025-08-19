let minutes = 25;
let seconds = 0;
let timer;
let isRunning = false;
let isFocus = true;
let sessionCount = 1;

const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const sessionEl = document.getElementById("session-count");
const statusEl = document.getElementById("status");

function updateDisplay() {
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(timer);
          isRunning = false;
          switchSession();
        } else {
          minutes--;
          seconds = 59;
        }
      } else {
        seconds--;
      }
      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  minutes = isFocus ? 25 : 5;
  seconds = 0;
  updateDisplay();
}

function switchSession() {
  if (isFocus) {

    isFocus = false;
    minutes = 5;
    statusEl.textContent = "Break";
  } else {
    
    isFocus = true;
    sessionCount++;
    minutes = 25;
    statusEl.textContent = "Focus";
    sessionEl.textContent = sessionCount;
  }
  seconds = 0;
  updateDisplay();
  startTimer();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();
