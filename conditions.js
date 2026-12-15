console.log("Расчёт моего приложения");

// Исходные данные Варианта 36 (Снаряжение рядом)
const itemName = "Фонарь";
let quantityText = "4"; // количество комплектов (строка)
const unitValue = 320; // стоимость проката одного комплекта, усл. руб.
const extraValue = 70; // стоимость одной общей подготовки снаряжения, усл. руб.
const isTraining = true;

console.log("Позиция:", itemName);
console.log("Исходное количество:", quantityText);
console.log("Стоимость комплекта (усл. руб.):", unitValue);
console.log("Общая подготовка (усл. руб.):", extraValue);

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

// Основной вызов для исходных данных варианта
const resultMessage = getResult(quantityText, unitValue, extraValue);
console.log(resultMessage, "усл. руб.");

// 11 испытаний с разными значениями первого аргумента
console.log("1. Мой вариант (\"4\"):", getResult("4", unitValue, extraValue)); // Итого: 1350
console.log("2. Одна единица (\"1\"):", getResult("1", unitValue, extraValue)); // Итого: 390
console.log("3. Три единицы (\"3\"):", getResult("3", unitValue, extraValue)); // Итого: 1030
console.log("4. Пустое поле (\"\"):", getResult("", unitValue, extraValue));
console.log("5. Только пробелы (\" \"):", getResult(" ", unitValue, extraValue));
console.log("6. Слово (\"два\"):", getResult("два", unitValue, extraValue));
console.log("7. Бесконечность (\"Infinity\"):", getResult("Infinity", unitValue, extraValue));
console.log("8. Ноль (\"0\"):", getResult("0", unitValue, extraValue));
console.log("9. Отрицательное (\"-1\"):", getResult("-1", unitValue, extraValue));
console.log("10. Дробное (\"1.5\"):", getResult("1.5", unitValue, extraValue));
console.log("11. Пробелы вокруг числа (\" 2 \"):", getResult(" 2 ", unitValue, extraValue)); // Итого: 710

// 2 дополнительных испытания для строки "2" с изменением числовых аргументов
console.log("12. Величина на единицу больше на 10:", getResult("2", 330, 70)); // Итого: 730
console.log("13. Общая добавка больше на 10:", getResult("2", 320, 80)); // Итого: 720
