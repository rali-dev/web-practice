//_______________________________________________

// function addTodo(){
//   if(todoInput.value == "") return;
//   todoList.innerHTML += `<li>${todoInput.value}</li>`;
//   todoInput.value = "";
//   todoInput.focus();
// }

// const p = document.createElement("p");
// p.textContent = "Hi Ali, Javascript is working now";

// const body = document.querySelector("body");
// body.appendChild(p);

// _________________________________

// const addTodo = () => {
//   const input = document.querySelector(".todoInput");
//   const ul = document.querySelector("ul");
//   const li = document.createElement("li");
//   li.textContent = input.value;
//   ul.appendChild(li);
//   input.value = "";
// }


// ____________________________________________
// function addTodo(){
//   const input = document.querySelector(".todoInput");
//   const ul = document.querySelector("ul");

//   if(input.value == "") return;
//   const li = document.createElement("li");
//   li.textContent = input.value;
//   ul.appendChild(li);
//   input.value = "";
//   input.focus();
// }


//_____________________________________________
// function addTodo(){
//   const input = document.querySelector(".todoInput");
//   const ul = document.querySelector(".todoList");

//   if(input.value == "") return;
//   const checkbox = document.createElement("input");
//   checkbox.type = "checkbox";
  
//   const span = document.createElement("span");
//   span.textContent = input.value;
  
//   const li = document.createElement("li");

//   // li.appendChild(checkbox);
//   // li.appendChild(span);
//   li.append(checkbox, span);

//   // ul.appendChild(li);
//   ul.append(li);
  
//   input.value = "";
//   input.focus();
// }


// *********************** Primitive vs Reference Datatypes
// string, numbers, boolean, undefined, null --> Primitive Datatypes
// objects, arrays, functions --> Reference Datatypes



// ***************************  Variablen
// var, let , const

// var number = 6; 
// number = "string-b"
// console.log(number);

// let age = 7;
// age = 8; 
// age = "Acht";
// console.log(age);

// const klasse = "It-a";
// console.log(klasse);

// const spieler = "Maxim";
// console.log(typeof spieler);

// const a = 1;
// console.log(typeof a);

// let b;
// console.log(typeof b);
// console.log(typeof b);

// b = null; 
// console.log(b);



// *********************** Objects:
// const product = {
//   id: 1,
//   name: "Asus-x",
//   brand: "Asus",
//   stock: [
//     {
//       brand: "Apple", 
//       available: 12
//     },
//     {
//       brand: "Asus", 
//       available: 10,
//     },
//   ],
//   isAvailable: true,
// }

// console.log(product);

// const body = document.querySelector("body");
// const productList = document.querySelector(".productList")

// for(let item in product){
//   if(item === "stock") continue;  
//   productList.innerHTML += `<li>${item}: ${product[item]}</li>`;
 
// }
// productStock(product);

// function productStock(product){
//   const asusStock = product.stock.find((item) => item.brand =="Asus");
//   const appleStock = product.stock.find((item) => item.brand =="Apple");
//   if(asusStock && asusStock !== 0){
//     productList.innerHTML += `<lis>Asus Available: ${asusStock.available}</li>`;
//   }else if(appleStock && appleStock !== 0){
//     productList.innerHTML += `<lis>Apple Available: ${appleStock.available}</li>`;
//   }
// }


// ************************ Arrays:
// const numbers = [1,2,3,4,5];
// const names = ["Ali", "Ronald", "Lasse"];
// console.log(numbers);
// console.log(names);

// console.log(typeof numbers);
// console.log(typeof names);

// ************************ Functions:
// 1. normal
// 2. anonymous: 
// 3. arrow-function:

// function greeting(userName){
//   const text = `Hallo, ${userName}`;
//    //alert(text);
//    console.log(text);
// }

// const bye = function (userName) {
//   const text = `Bye, ${userName}`;
//   console.log(text);
// }

// const userInfo = (userName, userAge) => {
//   const text = `${userName} is ${userAge} old.`;
//   console.log(text);
// } 

// greeting("Hana");
// bye("Hana");
// userInfo("Max", 12);

// const numbers = [2,4,5,6,7];
// numbers.push(8);
// console.log(numbers);

// numbers.unshift(0,1,2,3);
// console.log(numbers);

//***************************** Operators:
// Arithmetic Operators: +, -, *, /, %
// Arithmetic Operators Precedence: (),**, *, /, %, +, -
// Comparison Operators: ==, ===, !=, !==, >, <, >=, <=
// Logical Operators: &&, ||, !
// Assignment Operators: =, +=, -=, *=, /=, %=
// Ternary Operator: condition ? expr1 : expr2
// Falsy Values: undefined, null, 0, "", false, NaN
// Truthy Values: Everything else

// let a = 30;
// let b = 4;
// console.log(a + b); // 34 Addition
// console.log(a - b); // 26 Subtraktion
// console.log(a * b); // 120 Multiplikation
// console.log(a / b); // 7.5 Division
// console.log(a % b); // 2 Modulo (Rest)
// console.log(a ** b); // 810000 Potenz (30⁴)
// console.log(++a); // 31 Inkrement (+1)
// console.log(--b); // 3 Dekrement (−1)

