// Efek ketikan sederhana
const typedEl = document.getElementById("typed");
const words = [
  "Belajar • Membangun • Berkembang",
  "Mengenal HTML dan CSS",
  "Menjelajahi Dunia Coding",
];
let i = 0, idx = 0, forward = true;

(function type() {
  const w = words[i];
  if (forward) {
    idx++;
    if (idx > w.length) {
      forward = false;
      setTimeout(type, 800);
      return;
    }
  } else {
    idx--;
    if (idx < 0) {
      forward = true;
      i = (i + 1) % words.length;
      setTimeout(type, 300);
      return;
    }
  }
  typedEl.textContent = w.slice(0, idx);
  setTimeout(type, forward ? 100 : 50);
})();

// Toggle tema gelap / terang
document.getElementById("themeToggle").addEventListener("click", () => {
  const body = document.body;
  const cur = body.getAttribute("data-theme");
  const next = cur === "light" ? "dark" : "light";
  body.setAttribute("data-theme", next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
});

// Tahun otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Fade-in saat scroll
const faders = document.querySelectorAll(".fade");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);
faders.forEach((el) => observer.observe(el));
