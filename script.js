var startBtn = document.getElementById('startBtn');
var stopBtn  = document.getElementById('stopBtn');
var resetBtn = document.getElementById('resetBtn');
var minutesSpan   = document.getElementById('minutes');
var secondsSpan   = document.getElementById('seconds');
var millisSpan    = document.getElementById('milliseconds');
var themeBtn      = document.getElementById('themeBtn');

var timer = null;
var startTime = 0;
var elapsedTime = 0;
var isRunning = false;

function formatTime(time) {
  return time < 10 ? '0' + time : time;
}

function updateDisplay() {
  var now = Date.now();
  var totalMs = elapsedTime + (now - startTime);

  var minutes = Math.floor(totalMs / 60000);
  var seconds = Math.floor((totalMs % 60000) / 1000);
  var millis  = Math.floor((totalMs % 1000) / 10);

  minutesSpan.textContent = formatTime(minutes);
  secondsSpan.textContent = formatTime(seconds);
  millisSpan.textContent  = formatTime(millis);
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    startTime = Date.now();
    timer = setInterval(updateDisplay, 10);

    startBtn.disabled = true;
    stopBtn.disabled = false;
    resetBtn.disabled = false;
  }
}

function stopTimer() {
  if (isRunning) {
    isRunning = false;
    elapsedTime += Date.now() - startTime;
    clearInterval(timer);

    startBtn.disabled = false;
    stopBtn.disabled = true;
  }
}

function resetTimer() {
  stopTimer();
  elapsedTime = 0;
  startTime = 0;

  minutesSpan.textContent = '00';
  secondsSpan.textContent = '00';
  millisSpan.textContent  = '00';

  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = true;
}

function toggleTheme() {
  var html = document.documentElement;
  var currentTheme = html.getAttribute('data-bs-theme');
  
  if (currentTheme === 'dark') {
    html.setAttribute('data-bs-theme', 'light');
  } else {
    html.setAttribute('data-bs-theme', 'dark');
  }
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);
themeBtn.addEventListener('click', toggleTheme);