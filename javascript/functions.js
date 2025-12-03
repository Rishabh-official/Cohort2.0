// functions

// aapka code jo turant nahi chalega tab chalega lab aaap bologe ki ab chalo 
// aap us code ko kitni bhi bar chala sakte ho


// function se arugment access karne ke tarike 

function something(name,age,email){
    console.log(name,age,email);
}
something("harsh",27,"harsh@gmail.com");


// bina parameter ka use kare kaise access kar sakte hai 

function doSomething(){
    console.log(arguments);
}
doSomething("harsh",27,"harsh@gmail.com");

// arguments keyword ka use karke ye ke array dega jo ki jisko hum index value se bhi access kar sakte hai 

// varibale hoisting & function hoisting

// variable hoisting me kyoki variables create hoti hai to variable ke ander function store karte hai to uski hoisting nahi hoti hai vo temporal deadzone me chala jata hai let or const ke case me or var ke case me undefined milta hai or function pahle call karte hai to us samy hum undefined ko call karte hai jo ki galat ho jata hai 
// of function hoisting hoti hai us perticular function ko declaration ke pahle bhi use kar sakte hai ye koi error nahi deta hai 

a();
let a = function(){
    console.log("hi");
}
// ye error dega [VM150:1 Uncaught ReferenceError: a is not defined]

a1();
function a1(){
    console.log("hi");
}

// ye allowed hai 

// argument and parameter 

// function a(parameter){
//     //code
// }
// a(argumet);

// rest Parameters

// bahut sare argument hone parbache huye arguments ko ek array me store karke rakhne ka method hai 
function sum(a,...rest){
    console.log("hello");
}
sum(1,2,3,4,5,6,7,8,9);

// parameters in javascript [required , destructured , rest , default]

// agar aapne parameter banaye and aapne unme arguments nahi bheje to phir wo value paramter ki ""undefined"" ho jayegi

// required - matalb parameter me koi bhi variable likh diya matlab uski koi na koi value honi chahiye ye required kahata hai varna vo undefined bhej deta hai 

// ex.

function  b(a,d){} b(2,4);  //yaha pe a &d required parameter hai 

// destructuring 
function abcd(obj){
    console.log(obj);
}
abcd({name:"harsh",age:27});

// destructing 

function z({name , age}){
    console.log(name,age);
}
z({name:"harsh",age:27});

// rest operator 
function y(...val){
    console.log(val);
}
y(1,2,3,45,5,6,7,8,9);

// Default parameter
// if argument nahi diye rahte hai to uske jagah kuchh default value de sakte hai

function x(a=0,b=0,c=0){
    console.log(a,b,c);
}
x(1);
// yaha pe ek hi value argument me pass ho rhai to a=1 value mili hai or baki b or c me 0 value ja rahi jo hamne default set kari thi 


// arguments in javascript 
// [positional,default,spread]

// positional :-- function abcd(a,b,c,d){}
//                              | | | |
//                         abcd(1,2,3,4)
// position ke hisab se value ja raha hai 


// default:-default value de dete hai 

// spread operator :-- array ko value spread karke use karte hai 

function u(a,b,c,d){
    console.log(a,b,c,d);
}
let arr = [1,2,3,4];
u(...arr);


// classic function 

function v(){};
v();

// nested function 
// function ke ander function aana yahi hai nested function 

function ab(){
    function bc(){
            // this function is inside the function 
    }
    bc();
}
ab();


// scope chain 

// ek variable hai jo kisi function ke andar banta hai to vo pure function ke ander kahi bhi use ho sakta hai (functional scope)

// OR vo function me nahi hai to pure code me kahi bhi use kar sakte hai
// (global scope)


let p = 12;

function pq(){
    let q = 13;

    function qr(){
        console.log(b); // b is used inside pq() function only bahar use nahi kar sakte hai 
    }
}
pq();

// understanding  immediately Invoked function Expression [IIFE]

// ()();
(function(){})();


// More Functions in javaScript 

// 1 .  fat arrow function (arrow function)

// ()=>{}

// 2 . Anonymous function (benam)

function pqr(){};

// HIgher order Function :-

// hof --> ek aisa function jo ki return karde ek function
// ya to 
// wo function accept karle ek aur function parameter main 

// ex
function qw(){
    return function(){}
}
// or
function qe(a){}
qe(function(){});

// example :-- in forEach loop in Array 

// callback 

// --> hof me jo function parameter me bheji jati hai vahi fucntion "Callback Function" kahlati hai 

// --> agar function ke parameter koi function bheji ja raahi use functtion ko callback function kahte hai 

function qwer(a){

}
qwer(function(){//call back function
});

// first class function 

// ye programmming language ka concept hai 

// fcf ek concept hai ---> function us language mein variable (value) ki tarah use ho sakte hai 

// jaha par value likh sakte hai vaha pe function likh sakte hai hum 

// ex 
// let g = 12;
// to fcf ke according
// let g = function(){}

// function abcd(a,b){
// }
// abcd(1,2);

// fcf concept 

//  function abcd(a,b){}
//  abcd(function(){},function(){});

// pure function 
// same input  =  same output 
// koi side effect nahi hoga 


// ex 
let inp = 12;
function inpu(val){
     console.log(val + 2);
}

// yaha pe agar hum val ki value 4 bar bhi 12 denge to output to 14 hi aayega har bar chnage nahi hoga output kisi bhi bar 
// isse bahr ka koi variable ki value effect nahi hoti haai 


// impure function 

// same input = different output ho sakta hai
// koi na koi side effect hoga hi 

let out = 12;

function ou(val){
    out=math.random() + val;
    console.log(out);
}

// yaha pe val ki value to fix hai lekin output har bar differnt aayega kyoki math.random 0 se 1 ke bich value produce karega random jo ki har bar alag hogi so the output also changes eaach time also there is variable out there value also changed 


// understanding scoping 

// Global Scope 

// ---> koi varibale global scope me likhi ho to  matlab bina kisi bracket me hogi.
// let a= 12;

// Function scope 

// --> function ke ander bane varible functional scope hoga kyoki us perficular variable ka use us function ke ander hi ho pata hai bahar uska use nahi ho sakta hai 

// ex
// function abcs(){
    // let a = 12;
// } //variable a ki value function ke bahar accessable nhi hogi 


// understanding clouser 
// ek function hai jo return karta hai ek function but returing function jo hai wo present function ka  koi variable use karegaa

function abcf(){
    let a =22;
    return function(){
        console.log(a);
    }
}

// har clouser ----> hof hota hai 

