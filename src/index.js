"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trimAndUppercase = exports.capitalizeFirst = void 0;
exports.createUser = createUser;
exports.createBook = createBook;
exports.calculateArea = calculateArea;
exports.getStatusColor = getStatusColor;
exports.getFirstElement = getFirstElement;
exports.findById = findById;
function createUser(id, name, email, isActive) {
    if (isActive === void 0) { isActive = true; }
    var user = { id: id, name: name, isActive: isActive };
    if (email !== undefined) {
        user.email = email;
    }
    return user;
}
var userKarina = createUser(1, "Карина Бабанакова", "karina@mail.ru");
var userPolina = createUser(2, "Полина Кочетова", undefined, false);
console.log("Задание 1:");
console.log("Пользователь Карина:", userKarina);
console.log("Пользователь Полина:", userPolina);
console.log();
function createBook(book) {
    return book;
}
var bookWithYear = createBook({
    title: "Оскар Уайльд Портрет Дориана Грея",
    author: "Оскар Уайльд",
    year: 1890,
    genre: "fiction"
});
var bookWithoutYear = createBook({
    title: "Оно",
    author: "Стивен Кинг",
    genre: "fiction"
});
console.log("Задание 2:");
console.log("Книга с годом издания:", bookWithYear);
console.log("Книга без года издания:", bookWithoutYear);
console.log();
function calculateArea(shape, param) {
    if (shape === 'circle') {
        return Math.PI * param * param;
    }
    else {
        return param * param;
    }
}
console.log("Задание 3:");
console.log("Площадь круга (радиус 5):", calculateArea('circle', 5));
console.log("Площадь квадрата (сторона 4):", calculateArea('square', 4));
console.log();
function getStatusColor(status) {
    switch (status) {
        case 'active':
            return 'green';
        case 'inactive':
            return 'gray';
        case 'new':
            return 'blue';
    }
}
console.log("Задание 4:");
console.log("Статус 'active' → цвет:", getStatusColor('active'));
console.log("Статус 'inactive' → цвет:", getStatusColor('inactive'));
console.log("Статус 'new' → цвет:", getStatusColor('new'));
console.log();
var capitalizeFirst = function (str, uppercase) {
    if (uppercase === void 0) { uppercase = false; }
    if (str.length === 0)
        return str;
    var result = str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    return uppercase ? result.toUpperCase() : result;
};
exports.capitalizeFirst = capitalizeFirst;
var trimAndUppercase = function (str, uppercase) {
    if (uppercase === void 0) { uppercase = false; }
    var trimmed = str.trim();
    return uppercase ? trimmed.toUpperCase() : trimmed;
};
exports.trimAndUppercase = trimAndUppercase;
console.log("Задание 5:");
console.log("Первая буква заглавная:", capitalizeFirst("карина бабанакова"));
console.log("С заглавной и в верхний регистр:", capitalizeFirst("полина кочетова", true));
console.log("Обрезка пробелов:", trimAndUppercase("  карина  "));
console.log("Обрезка + верхний регистр:", trimAndUppercase("  полина  ", true));
console.log();
function getFirstElement(arr) {
    return arr[0];
}
var numbers = [10, 20, 30];
var strings = ["Карина", "Полина", "Арина"];
console.log("Задание 6:");
console.log("Первый элемент массива чисел:", getFirstElement(numbers));
console.log("Первый элемент массива строк:", getFirstElement(strings));
console.log("Первый элемент пустого массива:", getFirstElement([]));
console.log();
function findById(items, id) {
    return items.find(function (item) { return item.id === id; });
}
var people = [
    { id: 1, name: "Карина Бабанакова" },
    { id: 2, name: "Полина Кочетова" },
    { id: 3, name: "Арина Погонаж" }
];
console.log("Задание 7:");
console.log("Поиск человека с id=1:", findById(people, 1));
console.log("Поиск человека с id=2:", findById(people, 2));
console.log("Поиск человека с id=5 (не существует):", findById(people, 5));
