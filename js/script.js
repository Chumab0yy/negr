//let x =-25;
//console.log(Math.abs(x));
// let y=34;
// console.log(Math.abs(y));//34

//let x =Math.ceil(9.2);//10
//console.log(x);
//let y=Math.ceil(-5.99999);//-5
//console.log(y);

//let x=Math.floor(9.999999);//9
//console.log(x);
//let y=Math.floor(-5.00001);//-6
//console.log(y);
//let x=Math.round(5.5);//6
//let y=Math.round(5.4);//5
//let z=Math.round(-5.4);//-5
//let n=Math.round(-5.5);//-5
//let m=Math.round(-5.6);//-6
//console.log(x);
//console.log(y);
//console.log(z);
//console.log(n);
//console.log(m);
//let a = 2
//let n = 3
//let x=Math.pow(a,n);
//console.log(x);

//let x=Math.sqrt(121);//11



//КТ N1

//  let price = prompt(`Сколько денег?`);
//  let range = prompt(`За какое время?`);

//  let result;

//  if (range === "day") {
//      console.log(`${price}`)
//      result = price + " Р в день";
//  } else if (range === "week") {
//      result = price + " Р в неделю";
//  } else if (range === "month") {
//      result = price + " Р в месяц";
//  }

//  console.log(result);



//  let temp = prompt("Какая температура?");
//  let weather = prompt("Какая сейчас погода?");

//  let activity;

//  if (temp >= 20 && weather === "clear") {
//     activity = "golf";
//  } else if ((temp >= 10 && temp <= 19) || weather === "cloudy") {
//     activity = "bowling";
//  } else {
//     activity = "hiking";
//  }

//  console.log(activity);


//   let a = prompt("Введите число");
//   let b = prompt("Введите второе число");
//   let sign = "/";

//   if (sign === "+") {
//      console.log(a + b);
//   } else if (sign === "-") {
//      console.log(a - b);
//  } else if (sign === "*") {
//      console.log(a * b);
//  } else if (sign === "/") {
//       if (b === 0) {
//          console.log("Делить на 0 нельзя!");
//      } else {
//          console.log(a / b);
//      }
//  }



// let word = "меню";

// let length = word.length;
// let root = Math.sqrt(length);

// let result;

// if (Number.isInteger(root)) {
//   result = 1;
// } else {
//   result = 0;
// }

// console.log(result);



//_____________




// let someBigNum = 5e3;//let someNum=10000000
// console.log(someBigNum);
// let someLittleNum = 1e-6//let someLittle = 0.000001
// console.log(someLittleNum);

// let num = 2355000;
// console.log(num.toString(16));//перевод в другу-ю систему счисления
// console.log(num.toString(8));
// console.log(num.toString(2));
// console.log(num.toString(3));
// // //
// //
// let num1 = Math.round(5.8);// в меньшую строку floor, ceil вверх
// let num2 = Math.round(2.6);
// let num3 = Math.abs(Math.round(-0.8));
// console.log(num1);


// let num4 = 5.845;
// console.log(num4.toFixed);//округление до конкретного числа
// let num5 = Math.pow(4,5)
// console.log(num5);
// let num6 = Math.sqrt(49)
// alert(num6);
// let max = Math.max(12,90,89,78,34)
// console.log(max)







//"use strict";
// function showMessage()  { 
// console.log("First skill and Third skill");
// console.log("Winner:Churka")
// }
// showMessage();

// function calcSum(a,b){// a = 1 переменные по умолчанию
// console.log('Переменная a:${a}');
// console.log('Переменная b:${b}');
// let sum = a + b;
// console.log('Сумма:${sum}')
// }



// let val1 = Number(prompt('Введите число a'))
// let val2 = Number(prompt('Введите число b'))
// calcSum(val1,val2);


//Функции колбэки
// function calc(numOne,numTwo,more,less){
// let numSum = numOne + numTwo;
//  if(numSum >3){
//     more()
// }else{
//     less()
//    }
// }
// function showLessMessage() {
//     console.log('Меньше 3')
// }

// calc(numOne,numTwo,showMoreMessage,showLessMessage)


