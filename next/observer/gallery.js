const params = new URLSearchParams(location.search);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const intro = document.querySelector('#intro');
let seen = false;
try { seen = sessionStorage.getItem('observer-intro') === '1'; } catch {}

function finish() {
  if (!intro.open || intro.dataset.state === 'gone') return;
  intro.dataset.state = 'gone';
  setTimeout(() => intro.close(), 500);
}

if (!reduce.matches && !location.hash && !params.has('nointro') && (!seen || params.has('intro'))) {
  try { sessionStorage.setItem('observer-intro', '1'); } catch {}
  intro.showModal();
  intro.querySelector('.skip').onclick = finish;
  intro.oncancel = e => { e.preventDefault(); finish(); };
  // Skip stays usable even if the CDN or model stalls.
  const timeout = setTimeout(finish, 6000);
  import('./intro.js').then(m => m.run(intro, finish))
    .catch(err => { console.warn('Intro skipped', err); finish(); })
    .finally(() => clearTimeout(timeout));
}

const current = new IntersectionObserver(entries => {
  for (const e of entries) {
    const link = document.querySelector('nav a[href="#' + e.target.id + '"]');
    if (e.isIntersecting) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}, { rootMargin: '-49% 0px -49%' });
document.querySelectorAll('article').forEach(a => current.observe(a));

const play = document.querySelector('.play');
async function loadArm() {
  play.setAttribute('aria-disabled', 'true');
  play.textContent = 'Loading arm…';
  try {
    const { mountArm } = await import('../arm/arm.js');
    await mountArm(document.querySelector('[data-arm]'), play);
    play.removeAttribute('aria-disabled');
    play.textContent = 'Play transfer';
    if (!params.has('armt')) play.click();
  } catch (err) {
    console.warn('Arm unavailable', err);
    const film = document.createElement('a');
    film.href = '../../demos/lite6/';
    film.textContent = 'Watch recording';
    play.replaceWith(film, ' ');
    film.focus();
  }
}
if (params.has('armt')) loadArm();
else play.addEventListener('click', loadArm, { once: true });

import('./mortimer.js').then(m => m.mountMortimer(document.querySelector('[data-mortimer]')));
import('./guys.js').then(m => m.mountGuys(document.querySelector('[data-guys]')));
if (!reduce.matches) {
  if (intro.open) intro.addEventListener('close', () => import('./butterfly.js'));
  else import('./butterfly.js');
}
