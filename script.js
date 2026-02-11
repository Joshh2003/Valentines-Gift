const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const floatingContainer = document.querySelector(".floating-container");

let yesScale = 1;

/* NO button dodge + YES grow */
if (noBtn) {
  function dodge() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 120 - 60;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;
  }

  noBtn.addEventListener("mouseover", dodge);
  noBtn.addEventListener("touchstart", dodge);

  yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
  });
}

/* Floating Hearts + Tulips */
const symbols = ["💖", "🌷"];

function createFloating() {
  const item = document.createElement("span");
  item.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
  item.style.left = Math.random() * 100 + "vw";
  item.style.animationDuration = (Math.random() * 3 + 5) + "s";

  floatingContainer.appendChild(item);

  setTimeout(() => {
    item.remove();
  }, 8000);
}

setInterval(createFloating, 400);
