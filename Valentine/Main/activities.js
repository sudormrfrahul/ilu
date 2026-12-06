const KEY = "valentine-amaya-chiranjit-v1";
const NAMES = { amaya: "Amaya", chiranjit: "Chiranjit" };
const $ = (selector) => document.querySelector(selector);

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.feed)) return saved;
  } catch (error) {
    console.error("Unable to read saved activities.", error);
  }
  return { hearts: { amaya: 0, chiranjit: 0 }, feed: [] };
}

let state = loadState();

function renderFeed() {
  const feed = $("#feed");
  feed.innerHTML = state.feed.length
    ? ""
    : '<li class="empty">Nothing sent yet. Send the first one!</li>';

  state.feed.forEach((entry) => {
    const item = document.createElement("li");
    const text = document.createElement("div");
    const when = new Date(entry.t).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

    text.innerHTML = "<strong></strong><small></small>";
    text.querySelector("strong").textContent =
      `${NAMES[entry.from]} sent ${entry.what} to ${NAMES[entry.to]}` +
      (entry.note ? `: "${entry.note}"` : "");
    text.querySelector("small").textContent = `${entry.day} · ${when}`;
    item.innerHTML = `<span class="em">${entry.em}</span>`;
    item.appendChild(text);
    feed.appendChild(item);
  });
}

$("#clear-feed").addEventListener("click", () => {
  state = { hearts: { amaya: 0, chiranjit: 0 }, feed: [] };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Unable to clear saved activities.", error);
    return;
  }
  renderFeed();
});

renderFeed();
