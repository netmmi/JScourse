
let a = 10, b = 5, c = 2;
let result1 = a + b * c / 2 - 1; 
let result2 = (a + b) * (c / (2 - 1)); 
console.log(result1, result2);

console.log(Boolean("")); 
console.log(!!0); 
console.log(!!"Hello"); 
console.log(!true); 
console.log(!!undefined); 

let userName = "" || "Гость";
console.log(userName); 

let isLogged = true;
isLogged && console.log("Пользователь вошёл");

console.log(typeof 10); 
console.log(typeof "текст"); 
let value;
console.log(typeof value === "undefined"); 

const button = { id: 1, text: "Click" };
const redButton = { ...button, color: "red" };
console.log(redButton);

const obj1 = { x: 1, y: 2 };
const obj2 = { y: 3, z: 4 };
const merged = { ...obj1, ...obj2 }; 
console.log(merged);

let name = "Иван";
let city = "Москва";
let greeting = `Привет, меня зовут ${name} и я живу в ${city}`;
console.log(greeting);

function multiply(value, multiplier = 1) {
    return value * multiplier;
}
console.log(multiply(5)); 

const multiplyArrow = (value, multiplier = 1) => value * multiplier;
console.log(multiplyArrow(5, 2));

const createPost = (post, createdAt = new Date()) => ({
    ...post,
    createdAt
});
const post = { id: 1, title: "Новость" };
console.log(createPost(post));

try {
    throw new Error("Что-то пошло не так");
} catch (error) {
    console.error(error.message);
}
console.log("Код продолжает работу");

const arr = [1, 2, 3];
console.log(arr.length); 
console.log(arr[0]); 

arr.push(4);
console.log(arr); 
arr.pop();
console.log(arr); 
arr.unshift(0);
console.log(arr); 
arr.shift();
console.log(arr);

arr.forEach((element, index) => console.log(`${index}: ${element}`));
const doubled = arr.map(num => num * 2);
console.log(doubled); 

const userProfile = { name: "Ira", age: 21, city: "Dzerzhinsk" };
const { name: userName2, age } = userProfile;
console.log(userName2, age); 

const fruits = ["яблоко", "банан"];
const [fruit1, fruit2] = fruits;
console.log(fruit1, fruit2); 

let score = 85;
if (score > 90) {
    console.log("Отлично");
} else if (score > 70) {
    console.log("Хорошо"); 
} else {
    console.log("Нужно подтянуть");
}

const status = score >= 60 ? "Сдал" : "Не сдал";
console.log(status); 

for (let i = 0; i < 3; i++) {
    console.log(`for: ${i}`);
}

let j = 0;
while (j < 3) {
    console.log(`while: ${j}`);
    j++;
}

let k = 0;
do {
    console.log(`do...while: ${k}`);
    k++;
} while (k < 3);

for (const fruit of fruits) {
    console.log(`fruit: ${fruit}`);
}

for (const key in userProfile) {
    console.log(`${key}: ${userProfile[key]}`);
}
console.log(Object.keys(userProfile)); 
console.log(Object.values(userProfile)); 

Object.keys(userProfile).forEach(key => {
    console.log(`${key} -> ${userProfile[key]}`);
});

function processData(input) {
    if (typeof input !== "number") {
        return "Ошибка: нужен номер";
    }
    if (input < 0) {
        return "Ошибка: число должно быть положительным";
    }
    return `Результат: ${input * 10}`;
}
console.log(processData(5)); 
console.log(processData(-2)); 
const isAdmin = true;
isAdmin && console.log("Доступ к админ-панели разрешён");

const config = null;
const defaultConfig = { theme: "light" };
const finalConfig = config || defaultConfig;
console.log(finalConfig); 
