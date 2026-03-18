interface User {
    id: number;
    name: string;
    email?: string;
    isActive: boolean;
}

function createUser(
    id: number,
    name: string,
    email?: string,
    isActive: boolean = true
): User {
    const user: User = { id, name, isActive };
    if (email !== undefined) {
        user.email = email;
    }
    return user;
}

const userKarina = createUser(1, "Карина Бабанакова", "karina@mail.ru");
const userPolina = createUser(2, "Полина Кочетова", undefined, false);

console.log("Задание 1:");
console.log("Пользователь Карина:", userKarina);
console.log("Пользователь Полина:", userPolina);
console.log();

interface Book {
    title: string;
    author: string;
    year?: number;
    genre: 'fiction' | 'non-fiction';
}

function createBook(book: Book): Book {
    return book;
}

const bookWithYear = createBook({
    title: "Оскар Уайльд Портрет Дориана Грея",
    author: "Оскар Уайльд",
    year: 1890,
    genre: "fiction"
});

const bookWithoutYear = createBook({
    title: "Оно",
    author: "Стивен Кинг",
    genre: "fiction"
});

console.log("Задание 2:");
console.log("Книга с годом издания:", bookWithYear);
console.log("Книга без года издания:", bookWithoutYear);
console.log();

function calculateArea(shape: 'circle', radius: number): number;
function calculateArea(shape: 'square', side: number): number;
function calculateArea(shape: 'circle' | 'square', param: number): number {
    if (shape === 'circle') {
        return Math.PI * param * param;
    } else {
        return param * param;
    }
}

console.log("Задание 3:");
console.log("Площадь круга (радиус 5):", calculateArea('circle', 5));
console.log("Площадь квадрата (сторона 4):", calculateArea('square', 4));
console.log();

type Status = 'active' | 'inactive' | 'new';

function getStatusColor(status: Status): string {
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

type StringFormatter = (str: string, uppercase?: boolean) => string;

const capitalizeFirst: StringFormatter = (str, uppercase = false) => {
    if (str.length === 0) return str;
    const result = str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    return uppercase ? result.toUpperCase() : result;
};

const trimAndUppercase: StringFormatter = (str, uppercase = false) => {
    const trimmed = str.trim();
    return uppercase ? trimmed.toUpperCase() : trimmed;
};

console.log("Задание 5:");
console.log("Первая буква заглавная:", capitalizeFirst("карина бабанакова"));
console.log("С заглавной и в верхний регистр:", capitalizeFirst("полина кочетова", true));
console.log("Обрезка пробелов:", trimAndUppercase("  карина  "));
console.log("Обрезка + верхний регистр:", trimAndUppercase("  полина  ", true));
console.log();

function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

const numbers = [10, 20, 30];
const strings = ["Карина", "Полина", "Арина"];

console.log("Задание 6:");
console.log("Первый элемент массива чисел:", getFirstElement(numbers));
console.log("Первый элемент массива строк:", getFirstElement(strings));
console.log("Первый элемент пустого массива:", getFirstElement([]));
console.log();

interface HasId {
    id: number;
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
    return items.find(item => item.id === id);
}

interface Person extends HasId {
    name: string;
}

const people: Person[] = [
    { id: 1, name: "Карина Бабанакова" },
    { id: 2, name: "Полина Кочетова" },
    { id: 3, name: "Арина Погонаж" }
];

console.log("Задание 7:");
console.log("Поиск человека с id=1:", findById(people, 1));
console.log("Поиск человека с id=2:", findById(people, 2));
console.log("Поиск человека с id=5 (не существует):", findById(people, 5));

export {
    createUser,
    createBook,
    calculateArea,
    getStatusColor,
    capitalizeFirst,
    trimAndUppercase,
    getFirstElement,
    findById
};

export type { User, Book, Status, StringFormatter, HasId, Person };