//Стрелочная функция
//let getMessage = (text,name) => text+','+name+'!';
//console.log(getMessage('Здорово','Чурка'))
//let sum = (a,b) => a + b;
//console.log(sum(13,17));
//let con = (a,b) => (a>b)? 'a' : 'b'
//console.log(con(5,3))
//let getMessage = (text,name) =>{
  //let message = text+','+name+'!';
  //return message;
//};
//console.log(getMessage('Здорово','Чурка'))

//Планирование



//function showPlan(text,name){ 
//console.log('${text}, ${name}!');
//}

//setTimeout(showPlan,5000,'Hello','Churka');
//setInterval(showPlan,100,'Hello','Churka')

//function sum(a,b){
//console.log(a+b);
//
//}
//a = Number(prompt('Введите число a'))
//b = Number(prompt('Введите число b'))
//sum(a,b)

//function showNumber(n){
 //console.log(n);
//let timeId = setTimeout(showNumber,3000,++n)
//if(n===11){
//clearTimeout(timeId);
//}
//}
//setTimeout(showNumber,3000,1);


//Функция 
//
//function GetSum(a,b){
  //return a+b;
//}
//console.log(GetSum(5,10))
//
//
//
//
//function greet(name,surname,age){
  //return `охайо ${name} ${surname} с возрастом ${age} года`;
//}
//
//
//const greeting = greet("Олень","Оленёв",3);
//console.log(greeting);




//Задачи

//Первая задача
// function sum(a,b){
//   return a + b;
// }
// let result = sum(10,8);
// console.log(result);

//Вторая задача
//function isEven(number) {
  //return number % 2 === 0;
//}
//console.log(isEven(4)); 
//console.log(isEven(7)); 
 
//Третья задача
//function square(number) {
  //return number * number;
//}
//console.log(square(12)); 
//console.log(square(32)); 

//Четвертая задача
//function findMin(arr) {
  //return Math.min(...arr);
//}
//const numbers = [10, 5, 8, 1, 15];
//console.log(findMin(numbers));

//Пятая задача
//zfunction getRandomInt(min, max) {
  //return Math.floor(Math.random() * (max - min + 1)) + min;
//}
//console.log(getRandomInt(1, 1000)); 



//Задачи N2
// function factorial(n) {
//   if (n < 0) {
//     return n; 
//   }
//   if (n === 0 || n === 1) {
//     return 1;
//   }
//   let result = 1;
//   for (let i = 2; i <= n; i++) {
//     result *= i;
//   }
//   return result;
// }
// console.log(factorial(5))



// let a = prompt('Напишите первое число');
// let b = prompt('Напишите второе число');
// function sum(a,b){
//   return a + b 
// }
// let result = sum(a+b);
// console.log(result);


//function isPositive(number) {
  //return number > 0;
//}
//console.log(isPositive(-1))

// function square(number) {
//   return number * number;
// }
// console.log(square(2));
// console.log(square(20));


//function getStringLength(str) {
  //return str.length;
//}
//console.log(getStringLength('Привет мир'));
//console.log(getStringLength('Саламалейкум'));
//console.log(getStringLength('Ладно'))




//КТ 2


// function checkElem(num) {
//   if (num % 7 === 0) {
//     console.log(true);
//   } else {
//    console.log(false);
//  }
// }
// checkElem(14);
// checkElem(30);
// checkElem(0);
// checkElem(-21);





// function isEven(num) {
//   return num % 2 === 0;
// }


// console.log(isEven(4));  
// console.log(isEven(7));  




// function sumOfDigits(num) {
//   let sum = 0;
  
//   while (num > 0) {
//     sum += num % 10; 
//     num = Math.floor(num / 10); 
//   } 
//   return sum;
// }
// console.log(sumOfDigits(123));   
// console.log(sumOfDigits(4567));  
// console.log(sumOfDigits(10001)); 





//  function factorial(n) {
//    if (n < 0) {
//      return n; 
//    }
//    if (n === 0 || n === 1) {
//      return 1;
//    }
//    let result = 1;
//    for (let i = 2; i <= n; i++) {
//      result *= i;
//    }
//    return result;
//  }
//  console.log(factorial(5))




// function reverseNumber(num){
//  let sum = 0 

//  while (num > 0) {
//   let last = num%10
//   sum = sum *10+last
//   num = Math.floor(num / 10);
//  }
//  return sum;
// }
// console.log(reverseNumber(123));
// console.log(reverseNumber(4567));
// console.log(reverseNumber(9886));



