/* ===== Page Fade In ===== */
window.addEventListener("load", () => {
  const page = document.querySelector(".page");
  if (page) page.classList.add("show");
});

/* ===== Floating Hearts ===== */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (3 + Math.random() * 4) + "s";
  heart.style.fontSize = (14 + Math.random() * 24) + "px";
  heart.style.opacity = (0.35 + Math.random() * 0.65);

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 7500);
}

setInterval(createHeart, 500);

/* ===== Typing Effect ===== */
function startTyping(text, elementId, speed = 40, onFinish = null) {
  const el = document.getElementById(elementId);
  if (!el) return;

  el.innerHTML = "";
  let i = 0;

  function type() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      if (onFinish) onFinish();
    }
  }

  type();
}

/* ===== Smooth-ish page navigation (Fade Out) ===== */
function setupFadeLinks() {
  const links = document.querySelectorAll("[data-fade-link]");
  const page = document.querySelector(".page");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const href = link.getAttribute("href");
      if (!href || !page) return;

      page.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = href;
      }, 550);
    });
  });
}

window.addEventListener("load", setupFadeLinks);

/* ===== Music ===== */
function setupMusic() {
  const music = document.getElementById("music");
  const btn = document.getElementById("musicBtn");

  if (!music || !btn) return;

  const savedTime = localStorage.getItem("musicTime");
  const wasPlaying = localStorage.getItem("musicPlaying");

  if (savedTime) music.currentTime = savedTime;

  if (wasPlaying === "true") {
    music.play();
    btn.innerHTML = `<span class="heart-icon">💗</span> Pause Music`;
  }

  btn.addEventListener("click", async () => {
    if (music.paused) {
      await music.play();
      localStorage.setItem("musicPlaying", "true");
      btn.innerHTML = `<span class="heart-icon">💗</span> Pause Music`;
    } else {
      music.pause();
      localStorage.setItem("musicPlaying", "false");
      btn.innerHTML = `<span class="heart-icon">🎵</span> Play Music`;
    }
  });

  setInterval(() => {
    localStorage.setItem("musicTime", music.currentTime);
  }, 1000);
}

window.addEventListener("load", setupMusic);

/* ===== Lightbox Popup ===== */
function setupLightbox() {
  const images = document.querySelectorAll("[data-lightbox]");
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightboxImg");
  const close = document.getElementById("closeLightbox");

  if (!box || !boxImg || !close) return;

  images.forEach(img => {
    img.addEventListener("click", () => {
      boxImg.src = img.src;
      box.classList.add("show");
    });
  });

  close.addEventListener("click", () => {
    box.classList.remove("show");
  });

  box.addEventListener("click", (e) => {
    if (e.target === box) box.classList.remove("show");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") box.classList.remove("show");
  });
}

window.addEventListener("load", setupLightbox);
