const movie = document.querySelector("video");
const play = document.querySelector("#play");
const expand = document.querySelector("#expand");
const chapters = [...document.querySelectorAll("nav button")];
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const nav = document.querySelector("nav");
const transport = document.querySelector(".transport");
const starts = chapters.map(button => Number(button.dataset.time));
let frame, current = -1;
function draw() {
  const time = movie.currentTime;
  const index = time < starts[1] ? 0 : time < starts[2] ? 1 : 2;
  if (current !== index) {
    chapters[current]?.removeAttribute("aria-current");
    chapters[index].setAttribute("aria-current", "true");
    current = index;
  }
  const end = starts[index + 1] ?? (movie.duration || 9);
  chapters[index].style.setProperty("--progress", Math.min(1, Math.max(0, (time - starts[index]) / (end - starts[index]))));
}
function step() {
  draw();
  if (!movie.paused) frame = requestAnimationFrame(step);
}
function update() {
  cancelAnimationFrame(frame);
  play.classList.toggle("playing", !movie.paused);
  play.setAttribute("aria-label", movie.paused ? "Play animation" : "Pause animation");
  step();
}
function start() {
  movie.play().catch(update);
}
function toggle() {
  if (movie.paused) start();
  else movie.pause();
}
function fallback() {
  movie.controls = true;
  transport.hidden = true;
  nav.hidden = true;
}
if (movie.canPlayType("video/mp4")) {
  movie.controls = false;
  movie.muted = true;
  transport.hidden = false;
  nav.hidden = false;
  movie.addEventListener("play", update);
  movie.addEventListener("pause", update);
  movie.addEventListener("seeked", draw);
  movie.addEventListener("click", () => { if (!movie.controls) toggle(); });
  movie.addEventListener("error", fallback);
  play.addEventListener("click", toggle);
  chapters.forEach((button, i) => button.addEventListener("click", () => {
    movie.currentTime = starts[i] + 0.001;
    start();
  }));
  if (!movie.requestFullscreen && !movie.webkitEnterFullscreen) expand.hidden = true;
  expand.addEventListener("click", async () => {
    try {
      if (movie.requestFullscreen) await movie.requestFullscreen();
      else movie.webkitEnterFullscreen();
    } catch { movie.controls = true; }
  });
  document.addEventListener("fullscreenchange", () => {
    movie.controls = document.fullscreenElement === movie;
  });
  motion.addEventListener("change", () => { if (motion.matches) movie.pause(); });
  update();
  if (!motion.matches && !navigator.connection?.saveData) start();
}
