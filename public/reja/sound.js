// burgut ovozi: reja yo'q paytda o'zi chalinadi, bor bo'lsa faqat bosganda
(function () {
  const audio = new Audio("/reja/eagle/eagle.mp3");
  audio.preload = "auto";
  audio.volume = 0.7;

  const btn = document.getElementById("sound-toggle");
  let muted = false;
  try {
    muted = localStorage.getItem("reja-sound") === "off";
  } catch (e) {}

  let autoOn = false;
  let waitingForGesture = false;

  function paint() {
    if (!btn) return;
    btn.textContent = muted ? "🔇" : "🔊";
    btn.title = muted ? "Ovozni yoqish" : "Ovozni o'chirish";
  }

  function stop() {
    audio.pause();
    audio.currentTime = 0;
  }

  function play() {
    if (muted) return;
    audio.currentTime = 0;
    const p = audio.play();
    if (p && p.catch) {
      p.catch(() => {
        waitingForGesture = true;
      });
    }
  }

  function onGesture(e) {
    if (!waitingForGesture || (e.target.classList && e.target.classList.contains("eagle"))) return;
    waitingForGesture = false;
    if (autoOn) play();
  }

  audio.addEventListener("ended", () => {
    autoOn = false;
  });
  addEventListener("pointerdown", onGesture, true);
  addEventListener("keydown", onGesture, true);

  // ovoz balandligi (har 0.1 soniyada) — burgut qichqirig'iga mos harakat uchun
  const LEVELS = [
    0, 0, 0, 0.02, 0.02, 0.02, 0.02, 0.03, 0.02, 0.17, 0.28, 0.06, 0.03, 0.03, 0.03, 0.03, 0.03, 0.02,
    0.03, 0.48, 0.46, 0.13, 0.04, 0.03, 0.03, 0.03, 0.02, 0.02, 0.02, 0.03, 0.03, 0.02, 0.03, 0.43, 0.57,
    0.08, 0.03, 0.03, 0.03, 0.02, 0.02, 0.02, 0.02, 0.03, 0.03, 0.31, 0.63, 0.23, 0.04, 0.03, 0.03, 0.02,
    0.03, 0.02, 0.02, 0.02, 0.02, 0.02, 0.03, 0.03, 0.03, 0.03, 0.02, 0.02, 0.03, 0.03, 0.03, 0.02, 0.03,
    0.02, 0.02, 0.02, 0.02, 0.02, 0.02, 0.02, 0.02, 0.02, 0.02, 0.21, 0.38, 0.13, 0.03, 0.03, 0.03, 0.03,
    0.03, 0.03, 0.21, 1, 0.13, 0.04, 0.03, 0.03, 0.02, 0.03, 0.03, 0.42, 0.56, 0.05, 0.04, 0.03, 0.03,
    0.05, 0.03, 0.03, 0.23, 0.28, 0,
  ];

  window.eagleSound = {
    duration: 10.8,
    isMuted() {
      return muted;
    },
    isPlaying() {
      return !audio.paused;
    },
    level() {
      if (audio.paused) return 0;
      return LEVELS[Math.floor(audio.currentTime * 10)] || 0;
    },
    play() {
      waitingForGesture = false;
      play();
    },
    stop() {
      autoOn = false;
      stop();
    },
    auto() {
      autoOn = true;
      if (audio.paused) play();
    },
    stopAuto() {
      autoOn = false;
    },
    toggle() {
      waitingForGesture = false;
      if (!audio.paused) {
        autoOn = false;
        stop();
      } else {
        play();
      }
    },
  };

  if (btn) {
    paint();
    btn.addEventListener("click", () => {
      muted = !muted;
      if (muted) {
        stop();
        dispatchEvent(new Event("reja-mute"));
      } else if (autoOn) play();
      paint();
      try {
        localStorage.setItem("reja-sound", muted ? "off" : "on");
      } catch (e) {}
    });
  }
})();
