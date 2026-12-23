const video = document.querySelector(".hero video");
const motion = matchMedia("(prefers-reduced-motion: reduce)");

function updateFilm() {
  if (motion.matches || navigator.connection?.saveData) {
    video.pause();
    return;
  }
  // Keep the poster if the browser disallows background playback.
  video.play().catch(() => {});
}

motion.addEventListener("change", updateFilm);
navigator.connection?.addEventListener("change", updateFilm);
updateFilm();
