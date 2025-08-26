// Confetti
function fireConfetti() {
  confetti({
    particleCount: 150,
    spread: 90,
    colors: ['#FFD700', '#FF8C00', '#fff'],
    origin: { y: 0.6 }
  });
}
setInterval(fireConfetti, 3000);
fireConfetti();

// Sparkles
for (let i = 0; i < 40; i++) {
  let sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = Math.random() * window.innerWidth + "px";
  sparkle.style.top = Math.random() * window.innerHeight + "px";
  sparkle.style.animationDuration = (3 + Math.random() * 5) + "s";
  document.body.appendChild(sparkle);
}

// Balloons
for (let i = 0; i < 12; i++) {
  let balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * window.innerWidth + "px";
  balloon.style.animationDuration = (6 + Math.random() * 6) + "s";
  document.body.appendChild(balloon);
}

// Music
const music = document.getElementById("music");
const btn = document.getElementById("musicBtn");
let playing = false;
btn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    btn.textContent = "⏸ Pause Music";
  } else {
    music.pause();
    btn.textContent = "▶ Play Music";
  }
  playing = !playing;
});

document.addEventListener("DOMContentLoaded", () => {
  console.log("Halaman surprise sudah siap! 🎉");

  // Animasi kecil waktu gambar diklik
  const image = document.querySelector(".image");
  if (image) {
    image.addEventListener("click", () => {
      image.style.transform = "scale(1.1)";
      setTimeout(() => {
        image.style.transform = "scale(1)";
      }, 500);
    });
  }
});

// Pindah ke main.html
function goToMain() {
  window.location.href = "main.html";
}

// Delay tombol + efek sparkle
window.onload = () => {
  const btn = document.getElementById("welcomeBtn");
  setTimeout(() => {
    btn.classList.add("show");
  }, 2000); // tombol muncul setelah 2 detik

  // bikin sparkle random
  for (let i = 0; i < 50; i++) {
    let sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";
    sparkle.style.animationDuration = (2 + Math.random() * 3) + "s";
    document.body.appendChild(sparkle);
  }
};