// let firstPart = "likes";
// let userInfo = {
// name:"osel",
// age:25,
// [firstPart+ "javascript"]:true,
// address:{
//   city:"New York",
//   state:"Garlem",
// }

// };
// console.log(userInfo);
// console.log(userInfo);
// console.log(userInfo,name);
// console.log(userInfo,"likes javascript");
// console.log(userInfo,address);
 //Свойство из переменной
// function  makeUserInfo(name,age){
// return{
//   name,
//   age,
// };
// };
// let user = makeUserInfo('baran',5);
// console.log(user);



//Добавления свойств
// let userInfo1 = {
//   name:"Petuh"
// }

// console.log(userInfo1);

// userInfo1.age+ 25;
// console.log(userInfo1);

// userInfo1.age = 25;
// console.log(userInfo1);
// userInfo1.address = {
// city:  "NewYork",
// state: "chepuha",
// }
// console.log(userInfo1);

// //Удаление свойства 
// delete userInfo1.age;
// delete userInfo1.address;
// console.log(userInfo1);



//Изменение свойства
// userInfo1.age = 55;
// console.log(userInfo1);
// userInfo1.address.city = "San piero";
// console.log(userInfo1);

// let user1 = userInfo1;
// console.log(user1);
// user1.age = 30;
// console.log(userInfo1);



// //Дублирование обьекта
//  let user2 = Object.assign({},userInfo2);
//  user2.age+ 18;
//  user2.hobby = "beer";
//  user2.work = 'frontend development';
//  console.log =(userInfo1);
//  console.log(user2);



// //Проверка существования свойства 
// let user3={
// name:"ishak",
// age:10,
// }
// if(user3.age){
//   console.log(user3.age);
// }else{
//   console.log('Not found');
// }


// //Сокращенно

// showInfo() {
// console.log(`${this.name}, ${this.age} лет.Адрес: г.${this?.address?.city}`);
// }


// user3.showInfo();



//Массивы


//push - добавление в конец массива
//arr.push('Shaurma')
//console.log(arr)
// //
//shift - удаляет первый элемент массива
//arr.shift()
//console.log(arr)
// //
// //
// pop - удаляет последний элемент массива
// arr.pop()
//console.log(arr)
// //
// //
//unshift - добавляет элемент в начало массива
//arr.unshift('Shaurma','tokpoki')
//console.log(arr)
// //
// //
// // //splice - позволяет удалять,добавлять,заменять элементы массива
//
//
//удаление
//let arr2 = ['Shaurma','tokpoki','baran'];
//arr2 splice(1,1)
//console.log(arr2)

//удаление и возвращение в переменную
//
//let arr3 = ['Shaurma','tokpoki','baran'];
//let removed = arr3.splice(1,1)
//console.log(removed)

// замена
//
//let arr4 = ['Shaurma','tokpoki','baran'];
//arr4.splice(0,1,'Shaurma')

//добавление
// let arr5 = ['Shaurma','tokpoki','baran'];
//arr5.splice(2,0,'Shaurma','V')
//console.log(arr5)

//удаление 
//let arr6 = ['Shaurma','tokpoki','baran'];
//arr6.splice(-1,1,);
//console,log(arr6)




//slice - создает новый массив и копирует в него предыдущий 
//let arr7 = ['Shaurma','tokpoki','baran'];
//console.log(arr7)
//let arr8 = arr7.slice(1,2)
//console.log(arr8)



//копируем весь массив
//let arr9 = ['Shaurma','tokpoki','baran'];
//let arr10 = arr9.slice()
//console.log(arr10)


//concat - создает новый массив копируя данные из других массивов
//let arr11 = ['Shaurma','tokpoki','baran'];
//let arr12 = arr11.concat('Dark')
//console.log(arr12)


//Поиск в массиве 
//let arr13 = ['Shaurma','tokpoki','baran']
// indexof
//console.log(arr13.indexof('Dark'))
//console.log(arr13.indexof('tokpoki'))
//console.log(arr13.indexof('baran'))

// includes
//console.log(arr13.includes('baran'))
//console.log(arr13.includes('chupakabra'))
//console.log(arr13.includes('tokpoki'))


//для обьектов 

