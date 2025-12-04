// array 

// ----> ek se jyada members  rakhne ki jagah 
// let arr = [1,2,3,4,5,6,7];
// indexing zero se start hota hai 

// how to create 

let aa =[];
let aaa = new Array();

// accessing 
// by index value 

// functions on arrays :--

let a = [1,2,3,4,5,6];

// ---> .push() ---> last me value add karne ke liye use hoga hai 

a.push(7);
console.log(a); //[1,2,3,4,5,6, 7(added) ]


// ---> .pop() ---> last se value hatane ke liye use hota hai 

a.pop();
console.log(a); // [1,2,3,4,5,6] 7 is removed 

// ---> .shift() ---> shuru se value hatata hai 

a.shift();
console.log(a); // [2,3,4,5,6] 1 is removed 

// ---> .unshift() ---> samne me value add karta hai 

a.unshift(1);
console.log(a); // [1,2,3,4,5,6] 1 is added in the array

// ---> .indexof() ---> kisi bhi value ki index no bata deta hai ki vo kaha par present hai 

a.indexOf(2); // 1 index
console.log(a);

// Array De-structuring 

let [b,c] = a;
// b =1 , c=2 
// by using b and c the value 1&2 will be accessed 


// filter() ---> ye purane ke basis pe kuchh values ko filter karta hai means agar condition true hoti hai to vo naye array me jayega or condition false ho jayegi to vo nahi jayega vo filter ho jayegaa 

// Ex 
let numbers = [1,2,3,4,5,6,7,8,9,10];
let num = numbers.filter( (n) => { return val<5 } );
console.log(num); // [1,2,3,4]

// map() ---> ye purane array ke basis pe naye array me kuchh values ko map karta hai means ki har ek value pe kuchh operation karta hai or vo naye array me jayega return karta hai 

// ex 
let num1 = numbers.map((val)=>{return val+2;});
console.log(num1); // [3,4,5,6,7,8,9,10,11,12]

// reduce() ---> ye purane array se values ko reduce karne ke liye use hota hai means ye ek value return karti hai jo ki pure array ko reduce karke deti hai 
// iske pas ek accumulator hota hai jo ki purane calculations ko yad rakhta hai or uska use karta hai naye calculation ke time 

// ex

let num2 = numbers.reduce (function(accumulator, val){
    return accumulator + val;
},0); // 0 is initial value of accumulator
console.log(num2); // 55 (1+2+3+4+5+6+7+8+9+10)

// some() ---> ye purane array ke value pe check karti hai condition agar condition true hoti hai to ouput true deti hI Matlab true or false ke basis pe answer deta hai 
// ye agar ek value bhi candition satisfy kare to output deta hai 
// ex

let num3 =numbers.some((val)=>{return val>5}); 
console.log(num3); // true (kyuki 6,7,8,9,10 sabhi 5 se bade hai)

// every() ---> ye purane array ke har ek value pe condition check karta hai agar sabko satisfy karta hai tabhi vo output deta hai true varna false deta hai output 

// ex
let num4 = numbers.every((val)=>{ return val>0});
console.log(num4); // true (kyuki sabhi values 0 se bade hai)

// find() ---> ye purane array se kuchh perticular value ko find karne ke liye use hota hai lekin jaaha pahle vo value mil jati haivahi par ruk jati hai uske bad bhale bad me vo vo value or ho lekin usko accept nahi karta hai 

// ex
let num5 = numbers.find((val)=>{ return val ===3});
console.log(num5); // 3


// spread operator 

//  ye copy karne ke liye use hota hai array ko agar direct variable assigning ke thruogh karte hai to sirf index hi jata hai naki value 
let arr1 = [1,2,3];
let arr2 = arr1; // ye sirf index ko copy karega
let arr3 = [...arr1]; // ye value ko copy karega
console.log(arr2); // [1,2,3]
console.log(arr3); // [1,2,3]
arr1.push(4);
console.log(arr1); // [1,2,3,4]
console.log(arr2); // [1,2,3,4] (kyuki ye sirf index ko copy karta hai)
console.log(arr3); // [1,2,3] (kyuki ye value ko copy karta hai)


// iterating over Arrays using -['for loop' , 'forEach']

let arr4 = [2,4,6,8,10];
// for loop

for(let i=0; i< arr4.length; i++){
    console.log(arr4[i]); // 2 4 6 8 10
}

// forEach loop

arr4.forEach((val)=>{
    console.log(val); // 2 4 6 8 10
}
);


// DEVELOPER MINDSET 

// DEVELOPER KO CODE YAD NAHI RAHTS HAI USKO PAS LOGICS PATA HOTA HAI KI KAISE KARNA HAI 
// ACTUAL HUM FAS JA RAHE HAI KI HAME CODE YAD NAHI RAHTE HAI KARKE LEKIN HUME CODE YAD HI NAHI KARNA HAI HUME AISI CHIJE BANANI PADEGI JO BANI HI NAH TO USKE LIYE HAME CHIJE KAISE KAM KARTI HAI VO SIKHNA CHAHIYE NAKI CODE YAD KARNA VO CHAT GPT KI MADAD SE HO JAYEGA 
// HUM LOGIC PATA KARENGE KI KAISE KARNA HAI OR CHAT GPT SE CODE LE LENGE BAS HUMARA LOGIC STRONG HONA CHAHIYE

// KYA NAHI KARNA HAI   
// chat gpt se end to end project ke liye code nahi mangna hai hume apne project  ka structure kaise banega vo dekhana hai and dhere dhere ek ek part ko implement karne ki or dhyan dena hai 
// hum ek ek part ko chat gpt se karva sakte hai lekin pura project nahi karva sakte hai vo galat hi dega 



// objects

// understanding what are objects in JAVA Scripts
// ['key value pair'] 

// curly {} braces me jaha key values pair hote hai vo object hota hai 

// how to create objects 

let obj = {};
let obj1 = new Object();

// creating OBjects , accessing properties , and nested objectss

let obj2 ={
    name:"ram",
    class: "7th",
    pta : "rampur",
    age:14,
};

// accessing methods
obj2.name; // "ram" dot method
obj2['class']; // "7th" bracket method

// deleteing 

delete obj2.class; // class property is deleted

// nested object

let obj3 ={
    name:"sita",
    socials : {
        insta :"sita_insta",
        facebook : "sita_fb",
    }
};

obj3.socials.facebook; // "sita_fb"

// iterating over objects (for in loop )
for (let key in obj3){
    console.log(`key is ${key} and value is ${obj3[key]}`);
}
// key is name and value is sita
// key is socials and value is [object Object]
// Object Methods
// Object.keys() ---> ye object ke sare keys ko ek array me convert kar deta hai
