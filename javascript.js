/* ---- Animated Stats ---- */
let stats = document.querySelectorAll(".count");
let started = false;

window.addEventListener("scroll", () => {
  let section = document.querySelector(".stats");
  if (window.scrollY >= section.offsetTop - 300 && !started) {
    stats.forEach((stat) => animate(stat));
    started = true;
  }
});

function animate(stat) {
  let target = +stat.getAttribute("data-target");
  let count = 0;
  let speed = target / 100;

  let update = setInterval(() => {
    count += speed;
    stat.innerText = Math.floor(count);
    if (count >= target) clearInterval(update);
  }, 20);
}

/* ---- Modal ---- */
const modalBg = document.querySelector(".modal-bg");
const openBtn = document.querySelector(".open-modal");
const closeBtn = document.querySelector(".close-modal");

if (openBtn) {
  openBtn.onclick = () => modalBg.style.display = "flex";
}
if (closeBtn) {
  closeBtn.onclick = () => modalBg.style.display = "none";
}
