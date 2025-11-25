// disscussion on coonditional and loops 

// conditionals 
// [if,else,if-else,else-if,ternary,swtich case]

// --> programminf me kai bar aisa phase aata hai jaha pe  apko decide karna padta hai ki kya karien , option A choose kare ya Option B choose kare 

// --> agar barish ho rahi hai to print karo hello nahi to print karo bye-bye 
// --> user passward do --> agar sahi hai to accept karo nahi to error dega 

if(condition){
  //code
}
else{
    //code
}

// condition ---> isme aisi chij likhni hoti hau jo true ya false ho ya true & false me convert ho jaye 

// concept of truthy and falsy 

// falsy value :- 0, " ", NaN , null , false , undefined,document.all
// baki bachi jitni bhi chij sab truthy value hoti hai 

// ex
if(condition){}
else if(condition){}
else if(condition){}
else if(condition){}
else{}

// ternary operator 
// ? : ye dono true or false hone per output detee haai 
// syntax

// condition ? true : false

// ex 
12<13 ? console.log("true hai ji") : console.log("false hai ji");

// switch case 
// kuchh nahi bas seich keyward ke bad ek braket hota hai jisme case kaa number ya phir nam likhna hota hai to agar vo kisi case se match karta hai to vo us perticular case ka output deta hai or na match karne par ek default case hota hia vo output milta hai 

// ex 
switch(2){
    case 1 : 
    console.log("kon ho ji aap");
    break;

    case 2: 
    console.log("kyo ho ji aap");
    break;
    case 3 : 
    console.log("kaise ho ji aap");
    break;
    case 4 : 
    console.log("aap ho bhi ji ");
    break;
    default : 
    console.log("sab moh maya hai");
}

// secand wala case se match kar raha hai vahi output me milega 
// kyo ho ji app 

// LOOPS 
// basically  sir ne loops ko do hisso me bat kar rakha hai ek jisme static changes hote hai matlab vo ek hi chij bar abr  print or repeat karta hai or dusri side vo jisme repeatation of print to hota hia lekin values different print hoti hai ye hota hai dynamic loop 

// StraightForward loops : -- static --> na hi values badlti hai or na hi printing badlegi 

// Dynamic loops : -- value bhi bad sakti hai or printing bhi badal sakti hai 

// for loops 

// syntax

// for(start; end; change){}
// straightForward Loop
// 5 bar hello print karo 
for( let i =0 ; i<5 ; i++){
    console.log("hello");
}
// --> jab koi ek hi chij ko bar bar print honi hau isse koi faraak nahi padta hai  ki tumahara loop ka i ki value kaha sse shuru ho raahi hau 

// dynamic loop 

// 1 se 5 tak print karo 
for(let i=1;i<6;i++){
    console.log(i);
}

// ulta printing ka technique
// 30 se 10 tak print kar 

for(let i=30;i>9;i--){
    console.log(i);
}

// 10 se 1 tak print karo 7 or 5 ko chhod kar 
for(let i=10;i>0;i--){
    if(i===5 || i===7){
    }
    console.log(i);
}

// for(let i=10;i>0;i--){
//     if(i !==5 && i!==7){
//         console.log(i);
//     }
// }