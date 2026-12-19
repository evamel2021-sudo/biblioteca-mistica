const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const favoritesPanel = document.querySelector(".favorites-panel");
const panelBackdrop = document.querySelector(".panel-backdrop");
const favoritesButtons = document.querySelectorAll(".favorites-button, .favorites-link");
const favoritesClose = document.querySelector(".panel-close");
const favoritesCount = document.querySelector(".favorites-count");
const favoritesList = document.querySelector(".favorites-list");
const favoritesEmpty = document.querySelector(".favorites-empty");
const searchInput = document.querySelector("#site-search");

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem("biblioteca-mistica-favoritos")) || [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem("biblioteca-mistica-favoritos", JSON.stringify(favorites));
  renderFavorites();
}

function renderFavorites() {
  const favorites = getFavorites();
  favoritesCount.hidden = favorites.length === 0;
  favoritesCount.textContent = favorites.length;
  favoritesEmpty.hidden = favorites.length > 0;
  favoritesList.innerHTML = "";

  favorites.forEach((item) => {
    const entry = document.createElement("div");
    entry.textContent = item;
    favoritesList.appendChild(entry);
  });
}

function openFavorites() {
  favoritesPanel.classList.add("open");
  favoritesPanel.setAttribute("aria-hidden", "false");
  panelBackdrop.hidden = false;
  document.body.classList.add("panel-open");
  favoritesClose.focus();
}

function closeFavorites() {
  favoritesPanel.classList.remove("open");
  favoritesPanel.setAttribute("aria-hidden", "true");
  panelBackdrop.hidden = true;
  document.body.classList.remove("panel-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

favoritesButtons.forEach((button) => button.addEventListener("click", openFavorites));
favoritesClose.addEventListener("click", closeFavorites);
panelBackdrop.addEventListener("click", closeFavorites);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeFavorites();
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  document.querySelectorAll(".collection-card").forEach((card) => {
    card.hidden = query.length > 0 && !card.textContent.toLowerCase().includes(query);
  });
});

renderFavorites();
