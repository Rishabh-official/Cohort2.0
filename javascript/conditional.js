// level 1 Pure Beginner Practice

// Q1. print number from 1 to 10 
for(let i=1;i<11;i++){
    console.log(i);
};

// Q2.Print only even number from 1 to 20
for(let i=1;i<21;i++){
    if(i%2===0){
        console.log(i);
    }
}
//  another method 

for(let i=2;i<21;i+=2){
    console.log(i);
}

// Q3. print number from 10 to 1

for(let i=10;i>0;i--){
    console.log(i);
}

// Q4. print the word "yes" 5 times repeat using a loop 

for(let i=1;i<6;i++){
    console.log("yes");
}

// Q5. print whether numbers from 1 to 10 are even or odd

for(let i=1;i<11;i++){
    if(i%2===0){
        console.log(`${i} - Even`);
    }
    else{
        console.log(`${i} - Odd`)
    }
}

// Q6. Ask user for a number and say if its positive or negaative 

let num = prompt("enter nay number:");
num = parseInt(num);
if(num%2===0 && num>0){
    console.log("positive");
}
else{console.log("negative")};

// string to number conversion 

// parseInt()
// Number()
// +prompt --- trick hai 

// concept
// "                   harsh                "
//  leading space               Trailing space

// leading & trailing spaces ko hatane ke liye trim() is method ka use hota hai 



// Q7. Ask user's age and check if eligible to vote 

let age = prompt("age btao");
age = parseInt(age);
if(age>=18){
    console.log("eligible for voting")
}
else{console.log("not eligible for voting")}



// total prompt handing 

let n =  prompt("ans do");
if(n === null){
    console.log("you cancelled it");
}
else{
    if(n.trim()=== ""){
        console.log("kuchh to likho");
    }
    else{
        n=Number(n.trim());
        if(isNaN(n)) {
            console.log("number de bhai")
        }
        else{
            console.log("confirm number hai ye")
        }
    }
}

// Assignment Questions 

// Q8. print multiplication table of 5 

for(let i = 1 ; i <11; i++){
    console.log(`5 X ${i}= ${5*i}`);
}

// Q9. Count how many numbers between 1 and 15 are greater than 8
// Loop and count conditionally.
let count =0;
for(let i= 1 ; i<16 ; i++){
     if(i>8){
        count++;    
     }
}
console.log(count);
//  same approach by harsh bhaiya 


// Q10. Ask user for password and print access status
// Hardcoded correct password. Compare with user input.


let password = "password";
let user = prompt("password batao");
if(password === user){
    console.log("accessed")
}
else console.log("Access denied");

// nothing extra is done only the some error handing is dones by harsh bhaiya 
// lets do that stufff here to 

let p = "harshbhai";
let pass = prompt("password batao");
if(pass === null) console.error("you cancelled it");
else{
    pass = pass.trim();
    if(pass === p) {console.log("matched");}
    else{ console.log("not matched");} 
}
// Level 2 – Slightly Tougher but Logical

// Q11. Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

let count1=0;
let a = "hello";
let b = prompt("password btao");
while(!(a===b)){
       console.log("access denied");
       count1++;
       b = prompt("password btao");
       if(count1===3) break;
}

// worked but wait for sir's solution too 

// better solution
let attempts = 0;
let khulgya = false;
let pass1 = "harshbhai";

let password1 = prompt("password batao");
attempts++;
if(password1 === pass1){
    khulgya = true;
}
while(password1 !== pass1){
 if(attempts === 3){
    console.error("Account Locked");
 }
 password1 = prompt("password batao");
 if(password1 === pass1){
    khulgya = true;
    attempts++;
}
}
if(khulgya === true){console.log("Account opened");}

// one more method

let attempt = 0 ;
let sahipassword = "harsh";
let userpassword = prompt("password batao...");
attempt++;

while(attempt<3 && sahipassword !== userpassword){
    userpassword = prompt("password batao...");
    attempt++;
}

if(attempt === 3 && sahipassword !== userpassword){
    console.error("Account Locked");
}
else{
    console.log("done"); 
}
// Q12. Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".
let word = "stop";
let count2=0;
let loop =  prompt("word bata?");
while(!(word === loop)){
    if(loop === "yes")
        {
            count2++;
        }
    loop=prompt("word bata?");
} 
console.log(count2);

