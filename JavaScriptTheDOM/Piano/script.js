var keys = document.querySelectorAll('.a, .b');

keys.forEach(key => {
  key.addEventListener('click', () => {
    var audio = key.querySelector('audio');
    // audio.currentTime = 0; // repeat click pe sound
    audio.play();
  });
});
