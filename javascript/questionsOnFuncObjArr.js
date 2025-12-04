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