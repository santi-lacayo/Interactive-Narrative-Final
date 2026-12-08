const tabla = document.querySelector("#tabla");

STORY.tabla.forEach(function (id) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.card = id;

  const inner = document.createElement("div");
  inner.className = "card-inner";

  const img = document.createElement("img");
  img.className = "back";
  img.src = `assets/cards/backs/back_${id}.webp`;
  img.alt = "Face-down card";

  const front = document.createElement("img");
  front.className = "front";
  front.src = `assets/cards/fronts/${id}.webp`;
  front.alt = "Face-up card";

  inner.appendChild(img);
  inner.appendChild(front);
  card.appendChild(inner);
  card.addEventListener("click", function () {
    handleCardClick(id);
  });
  tabla.appendChild(card);
});

function flipCard(id) {
  const card = document.querySelector(`[data-card="${id}"]`);
  card.classList.add("flipped");
}

function unflipCard(id) {
  const card = document.querySelector(`[data-card="${id}"]`);
  card.classList.remove("flipped");
}
const callerText = document.querySelector("#caller-text");
const nextButton = document.querySelector("#next");
const callerLabel = document.querySelector("#caller-label");
const clock = document.querySelector("#clock");
const loteriaButton = document.querySelector("#loteria");
let step = 0;
const drawnCards = [];
const suspects = [];
let gameOver = false;

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function shuffle(list) {
  const copy = list.slice();

  for (let i = copy.length - 1; i > 0; i = i - 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }

  return copy;
}

function makeRound(round) {
  const order = shuffle(STORY.tabla);

  return order.map(function (id) {
    return { draw: id, round: round, deal: [id], light: [id] };
  });
}

function formatTime(time) {
  const parts = time.split(" "); // "Sat 08:45" becomes ["Sat", "08:45"]
  const hm = parts[1].split(":");
  let hour = Number(hm[0]);
  const minutes = hm[1];

  const ampm = hour < 12 ? "am" : "pm";

  // 13 becomes 1, 0 becomes 12
  hour = hour % 12;
  if (hour === 0) {
    hour = 12;
  }

  return `${hour}:${minutes} ${ampm}`;
}

function showDraw(current) {
  const card = STORY.cards[current.draw];
  const fragment = card["round" + current.round];

  callerLabel.textContent = `${card.number} · ${card.name}`;
  clock.textContent = formatTime(fragment.time);
  callerText.textContent = `${card.verseEs}
${card.verseEn}

${formatTime(fragment.time)}
${fragment.text}`;

  if (!drawnCards.includes(current.draw)) {
    drawnCards.push(current.draw);
  }

  // add it to the guest register
  addNote({
    who: current.draw,
    time: fragment.time,
    text: fragment.text,
    source: "Round " + current.round,
  });
}

// double click = two clicks on the same card within 350ms
let lastClickId = null;
let lastClickTime = 0;

function handleCardClick(id) {
  const now = Date.now();

  if (id === lastClickId && now - lastClickTime < 350) {
    suspect(id);
    lastClickId = null;
  } else {
    lastClickId = id;
    lastClickTime = now;
  }
}

function findLine() {
  return LINES.find(function (line) {
    return line.every(function (position) {
      return suspects.includes(STORY.tabla[position]);
    });
  });
}

function suspect(id) {
  // game over
  if (gameOver) {
    return;
  }
  // not drawn yet
  if (!drawnCards.includes(id)) {
    return;
  }
  // already suspected
  if (suspects.includes(id)) {
    return;
  }
  // max 4
  if (suspects.length >= 4) {
    return;
  }

  suspects.push(id);
  const card = document.querySelector(`[data-card="${id}"]`);
  card.classList.add("suspect");
  updateSuspectCount();

  const line = findLine();
  if (line) {
    loteriaButton.hidden = false;
  } else if (suspects.length === 4) {
    endGame("official", []);
  }
}

function updateSuspectCount() {
  const left = 4 - suspects.length;
  document.querySelector(
    "#suspect-count"
  ).textContent = `Suspicions left: ${left}`;
}

function chooseEnding(ids) {
  if (ids.includes("el_valiente") && ids.includes("la_bandera") && ids.includes("el_catrin")) {
    return "truth";
  }
  if (ids.includes("el_cotorro")) {
    return "journalist";
  }
  if (ids.includes("la_bandera")) {
    return "government";
  }
  return "official";
}

function endGame(key, ids) {
  gameOver = true;
  loteriaButton.hidden = true;
  document.querySelector("#suspect-count").textContent = "";

  ids.forEach(function (id) {
    const card = document.querySelector(`[data-card="${id}"]`);
    card.classList.add("flipped", "accused");
  });

  // swap in the ending, then the report and history
  script = STORY.endings[key].concat(STORY.report, STORY.history);
  step = 0;
  nextButton.hidden = false;

  nextButton.click();
}

let script = STORY.intro.concat(
  STORY.prologue,
  STORY.rules,
  makeRound(1),
  STORY.between,
  makeRound(2)
);

nextButton.addEventListener("click", function () {
  if (step >= script.length) {
    if (!gameOver) {
      // cards ran out, nobody called it
      endGame("official", []);
      return;
    }
    nextButton.hidden = true;
    return;
  }
  const current = script[step];

  callerText.scrollTop = 0;
  if (current.draw) {
    showDraw(current);
    updateSuspectCount();
  } else {
    callerLabel.textContent = current.title || "El cantor";
    callerText.textContent = current.text;
  }

  if (current.deal) {
    current.deal.forEach(function (id) {
      flipCard(id);
    });
  }
  if (current.flipDown) {
    current.flipDown.forEach(function (id) {
      unflipCard(id);
    });
  }
  document.querySelectorAll(".card.lit").forEach(function (card) {
    card.classList.remove("lit");
  });
  if (current.light) {
    current.light.forEach(function (id) {
      const card = document.querySelector(`[data-card="${id}"]`);
      card.classList.add("lit");
    });
  }
  // Étienne's version notes for the register
  if (current.notes) {
    current.notes.forEach(function (note) {
      addNote(note);
    });
  }
  if (current.clock) {
    clock.textContent = current.clock;
  }

  step = step + 1;
});

loteriaButton.addEventListener("click", function () {
  const line = findLine();
  const ids = line.map(function (position) {
    return STORY.tabla[position];
  });
  endGame(chooseEnding(ids), ids);
});
