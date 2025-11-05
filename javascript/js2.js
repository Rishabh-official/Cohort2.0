// variables 
// let and var 
// var is function scoped and used in es5 version it has lots of problem so we are usingg let is latestest  and ES6 version it is block scoped

// declaration of var
var name = "John";
console.log(name); // Output: John
// redeclaration of var
var name = "Doe";
console.log(name); // Output: Doe
// declaration of let
let age = 25;
console.log(age); // Output: 25
// redeclaration of let (will cause an error)
// let age = 30; // Uncommenting this line will throw an error
age = 30; // Reassignment is allowed
console.log(age); // Output: 30


// constant 
// const is block scoped and its value cannot be changed once assigned.

// declaration of const
const pi = 3.14;
console.log(pi); // Output: 3.14
// reassignment of const (will cause an error)
// pi = 3.14159; // Uncommenting this line will throw an error
// const declaration without initialization (will cause an error)
// const gravity; // Uncommenting this line will throw an error
// const with objects
const person = { name: "Alice", age: 28 };
person.age = 29; // Modifying property is allowed
console.log(person); // Output: { name: 'Alice', age: 29 }


// consoles types 
console.log("This is a log message.");
console.info("This is an info message.");
console.warn("This is a warning message.");
console.error("This is an error message.");
console.debug("This is a debug message.");
console.table([{ name: "John", age: 30 }, { name: "Jane", age: 25 }]);
console.time("Timer");
for (let i = 0; i < 100000; i++) {
  // some code
}
console.timeEnd("Timer");
console.assert(1 === 2, "This will log an assertion error.");
console.clear();


// prompts and alert 
prompt("Please enter your name:", "Harry Potter");
alert("Welcome to the JavaScript tutorial!");
confirm("Do you want to proceed?");
// The confirm dialog returns true if "OK" is clicked, and false if "Cancel" is clicked.
let userResponse = confirm("Do you want to proceed?");
console.log("User response:", userResponse);
// In a browser environment, the above functions will display dialog boxes to the user.
// Note: These functions may not work in some online code editors or non-browser environments.
// prompt asking somthing from the user and the alert showing the message to the user

// string

// jo double,single qoutes and template literals ke ander hota hai vo jo character and special symbols conatin karta hai vo strings ki category me aata hai

let str1 = "Hello";
let str2 = 'World';
let str3 = `Hello, ${str2}!`; // Template literal
console.log(str1); // Output: Hello
console.log(str2); // Output: World
console.log(str3); // Output: Hello, World!

// slice 
// sting me se kuchh nikalna ho to use karte hai 
let message = "JavaScript is awesome!";
// indexing is starts from the 0
// slice(startIndex, endIndex+1)
let part1 = message.slice(0, 10); // "JavaScript"
let part2 = message.slice(11);    // "is awesome!"
console.log(part1);
console.log(part2);

// tamplate string 
// it give permisision to use variable in string without concatination and also provide the calculation in string
let name1 = "Alice";
let age1 = 30;
let greeting = `Hello, my name is ${name1} and I am ${age1} years old. Next year, I will be ${age1 + 1} years old.`;

console.log(greeting);
// Output: Hello, my name is Alice and I am 30 years old. Next year, I will be 31 years old.
// it is more easy to use and read than concatination
// concatination
let greeting2 = "Hello, my name is " + name1 + " and I am " + age1 + " years old.";
console.log(greeting2);
// Output: Hello, my name is Alice and I am 30 years old.
// but if we want to add calculation in concatination it is very difficult
let greeting3 = "Hello, my name is " + name1 + " and I am " + age1 + " years old. Next year, I will be " + (age1 + 1) + " years old.";
console.log(greeting3);

// Splite
// string ko chhote chhote part me todna ho to use karte hai
// string ko array daat type me convert kar deta hai

"harsh".split(""); // ['h', 'a', 'r', 's', 'h']
"harsh kumar".split(" "); // ['harsh', 'kumar']
"harsh-kumar-js".split("-"); // ['harsh', 'kumar', 'js']
"apple,banana,cherry".split(","); // ['apple', 'banana', 'cherry']
"one|two|three|four".split("|"); // ['one', 'two', 'three', 'four']
"2024-06-15".split("-"); // ['2024', '06', '15']

// replace
// string me se koi character ya word ko dusre character ya word se replace karna ho to use karte hai
let text = "Hello World";
let newText = text.replace("World", "JavaScript");
console.log(newText); // Output: Hello JavaScript
// it only replace the first occurence
let text2 = "cat bat cat rat";
let newText2 = text2.replace("cat", "dog");
console.log(newText2); // Output: dog bat cat rat
// to replace all occurence use regular expression with g flag
let newText3 = text2.replace(/cat/g, "dog");
console.log(newText3); // Output: dog bat dog rat

// includes
// string me koi character ya word exist karta hai ya nahi ye check karna ho to use karte hai
let phrase = "The quick brown fox jumps over the lazy dog.";
let hasWord = phrase.includes("fox");
console.log(hasWord); // Output: true

// statement and expressions
// statement : ek complete instruction hota hai jo kuchh action perform karta hai
let x = 10; // This is a statement
x += 5;    // This is another statement
console.log(x); // This is also a statement
// Output: 15
// expression : ek code ka hissa hota hai jo koi value return karta hai
let y = 20; // '20' is an expression
let z = y * 2; // 'y * 2' is an expression
console.log(z); // 'z' is an expression
// Output: 40
