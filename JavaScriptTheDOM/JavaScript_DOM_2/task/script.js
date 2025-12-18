var arr =[
    {
        team : 'CSK',
        captian : 'thala',
        trophy : 5,
        primary : 'yellow',
        secondary : 'blue',
    },
    {
        team : 'RCB',
        captian : 'Virat Kohli',
        trophy : 2,
        primary : 'red',
        secondary : 'black',
    },
    {
        team : 'MI',
        captian : 'Rohit Sharma',
        trophy : 5,
        primary : 'blue',
        secondary : 'gold',
    },
    {
        team : 'KKR',
        captian : 'Shreyash Iyyr',
        trophy : 3,
        primary : 'purple',
        secondary : 'gold',
    },
    {
        team : 'RR',
        captian : 'Sanju Samson',
        trophy : 2,
        primary : 'Pink',
        secondary : 'Blue',
    },
    {
        team : 'SRH',
        captian : 'Bhuvneshwar kumar',
        trophy : 4,
        primary : 'Orange',
        secondary : 'black',
    },
    {
        team : 'PKSB',
        captian : 'KL Rahul',
        trophy : 3,
        primary : 'Crimson',
        secondary : 'cream',
    },
];

var p = arr[Math.floor(Math.random()*arr.length)];
var bg = document.querySelector('#main');
var box = document.querySelector('#box');
var btn = document.querySelector("button");
var h = document.querySelector("#box h1");
var h2 = document.querySelector("#box h2");
var h4 = document.querySelector("#box h4");

btn.addEventListener('click',function(){
    var p = arr[Math.floor(Math.random()*arr.length)];
    bg.style.backgroundColor = p.secondary;
    box.style.backgroundColor = p.primary;
    h.innerHTML=p.team;
    h2.innerHTML=p.captian;
    h4.innerHTML=p.trophy;


})