"use strict";

// 1. Створення масиву
{
  let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
  console.log(colors);
  console.log("Перший:", colors[0]);
  console.log("Третій:", colors[2]);
  console.log("Останній:", colors[colors.length - 1]);
  console.log("Кількість елементів:", colors.length);
}

// 2. Зміна елементів масиву
{
  let numbers = [10, 20, 30, 40, 50];
  numbers[0] = 100;
  numbers[2] = 300;
  console.log(numbers);
}

// 3. Додавання та видалення елементів
{
  let fruits = ["Apple", "Banana", "Orange"];

  fruits.push("Kiwi");
  console.log("Після push('Kiwi'):", fruits);

  fruits.unshift("Mango");
  console.log("Після unshift('Mango'):", fruits);

  fruits.pop();
  console.log("Після pop():", fruits);

  fruits.shift();
  console.log("Після shift():", fruits);
}

// 4. Перебір масиву
{
  let numbers = [5, 10, 15, 20, 25];
  let sum = 0;

  for (let num of numbers) {
    console.log(num);
    sum += num;
  }

  console.log(`Сума: ${sum}`);
}

// 5. Створення об'єкта
{
  let student = {
    name: "Андрій",
    surname: "Прізвище",
    age: 16,
    group: "І-22",
    isStudent: true
  };

  console.log(student);
  console.log(student.name);
  console.log(student.surname);
  console.log(student.age);
  console.log(student.group);
  console.log(student.isStudent);
}

// 6. Робота з властивостями об'єкта
{
  let phone = {
    brand: "Apple",
    model: "iPhone 15",
    price: 30000
  };

  phone.model = "iPhone 16";
  phone.price = 35000;
  phone.color = "Black";
  phone.memory = 256;
  delete phone.price;

  console.log(phone);
}

// 7. Масив об'єктів
{
  let products = [
    { name: "Laptop", price: 25000 },
    { name: "Phone", price: 15000 },
    { name: "Monitor", price: 8000 }
  ];

  for (let item of products) {
    console.log(`${item.name} — ${item.price} грн`);
  }
}