//let arr14 = [
// {name:'baran',age:'12'},
// {name:'olen',age:'5'},
// {name:'ishak',age:'10'},
//]
//let result = arr14.find(function(item){
//return item.age === 25;
//})
//console.log(result)


//let result = arr14.find(item => item.age === 25)
//console.log(result)



//findIndex - возвращает индекс элемента 
//let res2 = arr14.filter(item => item.age === 25)
//console.log(res)

//filter - проверяет полностью
//let res2 = arr14.filter(item => item.age === 25)
//console.log(res2)


//Методы сортировки
// sort - сортирует массив на месте меняя порядок элементов 
//сортировки слов
//
//let arr15["shaurma","tokpoki","baran"];
//console.log(arr15.sort())
//сортировка чисел
//let arr16 = [15,8,4];
//console.log(arr16.sort())
// Функция сортировки
// function compareNumeric(a,b){
//console.log(`Сравниваем ${a} и ${b}`);
//if(a>b) return 1;
// if (a == b) return 0;
//if(a<b) return -1;
//}
//console.log(arr16.sort(compareNumeric));



//console.log(arr16.sort(compareFn: (a,b)=>a-b));

//reverse - меняет порядок элементов массива на обратный
// let arr17 = ['shaurma','tokpoki','baran'];
//console.log(arr17.reverse());


//Преобразования массивов
//map - называют функцию для каждого элемента массива и возвращает массив рузельтатов этой функции
//let arr18 = ['shaurma','tokpoki','baran'];
//let res3 = arr18.map((item) =>item[0])
//console.log(arr18)
//console.log(res3)

//split - преобразует строку в массив по заданному разделителю
//let str = 'shaurma,tokpoki,baran'
//let arr19 = str.split(separator: '@')
//console.log(arr19.reverse())
//console.log(arr19.join(''))
//можно ограничить  кол-во элементов которые попадут в массив 
//let arr20 = str.split(',',2)
//console.log(arr20)






//КТ 4
// //N1
// let obj = { 
//     price1: 200, 
//     price2: 500, 
//     price3: 123, 
//     price4: 777,
//     price5: 555, 
// }
// let totalSum = Object.keys(obj).reduce((sum, key) => sum + obj[key], 0);
// console.log(totalSum); 



//N2
// let array = [
//    {id: 1, name: 'apple'},
//    {id: 2, name: 'watermelon'},
//     {id: 3, name: 'qiwi'},
//     {id: 4, name: 'lemon'}
// ];

// let valuesArray = array.map(obj => Object.values(obj));
// console.log(valuesArray);





// //N3
// const logString = (...args) => console.log(args.join(' '));
// logString('ohayo', 'ishak!'); 


// //N4
// function checkObj(obj) {
//   return obj.hasOwnProperty('particle');
// }

// console.log(checkObj({id: 1, particle: 10})); 
// console.log(checkObj({id: 2, name: "tag"}));




// //N5
// function generateArray(array) {
//   for (let i = 0; i < array.length; i++) {
//     let item = array[i];
    
//     if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
//       array[i] = Object.values(item);
//     }
//   }
//   return array;
// }


// let array = [[1], {id: 40}, [100], [300], {part: 10}];
// console.log(generateArray(array));


//Даты
// let now = new Date();
// alert(now);



// let Jan01_1970 = new Date(0);
// alert(Jan01_1970);


//let Jan01_1970 = new Date(24*3600*1000);
//alert(Jan01_1970);


//let Dec31_1969 = new Date(-24*3600*1000);
//alert(Dec31_1969);


// let Date = new Date("2017-01-26");
// alert(date);

// alert(new Date().getTimezoneOffset());
// alert(new Date(2024,10,11,14,48,56,900))


// alert(Date.now());


// let date = new Date();




// alert(Date.getHours());

// alert(Date.getMonth());

// alert(Date.getMinutes);

// alert(Date.getSeconds);

// alert(Date.getMiliSeconds);

// alert(Date.getTime);

// let ms = Date.parse('2012-01-26T13:51:50.417-08:00');
// alert(ms);

// let date = new Date();
// alert(date.getUTCHours());


// let ms = Date.parse('2012-01-26T13:51:50.417-07:00')
// alert(ms)
// let day = new Date(2015,0,7);
// alert(day.getDay())



// let today = new Date();
// today.setHours(15,15,16,900);
// alert(today);


