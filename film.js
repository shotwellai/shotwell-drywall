const video = document.querySelector("video");
const play = document.querySelector("#play");
const expand = document.querySelector("#expand");
const transport = document.querySelector(".transport");
const meter = document.querySelector(".meter div");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.hidden = false;
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) setMenu(false);
});
matchMedia("(max-width:760px)").addEventListener("change", () => setMenu(false));

const parts = [...document.querySelectorAll(".parts details")];
const views = [...document.querySelectorAll(".views figure")];
parts.forEach((part, i) => {
  part.querySelector("summary").addEventListener("click", event => {
    event.preventDefault();
    parts.forEach((item, j) => {
      item.open = j === i;
      views[j].hidden = j !== i;
    });
  });
});

let frame;
function draw() {
  meter.style.transform = 'scaleX(' + (video.currentTime / video.duration || 0) + ')';
  if (!video.paused) frame = requestAnimationFrame(draw);
}
function update() {
  cancelAnimationFrame(frame);
  play.classList.toggle("playing", !video.paused);
  play.setAttribute("aria-label", video.paused ? "Play animation" : "Pause animation");
  draw();
}
function start() {
  video.play().catch(update);
}
function toggle() {
  if (video.paused) start();
  else { video.pause(); update(); }
}

if (video.canPlayType("video/mp4")) {
  video.controls = false;
  video.muted = true;
  transport.hidden = false;
  video.addEventListener("play", update);
  video.addEventListener("pause", update);
  video.addEventListener("seeked", update);
  video.addEventListener("error", () => {
    transport.hidden = true;
    video.controls = true;
  });
  play.addEventListener("click", toggle);
  if (!video.requestFullscreen && !video.webkitEnterFullscreen) expand.hidden = true;
  expand.addEventListener("click", async () => {
    if (video.readyState === 0) start();
    try {
      if (video.requestFullscreen) await video.requestFullscreen();
      else video.webkitEnterFullscreen();
    } catch {
      if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      else window.location.assign(video.currentSrc || video.querySelector("source").src);
    }
  });
  document.addEventListener("fullscreenchange", () => {
    video.controls = document.fullscreenElement === video;
  });
  motion.addEventListener("change", () => {
    if (motion.matches) video.pause();
  });
  update();
  if (!motion.matches && !navigator.connection?.saveData) start();
}
