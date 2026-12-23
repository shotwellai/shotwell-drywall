const video = document.querySelector("video");
const play = document.querySelector("#play");
const motion = matchMedia("(prefers-reduced-motion: reduce)");

function update() {
  play.classList.toggle("playing", !video.paused);
  play.setAttribute("aria-label", video.paused ? "Play video" : "Pause video");
}
function start() {
  video.play().catch(update);
}
function toggle() {
  if (video.paused) start();
  else video.pause();
  update();
}
if (video.canPlayType("video/mp4")) {
  video.muted = true;
  play.hidden = false;
  video.addEventListener("play", update);
  video.addEventListener("pause", update);
  video.addEventListener("click", toggle);
  video.addEventListener("error", () => { play.hidden = true; });
  play.addEventListener("click", toggle);
  motion.addEventListener("change", () => {
    if (motion.matches) video.pause();
  });
  if (!motion.matches && !navigator.connection?.saveData) start();
}
