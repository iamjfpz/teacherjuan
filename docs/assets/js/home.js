const hero = document.querySelector('.hero');
const wake = document.querySelector('#wake');
const skip = document.querySelector('#skip');
const reset = document.querySelector('#reset');
const languages = hero.querySelector('nav');
const photo = hero.querySelector('img');
const sleepingDescription = photo.alt;
const back = document.querySelector('[data-back]');

function showPage(moveFocus) {
  const ready = location.hash === '#idiomas';
  hero.classList.toggle('ready', ready);
  wake.hidden = skip.hidden = ready;
  languages.hidden = reset.hidden = !ready;
  photo.alt = ready ? 'Cheeky muestra un cartel que dice «¿Qué quieres aprender?»' : sleepingDescription;
  const previous = window.navigation?.entries()[window.navigation.currentEntry.index - 1];
  if (previous?.url && new URL(previous.url).origin === location.origin) {
    back.href = previous.url;
    back.onclick = event => { event.preventDefault(); history.back(); };
  } else {
    back.onclick = null;
    if (ready) back.href = '#inicio';
    else back.removeAttribute('href');
  }
  back.setAttribute('aria-disabled', String(!back.hasAttribute('href')));
  if (moveFocus) {
    (ready ? languages.querySelector('a') : wake).focus({ preventScroll: true });
    window.scrollTo(0, 0);
    if (ready) languages.scrollIntoView({ block: 'nearest' });
  }
}

wake.addEventListener('click', () => { location.hash = 'idiomas'; });
window.addEventListener('hashchange', () => showPage(true));
window.addEventListener('pageshow', () => showPage(false));
showPage(false);
