var main = document.querySelector('#main')
var h1 = document.querySelector('h1')
var crs =  document.querySelector('#cursor')
document.body.addEventListener('keydown',function(dets){
    h1.innerHTML = dets.code
})
var div = function(dets){
    var box = document.createElement('div');
    var c1 = Math.floor(Math.random()*256)
    var c2 = Math.floor(Math.random()*256)
    var c3 = Math.floor(Math.random()*256)
    box.style.position = 'absolute';
    box.style.zIndex =9
    box.style.width = '50px'
    box.style.height = '50px'
    box.style.borderRadius='10px'
    box.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    box.style.left = dets.x+'px'
    box.style.top = dets.y+'px'
    main.appendChild(box)
}
main.addEventListener('click',div)

main.addEventListener('mousemove',function(dets){
    // crs.style.position='absolute'
    crs.style.left = dets.x +'px'
    crs.style.top = dets.y +'px'
})