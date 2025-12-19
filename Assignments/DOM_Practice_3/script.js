var main = document.querySelector("#main");

var hover = function(dets){
    var div = document.createElement("div");

    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);
    var c4 = Math.random()
    var s = Math.random()

    div.style.height = '30px'
    div.style.width= '30px'
    // div.style.borderRadius = "50%"
    div.style.clipPath =
    "polygon(49% 18%, 76% 2%, 100% 16%, 98% 56%, 78% 84%, 50% 100%, 26% 86%, 0 54%, 0 21%, 18% 4%);";
    // div.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    div.style.border = `3px solid rgb(${c1},${c2},${c3},${c4})`
    div.style.position = "absolute";
    div.style.left= dets.x+'px'
    div.style.top= dets.y+'px'
    div.style.scale = s
    div.style.filter = "blur(1px)";
    setTimeout(() => {
        // main.removeEventListener('mousemove',hover)
        div.style.opacity = 0;
    }, 1000);
    // box.style.textShadow = "4px 4px 12px rgba(0,0,0,0.4)";
    main.appendChild(div)
};


//for heart shape by chatgpt


// var hover = function (dets) {
//     var div = document.createElement("div");
//     div.classList.add("heart");
  
//     div.style.left = dets.x + "px";
//     div.style.top = dets.y + "px";
//     div.style.opacity = 1;
  
//     setTimeout(() => {
//       div.style.opacity = 0;
//     }, 400);
  
//     main.appendChild(div);
//   };
  
main.addEventListener('mousemove',hover);

