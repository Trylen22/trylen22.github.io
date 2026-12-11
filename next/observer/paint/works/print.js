// Scale the finished sheet, including any typeset layers, in its original coordinates.
const sheet = document.querySelector('.poster') || document.querySelector('#paint');
function fit() {
  const scale = Math.min(innerWidth / sheet.offsetWidth, (innerHeight - 56) / sheet.offsetHeight, 1);
  sheet.style.setProperty('--fit', scale);
}
fit();
addEventListener('resize', fit);
