var card = document.querySelector('#card')
var i = document.querySelector('i')
card.addEventListener('dblclick',function(){
    i.style.opacity=0.6
    i.style.transform='translate(-50%,-50%) scale(2) rotate(0deg)'
    setTimeout(function(){
        i.style.transform='translate(-50%,-400%) scale(2) rotate(0deg)'
    },600)
    setTimeout(function(){
        i.style.opacity=0
    },500)
    setTimeout(function(){
        i.style.transform='translate(-50%,-50%) scale(0) rotate(0deg)'
    },1000)
})