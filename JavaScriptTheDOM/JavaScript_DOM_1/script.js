var h1 = document.querySelector('h1');
var inc = document.querySelector('#inc');
var dec = document.querySelector('#dec');

let a = 0;
// h1.innerHTML = "hello abhia";
inc.addEventListener('click',function(){
    a++;
    h1.innerHTML = a;
})
dec.addEventListener('click',function(){
    a--;
    h1.innerHTML = a;
})