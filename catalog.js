// Функция проверки и расчёта из пары 20
function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") {
    return "Ошибка: укажите количество";
  }

  const quantity = Number(quantityText);

  if (!Number.isFinite(quantity)) {
    return "Ошибка: введите число";
  }

  if (quantity <= 0) {
    return "Ошибка: нужно положительное целое количество";
  }

  if (!Number.isInteger(quantity)) {
    return "Ошибка: нужно положительное целое количество";
  }

  const totalAmount = unitAmount * quantity + extraAmount;
  return "Итого: " + totalAmount;
}

// Массив из трёх объектов каталога (Вариант 36)
const catalog = [
  {
    position: 1,
    name: "Фонарь",
    specs: "Три режима · 1 комплект",
    description: "Свет для вечерней прогулки"
  },
  {
    position: 2,
    name: "Рюкзак",
    specs: "30 литров · 1 комплект",
    description: "Для вещей и короткого маршрута"
  },
  {
    position: 3,
    name: "Коврик",
    specs: "180 см · 1 комплект",
    description: "Для остановки и отдыха на природе"
  }
];

// Данные выбора и расчёта
let selectedName = "Фонарь";
let quantityText = "4";
const unitValue = 320;
const extraValue = 70;

let foundCount = 0;

console.log("Записей:", catalog.length);

// Обход каталога и расчёт для выбранной записи
for (const item of catalog) {
  console.log(item.position + ". " + item.name);
  console.log("Характеристика:", item.specs);
  console.log("Описание:", item.description);

  if (item.name === selectedName) {
    foundCount = foundCount + 1;
    console.log("Выбрано для расчёта:", item.name);
    const message = getResult(quantityText, unitValue, extraValue);
    console.log(message);
    console.log("Единица расчёта: усл. руб.");
  }
}

console.log("Найдено записей:", foundCount);

if (foundCount === 0) {
  console.log("Запись не найдена:", selectedName);
}

if (foundCount > 1) {
  console.log("Проверьте повторяющиеся названия");
}

// === ПАРА 22: Обработка списка и проверки в консоли ===

// 1. Таблица каталога
console.table(catalog);

// 2. Список названий (map)
const names = catalog.map(item => item.name);
console.log("Массив названий:", names, "Всего:", names.length);

// 3. Отбор записей по условию (filter)
const filteredItems = catalog.filter(item => item.name.includes("Фон"));
console.log("Отобрано по части слова (\"Фон\"):", filteredItems.length, filteredItems.map(item => item.name));

// 4. Поиск одной записи (find)
const targetName = "Фонарь";
const foundItem = catalog.find(item => item.name === targetName);
if (foundItem) {
  console.log("Найдена запись:", foundItem.name, "|", foundItem.specs, "|", foundItem.description);
} else {
  console.log("Запись не найдена");
}

// 5. Функция фильтрации по тексту (без учёта регистра и лишних пробелов)
function filterByText(items, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") {
    return items;
  }
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// Проверки функции filterByText для разных запросов
console.log("Поиск (пустой запрос):", filterByText(catalog, "").length);
console.log("Поиск (\"фон\"):", filterByText(catalog, "фон"));
console.log("Поиск (\"  РЮК  \"):", filterByText(catalog, "  РЮК  ").length);
console.log("Поиск (\"нет такого\"):", filterByText(catalog, "нет такого"));

// === ПАРА 23: DOM и события ===

const status = document.querySelector("#status");
const namesList = document.querySelector("#names");
const showButton = document.querySelector("#show-names");
const form = document.querySelector("form");

// 1. Для главной страницы: вывод информации в #status и список по кнопке
if (status && namesList && showButton) {
  const first = catalog[0].name;
  status.textContent = first + " — " + catalog.length + " записей";

  function renderNames() {
    namesList.replaceChildren();
    for (const item of catalog) {
      const line = document.createElement("li");
      line.textContent = item.name;
      namesList.append(line);
    }
  }

  showButton.addEventListener("click", renderNames);
}

// 2. Для страницы формы: перехват отправки без перезагрузки
if (form && status) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "Форма отправлена";
  });
}
