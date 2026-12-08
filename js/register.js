// Guest register. Every fragment you read is saved here as a note:
// { who: "la_dama", time: "Sat 08:00", text: "...", source: "Round 1" }
const notes = [];

const ETIENNE_VERSION = "Étienne's version";
const DAY_NAMES = { Fri: "Viernes 11 de octubre", Sat: "Sábado 12 de octubre" };

const register = document.querySelector("#register");
const registerOpenButton = document.querySelector("#register-open");
const tabGuests = document.querySelector("#tab-guests");
const tabTimeline = document.querySelector("#tab-timeline");
const guestsView = document.querySelector("#register-guests");
const timelineView = document.querySelector("#register-timeline");
const registerBody = document.querySelector(".register-body");

// main.js calls this

function addNote(note) {
  const alreadyThere = notes.some(function (n) {
    return n.who === note.who && n.time === note.time && n.text === note.text;
  });
  if (alreadyThere) {
    return;
  }

  notes.push(note);
  // red dot on the button
  registerOpenButton.classList.add("has-new");
}

// sorting the text also sorts by time ("Fri 23:30" comes before "Sat 07:00")
function sortByTime(list) {
  return list.slice().sort(function (a, b) {
    return a.time.localeCompare(b.time);
  });
}

// guests tab

function renderGuests() {
  const byRoom = STORY.tabla.slice().sort(function (a, b) {
    return STORY.cards[a].room - STORY.cards[b].room;
  });

  guestsView.innerHTML = byRoom
    .map(function (id) {
      const card = STORY.cards[id];
      // Étienne's version only shows in the timeline
      const theirNotes = sortByTime(
        notes.filter(function (note) {
          return note.who === id && note.source !== ETIENNE_VERSION;
        })
      );

      let noteList = `<p class="no-notes">Nothing written yet.</p>`;
      if (theirNotes.length > 0) {
        noteList = `<ul class="guest-notes">${theirNotes.map(guestNote).join("")}</ul>`;
      }

      return `
        <article class="guest">
          <img class="guest-card" src="assets/cards/fronts/${id}.webp" alt="${card.name}">
          <div class="guest-info">
            <p class="label guest-room">Room ${card.room} · ${card.number} · ${card.name}</p>
            <h3 class="guest-name">${card.guest}</h3>
            <p class="guest-tag">${card.tag}</p>
            ${noteList}
          </div>
        </article>`;
    })
    .join("");
}

function guestNote(note) {
  return `
    <li>
      <span class="note-time">${formatTime(note.time)}</span>
      <span class="note-text">${note.text}</span>
    </li>`;
}

// timeline tab

function renderTimeline() {
  if (notes.length === 0) {
    timelineView.innerHTML = `<p class="no-notes">Nothing written yet. Every card I sing ends up here.</p>`;
    return;
  }

  let lastDay = "";

  timelineView.innerHTML = sortByTime(notes)
    .map(function (note) {
      const card = STORY.cards[note.who];
      const isVersion = note.source === ETIENNE_VERSION;

      // new heading when the day changes
      const day = note.time.split(" ")[0];
      let dayHeading = "";
      if (day !== lastDay) {
        dayHeading = `<h3 class="label timeline-day">${DAY_NAMES[day]}</h3>`;
        lastDay = day;
      }

      return `${dayHeading}
        <div class="entry ${isVersion ? "is-version" : ""}">
          <span class="entry-time">${formatTime(note.time)}</span>
          <div>
            <p class="label entry-who">${card.name} · ${note.source}</p>
            <p class="entry-text">${note.text}</p>
          </div>
        </div>`;
    })
    .join("");
}

// open, close and tabs

function showTab(which) {
  const guests = which === "guests";
  guestsView.hidden = !guests;
  timelineView.hidden = guests;
  tabGuests.classList.toggle("active", guests);
  tabTimeline.classList.toggle("active", !guests);
  tabGuests.setAttribute("aria-selected", guests);
  tabTimeline.setAttribute("aria-selected", !guests);
  registerBody.scrollTop = 0;
}

registerOpenButton.addEventListener("click", function () {
  renderGuests();
  renderTimeline();
  registerBody.scrollTop = 0;
  registerOpenButton.classList.remove("has-new");
  register.showModal();
});

document.querySelector("#register-close").addEventListener("click", function () {
  register.close();
});

// click outside to close
register.addEventListener("click", function (event) {
  if (event.target === register) {
    register.close();
  }
});

tabGuests.addEventListener("click", function () {
  showTab("guests");
});

tabTimeline.addEventListener("click", function () {
  showTab("timeline");
});