// same approach 

// Q13. Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop

for(let i=1;i<51;i++){
    if(i%7===0){
        console.log(i);
    }
}

// same approach

// Q14. Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.

let sum = 0 ;
for(let i = 1 ; i < 31 ; i++ ){
    if(1%2===1){
        sum=sum+i;
    }
    // console.log(sum);
}
console.log(sum);

// same approach 


// Q15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.
let number = prompt("number bta re");
while(number%2===1){
    number = prompt("number bta re");
    if(number%2===0) break
}

// small problem in my code here the prompt always gives string so the modulus operator is not working properly
// correction on code

let number1 = prompt("number bta re");
number1 = Number(number1);
if(number1%2===0) { console.log("even no. found");}
while(number1%2===1){
    number1 = prompt("number bta re");
    number1 = Number(number1);
    if(number1%2===0) break;
}

// Q16.  Print numbers between two user inputs
// Input start and end using prompt() → print all between.\

let start = +prompt("give a number");
let end = +prompt("give a number");
if(start<end){
    for(start;start<end;start++){
        console.log(start);
    }
}
else{
    let start = +prompt("give a number");
let end = +prompt("give a number");
}
// prompt ke input jo string se number me convert karna hai jo ki kahi par nahi kiya hu mai vahi thik karna hai bas 
// yaha trick use karta hu +prompt wala 


// Q17.  Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.

let count3 = 0;
for(let i=1; i<21;i++){
    if(count3===3) break;
    if(i%2===1){
        console.log(i);
        count3++;
        
    }
}
// same

// Q.18  Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.
let counter = 0 ;

for(let i=1;i<6;i++){
    let a = +prompt("numbers");
    
    if(a>=0){
        counter++;
    }
}
console.log(counter);


// Q19.ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance
let a1 = prompt ("enter amount");
let balance = 10000;
for(let i =1 ;i<3;i++){
     a1 = prompt ("enter amount");
    console.log(a);
    
}
if(a1<balance){
    console.log("balance duducteed");
}
else{
    console.log("insufficient balance");
}

// the question said different solution because the approach is different 
// kyoki question hi kuchh or kah rha hai maine gaalat sochkar solve kar iya hai 

let balance1 = 1000;
let flag = false;
let counter1 = 0;

while(balance1 > 0 && counter1 !== 3){
    let withdraw = +prompt("kitna paisa wwithdraw karna hai");
    counter++;
    if(withdraw <= balance1) balance1 -= withdraw;
    else{
        flag=true;
        break;
    }
}
if(flag ===true){
    console.log("Insufficient balance");
}
console.log(`Balance : ${balance1}`);


// do while loop 

//  in industry the do while loop is not used because all the work of do while loop will be done with the help of while + if all the cases and conditions are handledby this 
// so the use of this in industry is not much 

// syntax 

// initialization
// do{
    // code

    // change;
// }
// while(condition)


// ex.
 let i = 0;
do{
    console.log(i);
    i++;
}
while(i<10);


// Recursion in java Script 

//  basically  recursion said function calling itself 
//  ek function ka khud ko hi call karna 

// ye perticular code chala dene par stack full ho jane ka ek error theow hoga kyoki yaha pe function calling ka koi end nahi hai 
// to ye calling process chalta hi rahega rukega nahi 

// function abcd(){
//     console.log("hey");
//     abcd();
// }
// abcd();

// ex.

function abcd(n){
    console.log(n);
    abcd(n-1);
}
abcd(5);


// loop control statement (break ,continue)
// break ---  loop ko break karne ke kam aata hai matlab loop se bahar aane ke kam me aata hai 
// continue --- continue ka kam hai just alag thoda ye skip karne ke liye use karte hai jis perticular condition ke liye continue use karte hai vo condition ke liye jo bhi operation rahta hai vo skip ho jata hai 

// ex. 

for(let i=0;i<10;i++){
    if(i%2===0) continue;
    console.log(i);
}
// even numbers skip ho gaye 

for(let i=0;i<11;i++){
    if(i===5) continue; // 5 skip ho jayega baki sab print hoga lekin
    console.log(i);
}