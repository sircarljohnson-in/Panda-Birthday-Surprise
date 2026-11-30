
let currentChapter = 0;

const chapters = document.querySelectorAll(".chapter");
const chapterButtons = document.querySelectorAll(".chapter-nav button");
const music = document.getElementById("bgMusic");

function enterWorld() {
  document.getElementById("welcome").hidden = true;
  document.getElementById("mainContent").hidden = false;

  music.play().then(() => {
    document.getElementById("musicButton").textContent = "♫ Music On";
  }).catch(() => {
    document.getElementById("musicButton").textContent = "♫ Play Music";
  });

  showChapter(0);
}

function toggleMusic() {
  if (music.paused) {
    music.play();
    document.getElementById("musicButton").textContent = "♫ Music On";
  } else {
    music.pause();
    document.getElementById("musicButton").textContent = "♫ Music Off";
  }
}

function showChapter(index) {
  if (index < 0 || index >= chapters.length) return;

  currentChapter = index;

  chapters.forEach((chapter, i) => {
    chapter.classList.toggle("active", i === index);
  });

  chapterButtons.forEach((button, i) => {
    button.classList.toggle("selected", i === index);
  });

  document.getElementById("previousButton").disabled = index === 0;
  document.getElementById("nextButton").textContent =
    index === chapters.length - 1 ? "Birthday Surprise ↓" : "Next Chapter →";

  document.getElementById("chapters").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function changeChapter(direction) {
  const next = currentChapter + direction;

  if (next >= chapters.length) {
    document.getElementById("birthday").scrollIntoView({
      behavior: "smooth"
    });
    return;
  }

  showChapter(next);
}

function blowCandles() {
  document.getElementById("cakeMessage").textContent =
    "Your wish is on its way to the universe! ✨💜";
  document.querySelector(".cake").textContent = "🎂💖";
}


/* ==================================
   FLOATING HEARTS & MAGIC SPARKLES
================================== */

document.addEventListener("DOMContentLoaded", function () {

    const symbols = ["♡", "💜", "✨", "💕", "✦"];

    for (let i = 0; i < 22; i++) {
        const particle = document.createElement("span");

        particle.className = "floating-particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.setProperty(
            "--left",
            Math.random() * 100 + "vw"
        );

        particle.style.setProperty(
            "--size",
            (14 + Math.random() * 18) + "px"
        );

        particle.style.setProperty(
            "--duration",
            (9 + Math.random() * 12) + "s"
        );

        particle.style.setProperty(
            "--delay",
            (-Math.random() * 18) + "s"
        );

        document.body.appendChild(particle);
    }

});
