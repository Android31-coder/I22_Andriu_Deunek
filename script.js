"use strict";

// 1. Простий лічильник
{
  let line = "";
  for (let i = 1; i <= 10; i++) {
    line += i + " ";
  }
  console.log(line.trim());
}

// 2. Зворотний відлік 
{
  let i = 10;
  let line = "";
  while (i >= 1) {
    line += i + " ";
    i--;
  }
  console.log(line.trim() + "Старт!");
}

// 3. Парні числа
{
  let line = "";
  for (let i = 2; i <= 20; i += 2) {
    line += i + " ";
  }
  console.log(line.trim());
}

// 4. Сума чисел
{
  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += i;
  }
  console.log(`Сума: ${sum}`);
}

// 5. Таблиця множення на 5
{
  let line = "";
  for (let i = 1; i <= 10; i++) {
    line += `5 × ${i} = ${5 * i}`;
  }
  console.log(line);
}

// 6. Перебір символів рядка
{
  let word = "JavaScript";
  let line = "";
  for (const ch of word) {
    line += ch;
  }
  console.log(line);
}

// 7. Завершення циклу 
{
  let line = "";
  for (let i = 1; i <= 20; i++) {
    if (i === 6) {
      break;
    }
    line += i + " ";
  }
  console.log(line.trim());
}
