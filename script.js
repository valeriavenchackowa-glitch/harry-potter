const characters = [
  {
    id: 1,
    name: "Гермиона Грейнджер",
    actor: "Эмма Уотсон",
    gender: "женский",
    house: "Гриффиндор",
    wand: "драконья сердечная жила",
    alive: "да",
    image: "images/hermione-granger.jpg"
  },
  {
    id: 2,
    name: "Драко Малфой",
    actor: "Том Фелтон",
    gender: "мужской",
    house: "Слизерин",
    wand: "волос единорога",
    alive: "да",
    image: "images/draco-malfoy.jpg"
  },
  {
    id: 3,
    name: "Гарри Поттер",
    actor: "Дэниел Рэдклифф",
    gender: "мужской",
    house: "Гриффиндор",
    wand: "перо феникса",
    alive: "да",
    image: "images/harry-potter.jpg"
  },
  {
    id: 4,
    name: "Рон Уизли",
    actor: "Руперт Гринт",
    gender: "мужской",
    house: "Гриффиндор",
    wand: "волос единорога",
    alive: "да",
    image: "images/ron-weasley.jpg"
  },
  {
    id: 5,
    name: "Луна Лавгуд",
    actor: "Эванна Линч",
    gender: "женский",
    house: "Когтевран",
    wand: "не указано",
    alive: "да",
    image: "images/luna-lovegood.jpg"
  },
  {
    id: 6,
    name: "Седрик Диггори",
    actor: "Роберт Паттинсон",
    gender: "мужской",
    house: "Пуффендуй",
    wand: "волос единорога",
    alive: "нет",
    image: "images/cedrik-diggori.jpg"
  }
];

const grid = document.getElementById("characterGrid");
const searchInput = document.getElementById("searchInput");
const houseSelect = document.getElementById("houseSelect");
const emptyState = document.getElementById("emptyState");
const resultsInfo = document.getElementById("resultsInfo");
const favoritesButton = document.getElementById("favoritesButton");
const favoritesButtonText = document.getElementById("favoritesButtonText");
const favoritesCount = document.getElementById("favoritesCount");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const backLink = document.getElementById("backLink");
const filters = document.getElementById("filters");

let likedIds = JSON.parse(localStorage.getItem("hp-liked-characters") || "[]");
let showingFavorites = false;

function saveFavorites() {
  localStorage.setItem("hp-liked-characters", JSON.stringify(likedIds));
}

function updateFavoritesCount() {
  favoritesCount.textContent = likedIds.length;
}

function createCard(character) {
  const isLiked = likedIds.includes(character.id);
  const card = document.createElement("article");
  card.className = "character-card";

  const image = document.createElement("img");
  image.className = "character-photo";
  image.src = character.image;
  image.alt = character.name;
  image.loading = "lazy";
  image.onerror = () => {
    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.textContent = `Добавьте фото: ${character.image.split("/").pop()}`;
    image.replaceWith(placeholder);
  };

  const heart = document.createElement("button");
  heart.className = `heart-button${isLiked ? " is-liked" : ""}`;
  heart.type = "button";
  heart.setAttribute("aria-label", isLiked ? "Убрать из избранного" : "Добавить в избранное");
  heart.innerHTML = `<span>${isLiked ? "♥" : "♡"}</span>`;
  heart.addEventListener("click", () => toggleFavorite(character.id));

  const info = document.createElement("div");
  info.className = "character-info";
  info.innerHTML = `
    <h2>${character.name}</h2>
    <p>Актёр: ${character.actor}</p>
    <p>Пол: ${character.gender}</p>
    <p>Факультет: ${character.house}</p>
    <p>Сердцевина палочки: ${character.wand}</p>
    <p>Жив(а): ${character.alive}</p>
  `;

  card.append(image, heart, info);
  return card;
}

function renderCharacters() {
  const query = searchInput.value.trim().toLocaleLowerCase("ru");
  const selectedHouse = houseSelect.value;

  let filtered = characters.filter(character => {
    const matchesSearch =
      character.name.toLocaleLowerCase("ru").includes(query) ||
      character.actor.toLocaleLowerCase("ru").includes(query);
    const matchesHouse = !selectedHouse || character.house === selectedHouse;
    const matchesFavorites = !showingFavorites || likedIds.includes(character.id);
    return matchesSearch && matchesHouse && matchesFavorites;
  });

  grid.replaceChildren(...filtered.map(createCard));
  emptyState.hidden = filtered.length !== 0;
  resultsInfo.textContent = `Найдено персонажей: ${filtered.length}`;
  updateFavoritesCount();
}

function toggleFavorite(id) {
  likedIds = likedIds.includes(id)
    ? likedIds.filter(item => item !== id)
    : [...likedIds, id];
  saveFavorites();
  renderCharacters();
}

function showAllCharacters() {
  showingFavorites = false;
  pageTitle.textContent = "Гарри Поттер";
  pageSubtitle.textContent = "Все персонажи волшебной вселенной Гарри Поттера.";
  backLink.hidden = true;
  filters.hidden = false;
  favoritesButtonText.textContent = "Избранное";
  renderCharacters();
}

function showLikedCharacters() {
  showingFavorites = true;
  pageTitle.textContent = "Избранное";
  pageSubtitle.textContent = "Твои любимые персонажи волшебной вселенной Гарри Поттера.";
  backLink.hidden = false;
  filters.hidden = true;
  favoritesButtonText.textContent = "Все персонажи";
  renderCharacters();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

searchInput.addEventListener("input", renderCharacters);
houseSelect.addEventListener("change", renderCharacters);
favoritesButton.addEventListener("click", () => {
  if (showingFavorites) showAllCharacters();
  else showLikedCharacters();
});
backLink.addEventListener("click", event => {
  event.preventDefault();
  showAllCharacters();
});

renderCharacters();
