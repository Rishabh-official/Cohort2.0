// operators in js 
// Arithmetic Operators
let a = 10;
let b = 3;
console.log("a + b =", a + b); // Addition
console.log("a - b =", a - b); // Subtraction
console.log("a * b =", a * b); // Multiplication
console.log("a / b =", a / b); // Division
console.log("a % b =", a % b); // Modulus
console.log("a ** b =", a ** b); // Exponentiation
// Assignment Operators
let c = 5;
c += 2; // c = c + 2
console.log("c after += 2:", c);
c -= 1; // c = c - 1
console.log("c after -= 1:", c);
c *= 3; // c = c * 3
console.log("c after *= 3:", c);
c /= 2; // c = c / 2
console.log("c after /= 2:", c);
c %= 4; // c = c % 4
console.log("c after %= 4:", c);
c **= 2; // c = c ** 2
console.log("c after **= 2:", c);
// Comparison Operators
console.log("a == b:", a == b); // Equal to
console.log("a != b:", a != b); // Not equal to
console.log("a === b:", a === b); // Strict equal to
console.log("a !== b:", a !== b); // Strict not equal to
console.log("a > b:", a > b); // Greater than
console.log("a < b:", a < b); // Less than
console.log("a >= b:", a >= b); // Greater than or equal to
console.log("a <= b:", a <= b); // Less than or equal to
// Logical Operators
let x = true;
let y = false;
console.log("x && y:", x && y); // Logical AND
console.log("x || y:", x || y); // Logical OR
console.log("!x:", !x); // Logical NOT
// Increment and Decrement Operators
let d = 7;
console.log("d before increment:", d);
d++; // Post-increment
console.log("d after post-increment:", d);
++d; // Pre-increment
console.log("d after pre-increment:", d);
console.log("d before decrement:", d);
d--; // Post-decrement
console.log("d after post-decrement:", d);
--d; // Pre-decrement
console.log("d after pre-decrement:", d);
// Ternary Operator
let age = 20;
let canVote = (age >= 18) ? "Yes" : "No";
console.log("Can vote:", canVote);
// Type checking Operator
// typeof operator tells the data type of a variable or value
console.log("Type of a:", typeof a);
console.log("Type of x:", typeof x);
console.log("Type of username:", typeof username);
// instanceof operator kahta hai ki kya object kisi specific class ya constructor ka instance hai (pahle se sabhi non primitive data type ka class top of file me hota hai or unhi class ka use niche karte hai jo instance hota hai )
let arr = [];
arr instanceof Array;

// string operator 
// + plus operator used for conattination work 
let firstName = "Harsh";
let lastName = "Sheryians";
let fullName = firstName + " " + lastName;
console.log("Full Name:", fullName);
// spread/rest operator 
// both operator is used for copy refrence daata types value 
// spread operator is used for arrays 
let arr1 = [1,2,34,5,6];
let arr3 = [...arr1]; //copied the valye of arr1 into arr3
// rest this is used for generally for the functions
function abcd(a,b,c,...rest){

}
abcd(1,2,3,5,7,4);
// a=1,b=2,c=3,rest = [5,7,4] aise store hoga 

// nullish coalescing operator
// iska use aisa hai jub pahle value null ya undefined milti hai to ye direct null ya undeifned na deke ek default valuee jo hum dena chah rhe the vahi print kar deta hai
// ex.
let val = null;
let defaultValue = "Default Value";
let result = val ?? defaultValue; // result will be "Default Value"
console.log("Result using nullish coalescing operator:", result);
// agar val ki value kuchh hoti to vohi print hota
val = "Actual Value";
result = val ?? defaultValue; // result will be "Actual Value"
console.log("Result using nullish coalescing operator:", result);
// optional chaining operator
// iska use aisa hai ki jab hum kisi object ke andar kisi property ko access karte hai or vo property exist nahi karti to ye error na deke undefined return kar deta hai
let obj ={
}
console.log("Accessing non-existing property:", obj?.property); // undefined
obj.property = "Now it exists";
console.log("Accessing existing property:", obj?.property); // "Now it exists"
// agar hum bina optional chaining ke access karte to error aata
// console.log("Accessing non-existing property without optional chaining:", obj.property); // Error

// variable hoisting operator
// iska use aisa hai ki jab hum variable ko declare karte hai to vo upar le jata hai apne scope ke andar chahe humne usko niche declare kiya ho
console.log("Value of hoistedVar before declaration:", hoistedVar); // undefined
var hoistedVar = "I am hoisted!";
console.log("Value of hoistedVar after declaration:", hoistedVar); // "I am hoisted!"
// lekin ye sirf var ke sath hota hai let or const ke sath nahi hota
// console.log("Value of nonHoistedVar before declaration:", nonHoistedVar); // Error

// let me is liye nahi hota hai kyyoki let block scoped hota hai or uska scope usi block tak hota hai jisme vo declare hota hai
// uske upar ke jagah ko TDZ temporal dead zone ke hte hai jisme hum us variable ko access nahi kar skte hai jab tak vo declare nahi hota

