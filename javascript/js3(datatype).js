// adding comments

// single line comments  //
// muslti line comments /*   */

// Data types 
// primitive data type :- jisko copy akr sakte hai directly jissme bracket na dikhe kahi per matlab vo primitive data type hai
// 

// 12 - number 
// 12.3 - float 
// string - character 
// boolean - true and false 
// null - jiski value pahle se difine nahi hai or usji value kuchh na kuchh hogi bad me usi ko suru me null dde dete hai matlab ye hai ki value decided nahi hai jo ki bad me decide ho jayegi 
// undefined - jiski value hi nahi hai
// symbol - unique identifier ke liye use hota hai
// BigInt - bade number ke liye use hota hai

// non-primitive data type :- jisko copy nahi kar sakte hai direct uska reference milta hai
// jisme braket dikh jaye kisi bhi type ka kahi par bhi vo non priitive dat type hai 

// object - jisme key value pair hota hai
// array - jisme multiple value hoti hai index ke through access karte hai
// function - jisme code ka block hota hai jisko call kar ke use karte hai
// array multiple bando ka data store karta hai lekin jo object hai vo kisi ek bande ka multiple data store karta hai 
// let age = 25; // number
// let price = 19.99; // float
// let name = "John Doe"; // string

// let isStudent = true; // boolean
console.log("connected!!");

var a= "harsh";
let b = "sheryians";
const c="school"
a= "updated";
b= "upadted";
// c= "updated"; // error

{
    let h = "hemant";

}
// console.log(h); // because ye black scoped hota hai let isliye aisa ho rha hai 


let username = prompt("Enter your name:");
alert("Welcome, " + username + "!");
console.log("User name is: " + username);
console.log(typeof username);
Number(username);
let u = parseInt(username);
console.log(typeof u);

// pronpt se jo bhi input lete hai vo string format me store hota hai 
// to usko Number() ya parseInt() se number me convert kar skte hai

// special values 
// 1/0 = infinity 
//  0/0 = NaN (not a number) bcz 0 ko kitni bar bhi zero se divide akr sakte hai 
// Number("abc") = NaN  bcz abc ko number me convert nahi kar skte hai
//  undifined + 5 = NaN bcz Number(undifined) = NaN+ anaything = NaN
// null + 5 = 5 bcz Number(null) = 0 + 5 = 5