// let date = new Date();
// alert(date.getSeconds()+70);
// alert(date);



// let date = new Date();
// let day = date.getDay();
// let dateArr = ['вс','пн','вт','ср','чт','пт','сб'];
// function showday(day){
//   return dateArr[day];
// }
// alert(showday(day));




//КТ N5
//N1
// let word = 'Арнольд';
// let result = '';

// for (let i = 0; i < word.length; i++) {
//     let char = word[i].toLowerCase();
//     if (char !== 'а' && char !== 'о') {
//         result += word[i];
//     }
// }

// console.log(result);
//  //Проходим по каждому символу строки с помощью цикла for и word.length
//преобразуем символ в нижний регистр чтобы проверить его зависим ли он от регистра
//если символ не равен 'а' или 'о' добавляем его в новую строку
//в результате получаем новую строку  без символов 'а' или 'o' в любом регистре





//N2
// let num = 20;


// for (let i = 1; i <= num; i++) {
//   if (i % 3 === 0) {
// console.log(i);
//   }
// }
// Этот цикл перебирает числа от 1 до 20. Внутри цикла есть условие if, 
// которое проверяет, делится ли число i на 3 без остатка (i % 3 === 0). 
// Если да, число выводится в консоль. 
// Таким образом, он выводит все кратные 3 числа в диапазоне



//N3

// let num = 10;
// let result = '';

// for (let i = 1; i <= num; i++) {
//   result += i; 
//   console.log(result); 
// }
//Этот цикл складывает числа от 1 до 10 в строку result. 
// Каждую итерацию к строке добавляется текущее число i, и результат выводится. 
// В итоге на каждом шаге будет отображаться накопленная последовательность чисел, 
// например: 1, 12, 123 и так далее до 10



//N4

// let num = 10;
// let sum = 0;
// let factorial = 1;

// for (let i = 1; i <= num; i++) {
//   factorial *= i; 
//   sum += factorial; 
// }

// console.log(sum); 
//Здесь считается сумма факториалов чисел от 1 до 10 
// В каждой итерации factorial умножается на i, что дает факториал числа i 
// Затем этот факториал прибавляется к переменной sum 
// В конце выводится сумма всех факториалов



//N5


// let word = 'потоп';

// let reversed = word.split('').reverse().join('');
// if (word === reversed) {
//   console.log('YES');
// } else {
//   console.log('NO');
// }
//Этот код проверяет, является ли слово палиндромом — читается ли оно одинаково слева направо и справа налево 
// Для этого слово разбивается в массив символов 
// затем разворачивается и превращается обратно в строку 
// Если оригинальное слово равно его обратной версии, выводится "YES"; иначе — "NO"



//TEMA
// let text = "Саламалейкум вы проходите дисциплину \"основы javascript\""
// console.log('text');
// let firstSymbol = text[0];
// let lastSymbol = text[text.length - 1];
// console.log(text.length);
// console.log(firstSymbol);
// console.log(lastSymbol);
// for (const char of text) {
//   console.log(char);
// }
// console.log(text.toUpperCase());
// console.log(text.toLowerCase());
// //indexOf
// let text1 = "ohayo"
// console.log(text.indexOf("ладно"));
// console.log(text1.indexOf('ладно',3));

// //startWith , endWith
// console.log(text1.startWith('О'));
// console.log(text1.endWith('Ж'));


// //includes
// console.log(text1.includes('ладно'));
// console.log(text1.includes('ладно',3));




// //slice - вырезать
// console.log(text1.slice(1,2));
// console.log(text1.slice(-2,-1));
// console.log(text1.slice(1));



//Алфавитый порядок
// console.log('A'>'B');
// console.log('a'>'B');


// console.log('Скрипт'>'Скрипка')
// console.log('Слайдер'>'Слайд')
// console.log('Фрилансер'>'Фриленсер');




//Для статичных выражений 
//const reg1 - /pattern/flags
//для динамических выражений
//const reg2 - new ReGExp('pattern','flag');



//флаги
// i - регистронезависимый поиск
//
// g - глобальный поиск
//
// m - многострочный режим
//
// s - точка (.) включает перенос строки (\n)
// у - «липкий» поиск (с позиции lastIndex)
// Основные синтаксические конструкции: // . - любой символ, кроме переноса строки
//
// ld - цифра ([0-9])