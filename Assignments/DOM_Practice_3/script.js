var main = document.querySelector("#main");

main.addEventListener('mousemove',function(dets){
    var div = document.createElement("div");

    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);
    var c4 = Math.random()
    var s = Math.random()

    div.style.height = '30px'
    div.style.width= '30px'
    div.style.borderRadius = "50%"
    // div.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    div.style.border = `3px solid rgb(${c1},${c2},${c3},${c4})`
    div.style.position = "absolute";
    div.style.left= dets.x+'px'
    div.style.top= dets.y+'px'
    div.style.scale = s
    div.style.filter = "blur(1px)";

    // box.style.textShadow = "4px 4px 12px rgba(0,0,0,0.4)";
    main.appendChild(div)
})