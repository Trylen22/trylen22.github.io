// Keep a keyboard-operable control in reach during playback.
const film = document.querySelector('video');
const button = document.querySelector('.play');
function toggle() {
  if (film.paused) film.play().catch(() => { film.controls = true; });
  else film.pause();
}
button.onclick = film.onclick = toggle;
film.onplay = () => {
  button.textContent = 'Pause';
  document.body.classList.add('playing');
};
film.onpause = () => {
  button.textContent = film.ended ? 'Play again' : 'Resume';
  document.body.classList.remove('playing');
};
