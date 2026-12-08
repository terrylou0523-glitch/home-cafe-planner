// Wall-clock drift-free countdown timer with Wake Lock & Web Audio warm chime

let timerState = {
  totalSeconds: 420,
  remainingSeconds: 420,
  running: false,
  endTimeMs: 0,
  intervalId: null,
  wakeLock: null,
  dayLabel: '',
  foodName: ''
};

let audioCtx = null;
let listeners = new Set();

function notify() {
  const snapshot = getTimerSnapshot();
  listeners.forEach((fn) => fn(snapshot));
}

export function subscribeTimer(fn) {
  listeners.add(fn);
  fn(getTimerSnapshot());
  return () => listeners.delete(fn);
}

export function getTimerSnapshot() {
  return {
    totalSeconds: timerState.totalSeconds,
    remainingSeconds: timerState.remainingSeconds,
    running: timerState.running,
    finished: timerState.remainingSeconds === 0 && !timerState.running,
    elapsedSeconds: Math.max(0, timerState.totalSeconds - timerState.remainingSeconds),
    progress:
      timerState.totalSeconds > 0
        ? (timerState.totalSeconds - timerState.remainingSeconds) / timerState.totalSeconds
        : 0,
    dayLabel: timerState.dayLabel,
    foodName: timerState.foodName
  };
}

export function formatClock(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const m = String(Math.floor(clamped / 60)).padStart(2, '0');
  const s = String(clamped % 60).padStart(2, '0');
  return `${m}:${s}`;
}

async function acquireWakeLock() {
  try {
    if ('wakeLock' in navigator && !timerState.wakeLock) {
      timerState.wakeLock = await navigator.wakeLock.request('screen');
      timerState.wakeLock.addEventListener('release', () => {
        timerState.wakeLock = null;
      });
    }
  } catch {
    // Wake lock not supported or denied; timer still runs cleanly via wall clock
  }
}

function releaseWakeLock() {
  try {
    if (timerState.wakeLock) {
      timerState.wakeLock.release();
      timerState.wakeLock = null;
    }
  } catch {
    timerState.wakeLock = null;
  }
}

function unlockAudio() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  } catch {
    // Ignore audio context restriction
  }
}

export function playCaféChime() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const notes = [659.25, 830.61, 987.77]; // Warm E5 - G#5 - B5 triad
    const now = audioCtx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const startAt = now + idx * 0.14;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startAt);

      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.linearRampToValueAtTime(0.18, startAt + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.75);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(startAt);
      osc.stop(startAt + 0.78);
    });
  } catch {
    // Ignore audio errors
  }
}

export function configureTimer({ mins, dayLabel, foodName }, onComplete) {
  stopTimerInterval();
  releaseWakeLock();
  const secs = Math.max(60, Math.round((mins || 7) * 60));
  timerState.totalSeconds = secs;
  timerState.remainingSeconds = secs;
  timerState.running = false;
  timerState.endTimeMs = 0;
  timerState.dayLabel = dayLabel || '';
  timerState.foodName = foodName || '';
  timerState.onComplete = onComplete;
  notify();
}

function stopTimerInterval() {
  if (timerState.intervalId) {
    clearInterval(timerState.intervalId);
    timerState.intervalId = null;
  }
}

function tick() {
  if (!timerState.running) return;
  const msLeft = timerState.endTimeMs - Date.now();
  const secsLeft = Math.max(0, Math.ceil(msLeft / 1000));

  if (secsLeft !== timerState.remainingSeconds) {
    timerState.remainingSeconds = secsLeft;
    notify();
  }

  if (msLeft <= 0) {
    stopTimerInterval();
    timerState.running = false;
    timerState.remainingSeconds = 0;
    releaseWakeLock();
    playCaféChime();
    notify();
    if (typeof timerState.onComplete === 'function') {
      timerState.onComplete();
    }
  }
}

export function toggleTimer() {
  if (timerState.running) {
    // Pause
    const msLeft = Math.max(0, timerState.endTimeMs - Date.now());
    timerState.remainingSeconds = Math.ceil(msLeft / 1000);
    timerState.running = false;
    stopTimerInterval();
    releaseWakeLock();
    notify();
    return;
  }

  if (timerState.remainingSeconds <= 0) {
    timerState.remainingSeconds = timerState.totalSeconds;
  }

  unlockAudio();
  acquireWakeLock();
  timerState.running = true;
  timerState.endTimeMs = Date.now() + timerState.remainingSeconds * 1000;
  stopTimerInterval();
  timerState.intervalId = setInterval(tick, 250);
  notify();
}

export function resetTimer() {
  stopTimerInterval();
  releaseWakeLock();
  timerState.running = false;
  timerState.remainingSeconds = timerState.totalSeconds;
  timerState.endTimeMs = 0;
  notify();
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && timerState.running) {
      tick();
      acquireWakeLock();
    }
  });
}
