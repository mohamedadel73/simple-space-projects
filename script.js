document.querySelectorAll(".planet").forEach(p => {
  p.addEventListener("click", () => {
    alert(`You clicked on ${p.querySelector("h2").textContent}!`);
  });
});

function toggleMusic() {
  const audio = document.querySelector("audio");
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  } ;}
