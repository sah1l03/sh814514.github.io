const root = document.documentElement;
const themeButton = document.getElementById("themeBtn");
const themeStatus = document.getElementById("themeStatus");
const menuButton = document.getElementById("menuBtn");
const nav = document.getElementById("navLinks");
const mobile = window.matchMedia("(max-width: 43rem)");
const themes = [
  { id: "midnight", name: "Midnight" },
  { id: "pacific", name: "Pacific" },
  { id: "forest", name: "Forest" },
  { id: "steel", name: "Steel" }
];

let themeIndex = 0;
try {
  const saved = localStorage.getItem("sahil-portfolio-theme");
  const savedIndex = themes.findIndex(theme => theme.id === saved);
  if (savedIndex >= 0) themeIndex = savedIndex;
} catch {
  // The theme control also works when the browser disables local storage.
}

function applyTheme() {
  const current = themes[themeIndex];
  const next = themes[(themeIndex + 1) % themes.length];
  root.dataset.theme = current.id;
  themeButton.title = current.name + " theme. Switch to " + next.name;
  themeButton.setAttribute("aria-label", themeButton.title);
}

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

applyTheme();
root.classList.add("enhanced");
themeButton.hidden = false;
menuButton.hidden = false;

themeButton.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  applyTheme();
  themeStatus.textContent = themes[themeIndex].name + " theme selected.";
  try {
    localStorage.setItem("sahil-portfolio-theme", themes[themeIndex].id);
  } catch {
    // Keep the selected theme for this visit.
  }
});

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
mobile.addEventListener("change", () => setMenu(false));
