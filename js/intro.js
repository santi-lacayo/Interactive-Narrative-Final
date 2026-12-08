// intro

const introScreen = document.querySelector("#intro");
const introTrack = document.querySelector(".intro-track");
const introEnterButton = document.querySelector("#intro-enter");
const gameSheet = document.querySelector("main");

const DEAL_TIME = 900; // ms
const DEAL_GAP = 110;

const deckOrder = STORY.tabla.concat(STORY.tabla);

deckOrder.forEach(function (id, i) {
  const holder = document.createElement("div");
  holder.className = "intro-card";
  holder.dataset.deck = id;
  holder.style.setProperty("--tilt", i % 2 === 0 ? "-3deg" : "3deg");

  const img = document.createElement("img");
  img.src = `assets/cards/fronts/${id}.webp`;
  img.alt = "";

  holder.appendChild(img);
  introTrack.appendChild(holder);
});

introEnterButton.focus();

// Entrar
introEnterButton.addEventListener("click", function () {
  introEnterButton.disabled = true;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    finishIntro();
    return;
  }

  introScreen.classList.add("leaving");

  STORY.tabla.forEach(function (id, i) {
    dealCard(id, i * DEAL_GAP);
  });

  setTimeout(finishIntro, STORY.tabla.length * DEAL_GAP + DEAL_TIME);
});

function finishIntro() {
  introScreen.hidden = true;
  gameSheet.inert = false;
}

function pickDeckCard(id) {
  const copies = document.querySelectorAll(`.intro-card[data-deck="${id}"]`);
  const middle = window.innerWidth / 2;
  let best = copies[0];
  let bestDistance = Infinity;

  copies.forEach(function (copy) {
    const box = copy.getBoundingClientRect();
    const distance = Math.abs(box.left + box.width / 2 - middle);
    if (distance < bestDistance) {
      best = copy;
      bestDistance = distance;
    }
  });

  return best;
}

// fly a card to the tabla
function dealCard(id, delay) {
  const start = pickDeckCard(id);
  const target = document.querySelector(`#tabla [data-card="${id}"]`);

  const startBox = start.getBoundingClientRect();
  const endBox = target.getBoundingClientRect();

  target.classList.add("waiting");

  const fly = document.createElement("div");
  fly.className = "fly";
  fly.innerHTML = `
    <div class="fly-inner">
      <img class="front" src="assets/cards/fronts/${id}.webp" alt="">
      <img class="back" src="assets/cards/backs/back_${id}.webp" alt="">
    </div>`;
  fly.style.left = endBox.left + "px";
  fly.style.top = endBox.top + "px";
  fly.style.width = endBox.width + "px";
  fly.style.height = endBox.height + "px";
  document.body.appendChild(fly);

  const moveX = startBox.left + startBox.width / 2 - (endBox.left + endBox.width / 2);
  const moveY = startBox.top + startBox.height / 2 - (endBox.top + endBox.height / 2);
  const scale = start.offsetWidth / endBox.width;
  const tilt = start.style.getPropertyValue("--tilt");

  const timing = {
    duration: DEAL_TIME,
    delay: delay,
    easing: "cubic-bezier(0.6, 0, 0.2, 1)",
    fill: "backwards",
  };

  fly.animate(
    [
      { transform: `translate(${moveX}px, ${moveY}px) scale(${scale}) rotate(${tilt})` },
      { transform: "none" },
    ],
    timing
  );

  fly.querySelector(".fly-inner").animate(
    [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }],
    { ...timing, fill: "both" }
  );

  setTimeout(function () {
    target.classList.remove("waiting");
    fly.remove();
  }, delay + DEAL_TIME);
}
