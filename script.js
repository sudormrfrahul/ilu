/* ===== Valentine's Week: edit DAYS to change titles, messages, colors, featured gifts ===== */
const DAYS = {
  7: {
    name: "Rose Day",
    mood: "Romance",
    emoji: "🌹",
    gift: "rose",
    msg: "A single rose says what words cannot. Happy Rose Day, Amaya & Chiranjit.",
    c: { bg: "#fff4f5", bg2: "#f5cad2", accent: "#a91d3f" },
  },
  8: {
    name: "Propose Day",
    mood: "Hope & excitement",
    emoji: "💍",
    gift: "note",
    msg: "Every great love begins with one brave question, and you both answered yes.",
    c: { bg: "#f6f3ff", bg2: "#e3dcff", accent: "#6541a5" },
  },
  9: {
    name: "Chocolate Day",
    mood: "Sweet joy",
    emoji: "🍫",
    gift: "choc",
    msg: "Life is sweeter with you. Share something delicious today.",
    c: { bg: "#fff8eb", bg2: "#ecd0a8", accent: "#754522" },
  },
  10: {
    name: "Teddy Day",
    mood: "Comfort & tenderness",
    emoji: "🧸",
    gift: "teddy",
    msg: "Soft, cuddly and always there, just like your love.",
    c: { bg: "#fff7ee", bg2: "#f0dfc8", accent: "#8e5a39" },
  },
  11: {
    name: "Promise Day",
    mood: "Trust & commitment",
    emoji: "🤝",
    gift: "note",
    msg: "Promises made with love are the ones that last a lifetime.",
    c: { bg: "#eff8f5", bg2: "#c9e6db", accent: "#226658" },
  },
  12: {
    name: "Hug Day",
    mood: "Warmth & security",
    emoji: "🤗",
    gift: "hug",
    msg: "Home is wherever your arms are. Hold on tight today.",
    c: { bg: "#fff4e8", bg2: "#ffd8b8", accent: "#ba4b2d" },
  },
  13: {
    name: "Kiss Day",
    mood: "Passion",
    emoji: "💋",
    gift: "heart",
    msg: "A kiss is a promise whispered without words.",
    c: { bg: "#fff0f6", bg2: "#f3bdd4", accent: "#a81d5d" },
  },
  14: {
    name: "Valentine's Day",
    mood: "Deep love",
    emoji: "❤️",
    gift: "bouquet",
    msg: "Today, and every day, the world is a little brighter with you two in it.",
    c: { bg: "#fff0ef", bg2: "#f4b8c0", accent: "#991537" },
  },
};
// Default look when the date is outside Feb 7-14
const GENERAL = {
  name: "Valentine's Celebration",
  emoji: "💞",
  gift: "heart",
  msg: "A celebration of Amaya & Chiranjit and the love they share.",
  c: { bg: "#fff4ee", bg2: "#fde0e4", accent: "#c2294a" },
};
const FIRST_VALENTINE_WEEK = new Date(2027, 1, 7);

const GIFTS = [
  { id: "rose", em: "🌹", label: "Rose" },
  { id: "bouquet", em: "💐", label: "Bouquet" },
  { id: "teddy", em: "🧸", label: "Teddy bear" },
  { id: "choc", em: "🍫", label: "Chocolates" },
  { id: "hug", em: "🤗", label: "Warm hug" },
  { id: "note", em: "💌", label: "Sweet note" },
  { id: "heart", em: "💖", label: "Heart" },
];
const NAMES = { amaya: "Amaya", chiranjit: "Chiranjit" };
const KEY = "valentine-amaya-chiranjit-v1"; // localStorage key
const currentUser = sessionStorage.getItem("valentine-user");

const $ = (s) => document.querySelector(s);
let state = load(); // { hearts:{amaya,chiranjit}, feed:[] }
let selectedGift = null;
let displayedDate = null;

/* ---------- Persistence ---------- */
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.feed) return s;
  } catch (e) {}
  return { hearts: { amaya: 0, chiranjit: 0 }, feed: [] };
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {}
}

/* ---------- Day / theme logic ---------- */
function todayKey(date = new Date()) {
  if (date < FIRST_VALENTINE_WEEK) return null;
  return date.getMonth() === 1 && date.getDate() >= 7 && date.getDate() <= 14
    ? date.getDate()
    : null;
}
function applyDay() {
  const now = new Date();
  const key = todayKey(now);
  const day = key ? DAYS[key] : GENERAL;
  const dateId = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  if (dateId !== displayedDate) {
    selectedGift = null;
    displayedDate = dateId;
  }
  const r = document.documentElement.style;
  r.setProperty("--bg", day.c.bg);
  r.setProperty("--bg2", day.c.bg2);
  r.setProperty("--accent", day.c.accent);
  r.setProperty("--accent-soft", day.c.bg2);
  $("#day-title").textContent = day.name;
  $("#day-message").textContent = day.msg;
  $("#day-emoji").textContent = day.emoji;
  $("#day-date").textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(now);
  $("#mode-banner").textContent = key ? `Today: ${day.name} · ${day.mood}` : "";
  renderGifts(day.gift);
}

