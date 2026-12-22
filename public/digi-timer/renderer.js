const { ipcRenderer } = require('electron');

const $ = (id) => document.getElementById(id);
const BLOCKS = 10;

let minutes = 25;
let totalMs = 0;
let leftMs = 0;
let endsAt = 0;
let ticker = null;

function show(screen) {
  document.body.dataset.screen = screen;
  if (['welcome', 'intro', 'set'].includes(screen)) setDevice('empty');
}

function setDevice(name, stage = '') {
  const device = $('device');
  device.src = `assets/redesign/device-${name}.png`;
  device.dataset.stage = stage;
}

function formatTime(ms) {
  const s = Math.ceil(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function render() {
  const done = 1 - leftMs / totalMs;
  const stage = Math.min(4, Math.floor(done * 4) + 1); // a new egg image every quarter
  $('time').textContent = formatTime(leftMs);
  [...$('blocks').children].forEach((b, i) => b.classList.toggle('on', i < Math.floor(done * BLOCKS)));
  $('blocks').setAttribute('aria-valuenow', Math.floor(done * 100));
  if ($('device').dataset.stage !== String(stage)) setDevice(`egg-${stage}`, String(stage));
}

// Counts down to a fixed end time, so the timer doesn't drift if the window is in the background
function tick() {
  leftMs = Math.max(0, endsAt - Date.now());
  render();
  if (leftMs === 0) {
    clearInterval(ticker);
    setDevice('hatched');
    show('hatched');
  }
}

function run() {
  clearInterval(ticker);
  endsAt = Date.now() + leftMs;
  show('running');
  render();
  ticker = setInterval(tick, 250);
}

function start() {
  totalMs = leftMs = minutes * 60 * 1000;
  run();
}

function pause() {
  clearInterval(ticker);
  leftMs = Math.max(0, endsAt - Date.now());
  $('paused-note').textContent = `${formatTime(leftMs)} left. your egg is waiting.`;
  show('paused');
}

function backToSetTime() {
  clearInterval(ticker);
  show('set');
}

// Setup
for (let i = 0; i < BLOCKS; i++) $('blocks').appendChild(document.createElement('i'));

$('binary-bg').textContent = Array.from({ length: 18 }, () =>
  Array.from({ length: 28 }, () => (Math.random() < 0.6 ? '0' : '1')).join('')).join('\n');

document.querySelectorAll('[data-go]').forEach((el) =>
  el.addEventListener('click', () => show(el.dataset.go)));

document.querySelectorAll('[data-min]').forEach((el) =>
  el.addEventListener('click', () => {
    minutes = Number(el.dataset.min);
    document.querySelectorAll('[data-min]').forEach((b) => b.setAttribute('aria-pressed', b === el));
  }));

$('start-btn').addEventListener('click', start);
$('pause-btn').addEventListener('click', pause);
$('resume-btn').addEventListener('click', run);
$('stop-btn').addEventListener('click', backToSetTime);
$('reset-btn').addEventListener('click', backToSetTime);
$('again-btn').addEventListener('click', backToSetTime);
$('min-btn').addEventListener('click', () => ipcRenderer.send('minimize-app'));
$('close-btn').addEventListener('click', () => ipcRenderer.send('close-app'));
