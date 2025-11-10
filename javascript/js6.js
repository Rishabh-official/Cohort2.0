// 1. Basic Operators (Arithmetic, Assignment, Increment, Decrement,
// Comparison, Logical, Bitwise) 

// a. Create two numbers a = 10 and b = 3.
// Perform and log: a + b, a - b, a * b, a / b, a % b.

let num1 = 10;
let num2 = 3;
console.log(num1+num2);
console.log(num1-num2);
console.log(num1*num2);
console.log(num1/num2);
console.log(num1%num2);

// b. Write: let x = 5; x = x + 3;
// Now rewrite the same using +=.
// Do the same for -=, *=, /=.

let num3 = 5;
let num4 = num3 + 3;
num3 +=3;
console.log(num3);
num3 -=3;
console.log(num3);
num3 *=3;
console.log(num3);
num3 /=3;
console.log(num3);

// c. let count = 5;
// Use count++ and log value before and after.
// Repeat for count–.
let count = 5;
console.log(count);
count++;
console.log(count);
count--;
console.log(count);

// d. Compare two values: 5 == “5” and 5 === “5”.
// Observe difference.
console.log(5 == "5"); // true
console.log(5 === "5"); // false data type because data type is different 

// e. Check if 10 is greater than 5, less than 20, and equal to 10.
console.log(10 > 5); // true
console.log(10 < 20); // true
console.log(10 == 10); // true

// f. Try logical AND and OR:
// true && false
// true || false
// !(true)
if (true && false){
    console.log("ok");
}
else{console.log("not ok")}

if(true || false){
    console.log("ok");
}
if(!true){
    console.log("not ok");
}
else{console.log("ye to galat ho gya ji")}

// g. Predict the result of:
// (5 > 3 && 10 > 8),
// (5 > 3 || 10 < 8)

if(5 > 3 && 10 > 8){
    console.log("both true");
}
if(5 > 3 || 10 < 8){
    console.log("one true");
}

// h. Bitwise (light intro):
// Evaluate 5 & 1 and 5 | 1.
// Write result and your observation (no deep explanation needed now).
if(5 & 1){
    console.log("bitwise and is true");
}
if(5 | 1){
    console.log("bitwise or is true");
}
// Observation: Bitwise AND (&) returns true if both bits are 1.
// Bitwise OR (|) returns true if at least one bit is 1.

// 2. Variable Hoisting in JavaScript
// a. Try to access a variable declared with var before its declaration.
console.log(hoistedVar); // undefined
var hoistedVar = "I am hoisted";
// b. Do the same with let and const.
// console.log(hoistedLet); // ReferenceError

// a. Predict output of:
// console.log(a);
// var a = 10
console.log(a);
var a = 10
// undefined

// b. Predict output of:
// console.log(b); // error
let b = 10
// refrence error

// c. Predict output of:
test()
function test() {
     console.log("Hello");
     }

// d. Try writing a function expression before initialization and call it:
// hello() //said hello is not a function
var hello = function() { 
    console.log("Hi");
 }
// Write what happened and why.
// yaha par hoisting ho raha hai kyoki var se declaration ho rha hai hello function ka to vo 2 hisso me tutega jisme hello= undefined top pe jayega and niche hia function assign hoga isliye error aayega ki hello is not a function
// kuchh is type dikhega 
// var hello;
// hello(); // error

hello= function() {
    console.log("Hi");
}


// e. Write one sentence:
// What gets hoisted?
// variables created by Var keyword get hoisted.

// What does not get hoisted fully?
// variables created by let and const keyword do not get hoisted fully.
// Function expressions do not get hoisted fully.
// Function declarations get hoisted fully.
// they remain in the temporal dead zone until their declaration is evaluated.

