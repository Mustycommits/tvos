onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 5000);
};
 


window.addEventListener("load", () => {
    const audio = document.getElementById("bgmusic");

    // Try to play automatically
    audio.play().catch(() => {
        // If blocked, wait for first user interaction
        document.addEventListener("click", () => {
            audio.play();
        }, { once: true });
    });
});

function fadeInAudio(audio, duration = 2000) {
  audio.volume = 0;
  audio.play();
  let step = 0.05;
  const interval = (duration * step) / 1; // quick math
  const fade = setInterval(() => {
    if (audio.volume < 1) {
      audio.volume = Math.min(audio.volume + step, 1);
    } else {
      clearInterval(fade);
    }
  }, interval);
}

fadeInAudio(document.getElementById("bgmusic"));

