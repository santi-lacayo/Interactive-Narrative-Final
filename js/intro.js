// Intro: the cards slide by, and Entrar deals them onto the tabla.

const introScreen = document.querySelector("#intro");
const introTrack = document.querySelector(".intro-track");
const introEnterButton = document.querySelector("#intro-enter");
const gameSheet = document.querySelector("main");

const DEAL_TIME = 900; // ms
const DEAL_GAP = 110;

// the cards go in twice so the slideshow can loop without a jump
const deckOrder = STORY.tabla.concat(STORY.tabla);

deckOrder.forEach(function (id, i) {
  const holder = document.createElement("div");
  holder.className = "intro-card";
  // data-deck, not data-card, so flipCard() doesn't grab these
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

  // skip the animation if reduced motion is on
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

// use the copy closest to the middle of the screen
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

// flies a copy of the card from the slideshow to its spot on the tabla
// (measure start and end, put the copy at the end, animate it from the start)
function dealCard(id, delay) {
  const start = pickDeckCard(id);
  const target = document.querySelector(`#tabla [data-card="${id}"]`);

  const startBox = start.getBoundingClientRect();
  const endBox = target.getBoundingClientRect();

  // hide the real card until the copy lands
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

  // fill "backwards" = wait at the start during the delay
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

  // flip it while it flies
  fly.querySelector(".fly-inner").animate(
    [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }],
    { ...timing, fill: "both" }
  );

  // landed
  setTimeout(function () {
    target.classList.remove("waiting");
    fly.remove();
  }, delay + DEAL_TIME);
}
