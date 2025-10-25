// === SCROLL PROGRESS BAR ===
window.addEventListener("scroll", () => {
  const bar = document.querySelector("#progress-bar");
  if (!bar) return;
  const scrollTop = window.scrollY;
  const height = document.body.scrollHeight - window.innerHeight;
  bar.style.width = (scrollTop / height) * 100 + "%";
});

// === HEADER FADE-IN ===
window.addEventListener("load", () => {
  const header = document.querySelector("header");
  if (header) header.classList.add("visible");
});

// === PARALLAX ===
window.addEventListener("scroll", () => {
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    const scrollTop = window.pageYOffset;
    heroBg.style.transform = `translateY(${scrollTop * 0.3}px)`;
  }
});

// === SECTION REVEAL ===
const revealElements = document.querySelectorAll(".fade-section");
window.addEventListener("scroll", () => {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) el.classList.add("visible");
  });
});

// === COUNTDOWN DROP ===
const dropDate = "Oct 24, 2025 19:14:00"; // 🕒 tinggal ubah ini doang

const targetDate = new Date(dropDate).getTime();
const countdown = document.getElementById("countdown");
const dropDateEl = document.getElementById("drop-date");

if (dropDateEl) dropDateEl.textContent = dropDate;

setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  if (countdown) {
    if (diff > 0) {
      countdown.innerHTML = `${days}d ${hours}h ${mins}m ${secs}s`;
      countdown.style.color = "#fff";
      countdown.style.textShadow = "none";
      countdown.style.transition = "all 0.3s ease";
    } else {
      countdown.innerHTML = "🔥 Sudah Rilis! Cek IG kami!";
      countdown.style.color = "#ff4444";
      countdown.style.textShadow = "0 0 15px #ff4444, 0 0 30px #ff0000";
      countdown.style.transition = "all 0.5s ease";
      countdown.classList.add("released");
    }
  }
}, 1000);