// // Assignment Operators:
// // Simple Assignment
// let c = 7;
// let d = 5;
// // Addition Assignment
// // c = c + 5
// c += 5;
// console.log(c);
// // Subtraction Assignment
// // d = d - 4
// d -= 4;
// console.log(d);

// console.log("Comparison Operators");
// let e = 1;
// console.log(e > 0);
// console.log(e >= 1);
// console.log(e < 1);
// console.log(e <= 1);
// console.log(e === 1);
// console.log(e !== 1);
// console.log(e == "1");

// console.log("Ternary Operator");
// const f = 10;
// const isPositive = f > 0 ? "Yes" : "No";
// console.log(isPositive);

// Logical Operators
// console.log("Logical Operators");
// const g = 10;
// console.log(true && true);
// console.log(true && false);
// console.log(false && true);
// console.log(false && false);
// console.log(true || true);
// console.log(true || false);
// console.log(false || true);
// console.log(false || false);
// console.log(!true);
// console.log(!false);
// console.log(g > 9 && g < 8);
// console.log(g > 9 || g < 8);

// Falsy and Truthy Values
// undefined
// null
// 0
// ""
// false
// NaN
// Everything else is Truthy
// const isFalse = false ? "No" : "Yes";
// console.log(isFalse);
// const isFalse = true ? "No" : "Yes";
// const isFalse = "" ? "No" : "Yes";
// const isFalse = 1 ? "No" : "Yes";
// console.log(isFalse);


// ************************* conditional statements: 

// ternary operator as short form of if-else statement
// if...else if...else
// if
// switch - case
// while
// do...while

// const mark = 60; 
// const isPassed = mark >= 59 ? true : false;
// console.log(isPassed);

// const price = 600000;
// let finalPrice;
// if (price < 100000) {
// finalPrice = price;
// } else if (price < 500000) {
// const discount = (price * 10) / 100;
// finalPrice = price - discount;
// } else {
// const discount = (price * 20) / 100;
// finalPrice = price - discount;
// }
// console.log(finalPrice);

// let price = 400000;
// if (price > 500000) {
// const discount = (price * 20) / 100;
// // price = price - discount;
// price -= discount;
// }
// console.log(price);

// let day = 6;
// switch (day) {
// case 1:
// day = "Samstag";
// break;
// case 2:
// day = "Sonntag";
// break;
// case 3:
// day = "Montag";
// break;
// case 4:
// day = "Dienstag";
// break;
// case 5:
// day = "Mittwoch";
// break;
// case 6:
// day = "Donnerstag";
// break;
// case 7:
// day = "Freitag";
// break;
// default:
// day = "Eingabewert ist ungültig";
// break;
// }
// // console.log(day);

// let i = 0; 
// while(i<5){
//   console.log(i);
//   i++;
// }

// let i = 0;
// do {
//   console.log(i);
//   i++;
// } while(i<5);

// let i = 10; 
// while(i>0){
//   if(i===5){
//     i--;
//     continue;
//   }
//   console.log(i);
//   i--;
// }

// let j = 10; 
// while(j>0){
//   if(j===2){
//     break;
//   }
//   console.log(j);
//   j--;
// }

// **************************** Loops 
// for 
// for...in 
// for ... of

// for(let i = 0; i<5; i++){
//   console.log(i);
// }

// for(let i=5; i>0; i--){
//    console.log(i);
// }

// for(let i=0; i<4; i++){
//   if(i === 2) continue;
//   console.log(i);
// }

// for (let i = 0; i < 10; i++){
//   if(i % 2 === 1){
//     console.log(i);
//   }
// }

// const userInfo = {
// firstName: "Hamid",
// lastName: "Javadi",
// age: 30,
// isMarried: false,
// phoneNumber: "09121234567",
// };

// for (let item in userInfo){
//   // console.log(item);
//   // console.log(userInfo[item]);
//   console.log(`${item} : ${userInfo[item]}`)
// }


// const colors = ["white", "black", "green"];
// for(let color of colors){
//   console.log(color);
// }

// const firstName = "Hamid";
// for(let letter of firstName){
//   console.log(letter);
// }


// ************************ Objects II
// const product = {
//   brand: "Apple",
//   title: "Macbook Pro",
//   ram: "16GB",
//   hardDisk: "1TB",
//   stock: {
//     silver: 10,
//     white: 15,
//   },
//   isActive: true,
//   price: 100000000,
//   discount: 10,
//   accessories: ["charger", "mouse", "pad"],
//   finalPrice(){
//     const discountedPrice = (this.price * this.discount) / 100;
//     const finalPrice = this.price - discountedPrice;
//     return finalPrice;
//   }
// };

// console.log(product);
// console.log(product.finalPrice());

// function finalPrice(price, discount) {
//   const discountedPrice = (price * discount) / 100;
//   const finalPrice = price - discountedPrice;
//   return finalPrice;
// }
// const finalPriceValue = finalPrice(product.price, product.discount);
// console.log(finalPriceValue);

// product.weight = "1KG";
// delete product.stock;



//*************************** Primitive and Reference Types II
