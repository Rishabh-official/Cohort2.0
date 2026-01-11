var keys = document.querySelectorAll('.a, .b');
// var audio = keys.querySelector('audio');
keys.forEach(key => {
  key.addEventListener('click', () => {
    var audio = key.querySelector('audio');
    audio.currentTime = 0; // repeat click pe sound
    audio.play();
  });
});

// sarthak bhaiya ka tarika 

var audio = new Audio('./asset/28.mp3')
 document.body.addEventListener('keydown',function(dets){
  if(dets.code === 'KeyD'){
    audio.currentTime = 0;
    audio.play()
  }
 });


//   chat gpt bhai se sahayta 

var sounds = {
  KeyA: new Audio('./asset/28.mp3'),
  KeyS: new Audio('./asset/29.mp3'),
  KeyD: new Audio('./asset/30.mp3'),
  KeyF: new Audio('./asset/31.mp3')
};

document.addEventListener('keydown', (e) => {
  if (sounds[e.code]) {
    sounds[e.code].currentTime = 0;
    sounds[e.code].play();
  }
});
