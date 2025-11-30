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