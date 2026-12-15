const catalog = [
  {
    position: 1,
    name: "Фонарь",
    specs: "Три режима · 1 комплект",
    description: "Свет для вечерней прогулки",
    image: "images/catalog-lantern.jpeg"
  },
  {
    position: 2,
    name: "Рюкзак",
    specs: "30 литров · 1 комплект",
    description: "Для вещей и короткого маршрута",
    image: "images/catalog-backpack.jpeg"
  },
  {
    position: 3,
    name: "Космические шахматы",
    specs: "1200 ₽ · 1 комплект",
    description: "Настольная игра для двоих",
    image: "images/catalog-mat.png"
  }
];

function filterByText(items, query) {
  const norm = query.trim().toLowerCase();
  return norm === "" ? items : items.filter(i => i.name.toLowerCase().includes(norm));
}

const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");

function renderCatalog(items) {
  catalogList.replaceChildren();
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h2");
    title.textContent = item.name;

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;

    const specs = document.createElement("p");
    specs.textContent = item.specs;

    const description = document.createElement("p");
    description.textContent = item.description;

    card.append(title, img, specs, description);
    catalogList.append(card);
  }
  statusText.textContent = items.length === 0 ? "Ничего не найдено" : "Показано: " + items.length + " из " + catalog.length;
}

renderCatalog(catalog);
document.querySelector("#search").addEventListener("input", e => renderCatalog(filterByText(catalog, e.target.value)));