var btn = document.querySelector("button");
var h1 = document.querySelector("h1");
var inner = document.querySelector('.inner')
var grow =0;

var num = 50+Math.floor(Math.random()*50);
btn.addEventListener('click',function(){
    btn.style.pointerEvents='none'
    var int = setInterval(function(){
         grow++;
         h1.innerHTML = grow+'%'
         inner.style.width= grow+'%';
        
    },num)
    setTimeout(function(){
        clearInterval(int)
        btn.innerHTML = 'Downloaded';
        btn.style.opacity=0.5
        console.log(`your file is downloaded in ${num/10}seconds`)
    },num*100)
})

