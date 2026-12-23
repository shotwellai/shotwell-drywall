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

const estimate = document.querySelector("#estimate");
const inputs = [...estimate.querySelectorAll("input")];
const result = estimate.querySelector("output");
const dollars = new Intl.NumberFormat("en-US", {style:"currency", currency:"USD", maximumFractionDigits:2, minimumFractionDigits:2});
const hours = new Intl.NumberFormat("en-US", {maximumFractionDigits:2});
function calculate() {
  if (!inputs.every(field => field.validity.valid)) {
    result.textContent = "Check the three inputs above.";
    return;
  }
  const [count, minutes, rate] = inputs.map(field => field.valueAsNumber);
  const total = count * minutes / 60;
  const time = total > 0 && total < 0.01 ? "<0.01" : hours.format(total);
  result.textContent = time + (time === "1" ? " hour" : " hours") + "   /   " + dollars.format(total * rate).replace(/\.00$/, "");
}
estimate.querySelector(".worksheet").hidden = false;
estimate.addEventListener("input", calculate);
calculate();
