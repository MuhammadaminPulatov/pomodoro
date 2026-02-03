const WORK = 25 * 60;
const BREAK = 5 * 60;

let sec = WORK;
let total = WORK;
let isWork = true;
let count = 0;
let timer = null;

const timeEl = document.getElementById("time");
const modeEl = document.getElementById("mode");
const subEl = document.getElementById("sub");
const countEl = document.getElementById("count");
const progEl = document.getElementById("prog");
const dotEl = document.getElementById("dot");
const stateText = document.getElementById("stateText");

const startPauseBtn = document.getElementById("startPause");
const startText = document.getElementById("startText");
const playIcon = document.getElementById("playIcon");

const resetBtn = document.getElementById("reset");
const skipBtn = document.getElementById("skip");
const workBtn = document.getElementById("workBtn");
const breakBtn = document.getElementById("breakBtn");

const RING = 2 * Math.PI * 52;

function pad(n) {
  return (n < 10 ? "0" : "") + n;
}
function format(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return pad(m) + ":" + pad(r);
}

function setModeUI() {
  modeEl.textContent = isWork ? "ISH" : "TANAFFUS";
  subEl.textContent = isWork ? "Fokus vaqti" : "Dam olish vaqti";

  dotEl.style.background = isWork ? "rgba(34,197,94,1)" : "rgba(245,158,11,1)";
  dotEl.style.boxShadow = isWork
    ? "0 0 0 5px rgba(34,197,94,.16)"
    : "0 0 0 5px rgba(245,158,11,.16)";

  workBtn.classList.toggle("active", isWork);
  breakBtn.classList.toggle("active", !isWork);
}

function render() {
  timeEl.textContent = format(sec);
  countEl.textContent = count;

  const progress = 1 - sec / total;
  progEl.setAttribute("stroke-dasharray", String(RING));
  progEl.setAttribute("stroke-dashoffset", String(RING * progress));

  setModeUI();
}

function setButtonPaused() {
  startText.textContent = "Start";
  playIcon.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
}

function setButtonRunning() {
  startText.textContent = "Pause";
  playIcon.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6z"/><path d="M14 5h4v14h-4z"/></svg>';
}

function stop() {
  clearInterval(timer);
  timer = null;
  setButtonPaused();
  stateText.textContent = "Pauza";
}

function start() {
  if (timer) return;

  setButtonRunning();
  stateText.textContent = isWork ? "Fokus" : "Tanaffus";

  timer = setInterval(() => {
    sec--;
    render();

    if (sec === 0) {
      clearInterval(timer);
      timer = null;

      if (isWork) {
        count++;
        isWork = false;
        total = BREAK;
        sec = BREAK;
      } else {
        isWork = true;
        total = WORK;
        sec = WORK;
      }

      start();
    }
  }, 1000);
}

function reset() {
  clearInterval(timer);
  timer = null;

  isWork = true;
  total = WORK;
  sec = WORK;
  count = 0;

  setButtonPaused();
  stateText.textContent = "Tayyor";
  render();
}

function skip() {
  clearInterval(timer);
  timer = null;

  if (isWork) {
    count++;
    isWork = false;
    total = BREAK;
    sec = BREAK;
  } else {
    isWork = true;
    total = WORK;
    sec = WORK;
  }

  setButtonPaused();
  render();
  start();
}

startPauseBtn.onclick = () => (timer ? stop() : start());
resetBtn.onclick = reset;
skipBtn.onclick = skip;

workBtn.onclick = () => {
  stop();
  isWork = true;
  total = WORK;
  sec = WORK;
  stateText.textContent = "Tayyor";
  render();
};

breakBtn.onclick = () => {
  stop();
  isWork = false;
  total = BREAK;
  sec = BREAK;
  stateText.textContent = "Tayyor";
  render();
};

render();
