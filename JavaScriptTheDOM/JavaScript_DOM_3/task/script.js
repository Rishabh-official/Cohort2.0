var btn = document.querySelector("button");
var main = document.querySelector("#main");

var arr =['learn Js','JS is Love','Practice Everyday','Be better everyday','learn with past experience','I am Rishabh','learn with Sheryians'];
btn.addEventListener('click',function(){
    var h1 = document.createElement('h1');
    h1.innerHTML = arr[Math.floor(Math.random()*arr.length)]
    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);
    var x = Math.random()*100;
    var y = Math.random()*100;
    var r = Math.random()*360;
    var scale = Math.random()*3;

    
    h1.style.position='absolute';
    // h1.style.color = `rgb(${c1},${c2},${c3})`;
    // h1.style.border= '2px' ,'solid',`rgb(${c1},${c2},${c3})`
    h1.style.color='white';
    h1.style.left= x + '%';
    h1.style.top= y + '%';
    h1.style.rotate= r + 'deg '
    h1.style.scale= scale;
    h1.style.borderRadius = '2px'

    main.appendChild(h1);
})