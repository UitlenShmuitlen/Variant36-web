// Константы расчёта Варианта 36
const unitValue = 320;
const extraValue = 70;

// Проверенная функция расчёта из пары 20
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

// Поиск формы и блока для вывода результата
const form = document.querySelector("form");
const result = document.querySelector("#result");

// Перехват отправки формы
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const quantityText = document.querySelector("#quantity").value;
  const select = document.querySelector("#item");
  const itemName = select.options[select.selectedIndex].text;

  // Выбор цены: для Космических шахмат (item3) — 1200 ₽ без добавки, для остальных — по варианту
  const currentUnit = select.value === "item3" ? 1200 : unitValue;
  const currentExtra = select.value === "item3" ? 0 : extraValue;

  const message = getResult(quantityText, currentUnit, currentExtra);
  const suffix = message.startsWith("Итого:") ? " ₽" : "";
  result.textContent = itemName + ". " + message + suffix;
});

form.addEventListener("input", function () {
  result.textContent = "";
});