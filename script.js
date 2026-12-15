const itemName = "Фонарь";
let quantityText = "4";
const unitValue = 320;
const extraValue = 70;
const isTraining = true;

const quantity = Number(quantityText);
const total = unitValue * quantity + extraValue;

console.log("Название:", itemName);
console.log("Учебные данные:", isTraining);
console.log("Количество комплектов:", quantity);
console.log("Общая стоимость:", total, "усл. руб.");
console.log("Тип строки количества:", typeof quantityText);
console.log("Тип количества после преобразования:", typeof quantity);
console.log("Тип итога:", typeof total);
console.log("Тип учебного признака:", typeof isTraining);