/* ---------- Gifts ---------- */
function renderGifts(featured) {
  const grid = $("#gift-grid");
  grid.innerHTML = "";
  GIFTS.forEach((g) => {
    const b = document.createElement("button");
    b.className =
      "gift" +
      (g.id === featured ? " featured" : "") +
      (g.id === selectedGift ? " selected" : "");
    b.innerHTML = `<span class="em">${g.em}</span>${g.label}`;
    b.onclick = () => {
      selectedGift = g.id;
      renderGifts(featured);
    };
    grid.appendChild(b);
  });
  if (!selectedGift) {
    selectedGift = featured;
    renderGifts(featured);
  } // preselect the day's pick
}
function dayLabel() {
  const key = todayKey();
  return key ? DAYS[key].name : "Valentine's";
}
function addFeed(entry) {
  state.feed.unshift(entry);
  state.feed = state.feed.slice(0, 50);
  save();
  renderCounts();
}
function renderCounts() {
  $("#count-amaya").textContent = state.hearts.amaya;
  $("#count-chiranjit").textContent = state.hearts.chiranjit;
}

/* ---------- Animations ---------- */
function flyHeart(from, to, emoji = "❤️") {
  const a = $(`#photo-${from}`).getBoundingClientRect();
  const b = $(`#photo-${to}`).getBoundingClientRect();
  const h = document.createElement("div");
  h.className = "flying";
  h.textContent = emoji;
  h.style.left = a.left + a.width / 2 - 16 + "px";
  h.style.top = a.top + a.height / 2 - 16 + "px";
  document.body.appendChild(h);
  requestAnimationFrame(() => {
    h.style.transform = `translate(${b.left - a.left}px, ${b.top - a.top - 40}px) scale(1.6)`;
    h.style.opacity = "0.2";
  });
  setTimeout(() => {
    h.remove();
    const c = $(`#card-${to}`);
    c.classList.remove("received");
    void c.offsetWidth;
    c.classList.add("received");
  }, 1100);
}
function burst(emoji) {
  const el = $("#burst");
  el.innerHTML = `<span class="big">${emoji}</span>`;
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.className = "bit";
    s.textContent = i % 2 ? emoji : "💗";
    const ang = (i / 14) * Math.PI * 2,
      dist = 90 + Math.random() * 90;
    s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
    el.appendChild(s);
  }
  setTimeout(() => (el.innerHTML = ""), 1400);
}
function ambientHearts() {
  // gentle background hearts
  const layer = $("#hearts-layer");
  setInterval(() => {
    if (document.hidden) return;
    const h = document.createElement("span");
    h.className = "drift";
    h.textContent = ["💗", "🌸"][Math.floor(Math.random() * 3)];
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 14 + Math.random() * 18 + "px";
    h.style.animationDuration = 8 + Math.random() * 6 + "s";
    layer.appendChild(h);
    setTimeout(() => h.remove(), 15000);
  }, 1200);
}

/* ---------- Events ---------- */
document.querySelectorAll(".photo-btn").forEach((btn) => {
  const profileUser = btn.dataset.from;
  const isOwnProfile = profileUser === currentUser;
  const otherUser = currentUser === "amaya" ? "chiranjit" : "amaya";
  const hint = btn.closest(".card").querySelector(".hint");

  btn.disabled = !isOwnProfile;
  btn.setAttribute(
    "aria-label",
    isOwnProfile
      ? `Your profile: send a heart to ${NAMES[otherUser]}`
      : `${NAMES[profileUser]}'s profile. Only they can send a heart from it.`,
  );
  hint.textContent = isOwnProfile
    ? `Tap your photo to send ${NAMES[otherUser]} a heart`
    : `Only ${NAMES[profileUser]} can send a heart from this profile`;

  btn.addEventListener("click", () => {
    if (!isOwnProfile) return;
    const from = currentUser;
    const to = otherUser;
    flyHeart(from, to);
    state.hearts[to]++;
    const msg = `${NAMES[from]} sent a heart to ${NAMES[to]}!`;
    $("#status").textContent = msg + " 💕";
    addFeed({
      from,
      to,
      what: "a heart",
      em: "❤️",
      note: "",
      day: dayLabel(),
      t: Date.now(),
    });
  });
});

$("#send-gift").addEventListener("click", () => {
  const g = GIFTS.find((x) => x.id === selectedGift);
  if (!g) return;
  const from = document.querySelector("input[name=dir]:checked").value,
    to = from === "amaya" ? "chiranjit" : "amaya";
  const note = $("#gift-note").value.trim();
  burst(g.em);
  flyHeart(from, to, g.em);
  $("#status").textContent =
    `${NAMES[from]} sent ${g.label.toLowerCase()} to ${NAMES[to]}! ${g.em}`;
  addFeed({
    from,
    to,
    what: `a ${g.label.toLowerCase()}`,
    em: g.em,
    note,
    day: dayLabel(),
    t: Date.now(),
  });
  $("#gift-note").value = "";
});

/* ---------- Init ---------- */
function scheduleDayChange() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  window.setTimeout(() => {
    applyDay();
    scheduleDayChange();
  }, midnight.getTime() - now.getTime());
}

applyDay();
renderCounts();
ambientHearts();
scheduleDayChange();
