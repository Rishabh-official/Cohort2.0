//                              level -1

// Q1. Write a function SayHello() that prints "hello JavaScript"

function SayHello(){
    console.log("Hello JavaScript")
};
SayHello();


// Q2. Create a function add(a,b) that return their sum and log the result 

function add(a,b){
    return a+b;
}
add(3,7); //10

// Q3. Write a function with a default parameter name="Guest" that prints "Hi <name>".

function greeting(name="Guest"){
    console.log(`Hi ${name}`);
}
greetung(); //Hi Guest


// Q4. Use rest parameters to make a function that adds unlimited numbers


// method 1
function addNumbers(...num){
    let sum =0;
    num.forEach(function(val){
        sum=sum+val;
    })
}
addNumbers(1,2,3,4,5,6,7,8,9,10);

// method 2 

function addnumber(...num){
    let sum =0;
    for(let i =0;i< num.length ; i++){
        sum =sum + num[i];
    }
    consoel.log(sum);
};
addnumber(1,2,3,4,5,6,7,8,9,10);

// method 3

function addNumber(...num){
    let sum = num.reduce(function(acc,val){
        return acc + val;
    },0);
    console.log(sum);
}
addNumber(1,2,3,4,5,6,7,8,9,10);


// Q5. create a IIFE that prints "I run instantly".

(function i(){console.log("hello ji")})();

// Q6. Make a nested functions where the inner one prints a variable from the outer one.

// closure banane bol raha hai kuchh had tak 

function ab(){
    let a = 12;
    function cd(){
        console.log(a);
    }
    cd();
}
ab();

// Q7. Create a array of 5 fruits  Add one at the end and remove one from the begin 

let fruits = ["applee","Mango","Banana","cherry","Grapes"];

fruits.push("kiwi");
fruits.shift();
console.log(fruits);

// Q8. Use a 'for' loop to print all elements of an array 

let arr = [1,2,3,4,5,6,7,8];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

// Q9. Create an object 'person' with keys 'Name' , 'age' and 'city' and print each key's value

let person = {
    name : "rohit",
    age : 15 ,
    city : "delhi",
}

for(let key in person){
    console.log(person[key]);
}

// Q10. Use setTimeout to log "Times up!" after 2 second.

setTimeout(function(){
    console.log("Times up!");
},2000);

//  CHAT GPT SE QUESTION KAISE MANGE PRACTICE KE LIYE 

// kuchh nahi karna hai pahle jana hai sheryians ke website pe or cohort ke syllabus me jaan hai topic select karna hai and then chat gpt pe jana hai 
// chat gpt se kahna hao mujhe is topic ke questions karne hai basic se andvance ki or to mujhe question do 

// or agar nahi bane question to direct solution nahi mangna hai tumne us question ko kitna figure out kiya usko batate huye puchhna hai ki sahi approach hai ki nahi or solutions dekhana hai 



//                      LEVEL - 2


// Q1. write a hof runTwice(fn) that takes another function and executes it two times 

function runTwice(fn){
    fn();
    fn();
}
runTwice(function(){
    console.log("jai shree ram");
});

// Q2. create one pure function that always returns the same output for given input and one impure function using a global variable 

// pure function ---> ek function jo ki same arguments milne par same output de and koi side effect na de 

let r =2;
function abc(){
    console.log(a+b);
}
abc(5,5);
abc(5,5);

// Impure function ----> ek function jo ki same argument pe different outputs de or side effect bhi uske karan to use bolte hai impure function 

let global = 0;
function u(){
    global++;
    console.log(global);
}
u();
u();


// Q3. Write a function that uses object destructureing inside paraameter to extaract and printname andd age 

function na({name,age}){
    console.log(name,age);
}
na({name:"ramesh",age:34});


// Q4. demonstate the diffrence between normal functio  and arrow function when used as object methods (this issue)

// this keyword ----> this keyword ek aisa keyword hai jo ki dynamic hai iski vale badal jati hai bar bar 

// openly used :---> console.log(this)
console.log(this); // ----> window

// function 

function rw(){
    console.log(this); // ---> window
}

// object 
let ob = {
    name : "haesh",
    func:function(){
        console.log(this); // tends to the object
    },
};

// arrow function ---> arrow function this ki value parent ki jo this ki value raheg vahi leta hai 

let oo = {
    name:"harsh",
    func : function(){
        console.log(this); // it tends to obj oo 
    },
    func1 : ()=>{
        console.log(this); // it tends to the window 
    }
}

// object ke ander agar function ke ander function banana ho to hamesh "arrow function ka use karna chahiye" 
// kyoki arrow function this ki value ko bind karke rakhta hai or normal function window ko targe t karne lag jata hai jo ki galat ho jata hai 

// Q5. given an array of numbers . use map() to create a new array where each number is squared 

let arr2 = [1,2,3,4,5,6,7,8];
let arr3 = arr2.map(function(val){
    return val *val ;
});
console.logI(arr3); // [1,2,9,16,25,36,49,64]

// Q6. use filter() to get only even numbers from an array 

let arr4 = arr2.filter(function(val){
    return val%2===0;
})
console.log(arr4);//[2,4,6,8]

// Q7. use reduce() to find the total salary from an array of numbers [1000,2000,3000,4000]

let salary = [1000,2000,3000,4000];
let sal = salary.reduce(function(acc,val){
    return acc + val;
},0);
console.log(sal);

// Q8. create an array of names and use some() and every() to test a condition (eg. all names longer than 3 char)

let nam = ["arun","suresh","ramprakash","shyam"];
// wrong approach
// let ans = nam.forEach(val){
//     val.every(function(v){
//             return v.length>3;
//     });
// };

// right one 

let ans  = name.every(function(val){
    return val.length>3;
});
console.log(ans);


// Q9. Create an object user and test the behavior  of Object.freeze() and Object.seal() by chnaging and adding keys 

let user = {
    name : " raam",
    age: 12,
    email : "h@h.com",
};

// Object.freeze() :---> it is method of object jisme na naye vlue add karne deta hai or na hi existing values ko change karne deta hai

// Object.seal() :----> lekin object.seal() ek chhut deta hai hai ye sirf naye values ko add nahi hone deta hai lekin purane jo existing keys hai uske values ko change karne deta hai 

Object.freeze(user);
user.name ="ramesh"; // change nahi hoga lekin seal() ke thrugh change ho sakta hai lekin naya kuchh add nahi akr sakte hai 


// Q10. Create a nested object (user --> address --> city) and access the city name inside it .


let bb = {
    user : {
        name:"harsh",
        address : {
            city:"bhopal"
        },
    },
};

bb.user.address.city;
// or

let {city} = bb.user.address;
city;

//=============================complete===============================//