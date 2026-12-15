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

  window.eagleSound = {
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
      if (muted) stop();
      else if (autoOn) play();
      paint();
      try {
        localStorage.setItem("reja-sound", muted ? "off" : "on");
      } catch (e) {}
    });
  }
})();
