
// إنشاء النجوم في الصفحة الرئيسية
const starsContainer = document.getElementById("stars");

if (starsContainer) {
  for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    starsContainer.appendChild(star);
  }
}

// الموسيقى
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

if (music && musicButton) {
  musicButton.addEventListener("click", () => {
    if (music.paused) {
      music.play();
      musicButton.textContent = "إيقاف الموسيقى 🔇";
    } else {
      music.pause();
      musicButton.textContent = "تشغيل الموسيقى 🎵";
    }
  });
}

// زر اكتشفي عالمك
const startButton = document.getElementById("startButton");
const chapters = document.getElementById("chapters");

if (startButton && chapters) {
  startButton.addEventListener("click", () => {
    chapters.scrollIntoView({ behavior: "smooth" });
  });
}

// ظهور الكروت عند الوصول إليها
const cards = document.querySelectorAll(".chapter-card");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(card => observer.observe(card));
} else {
  cards.forEach(card => card.classList.add("visible"));
}

// الانتقال بين الصفحات
const pages = {
  letter: "letter.html",
  story: "story.html",
  memories: "memories.html",
  heart: "heart.html"
};

cards.forEach(card => {
  card.addEventListener("click", () => {
    const target = card.dataset.target;
    const page = pages[target];

    if (page) window.location.href = page;
  });
});
