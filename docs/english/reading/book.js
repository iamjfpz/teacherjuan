const book = document.querySelector('.reader');
const controls = book.querySelector('.controls');
const prev = book.querySelector('#prev');
const next = book.querySelector('#next');
const counter = book.querySelector('output');
const square = book.dataset.format === 'square';
const total = Number(book.dataset.count);
const narrow = matchMedia('(max-width: 760px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const title = book.querySelector('h1').textContent;
const stage = document.createElement('div');
stage.className = 'book-stage';
const spread = document.createElement('div');
spread.className = 'spread';
stage.append(spread);
book.querySelector('#page').replaceWith(stage);
book.classList.add('digital');
const slider = document.createElement('input');
slider.type = 'range';
slider.min = 1;
slider.max = total;
slider.setAttribute('aria-label', 'Ir a la página');
counter.before(slider);
function tool(text, action) {
  const button = document.createElement('button');
  button.textContent = text;
  button.onclick = action;
  controls.append(button);
  return button;
}
const zoom = tool('Ampliar', () => {
  const active = book.classList.toggle('magnified');
  zoom.textContent = active ? 'Reducir' : 'Ampliar';
  zoom.setAttribute('aria-pressed', active);
  stage.scrollTo(0, 0);
});
if (document.fullscreenEnabled) {
  const expand = tool('Pantalla completa', async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await book.requestFullscreen();
  });
  document.addEventListener('fullscreenchange', () => {
    expand.textContent = document.fullscreenElement ? 'Salir' : 'Pantalla completa';
  });
}
let current = 1;
let end = 1;
let half = 0;
const split = n => !square && narrow.matches && n > 1 && n < total;
function display(n, side = 0, direction = 0) {
  if (!Number.isInteger(n) || n < 1 || n > total) return;
  const pair = square && !narrow.matches && n > 1 && n < total;
  current = pair ? n - n % 2 : n;
  end = current + Number(pair);
  half = split(n) ? side : 0;
  spread.className = 'spread ' + (pair ? 'pair' : square ? 'square' : split(n) ? 'half' : 'wide');
  spread.replaceChildren();
  for (let i = current; i <= end; i++) {
    const img = new Image();
    img.alt = title + ' · Página ' + i;
    img.src = i + '.webp';
    if (half) img.className = 'right-half';
    spread.append(img);
  }
  counter.textContent = (pair ? current + '–' + end : current) +
    (split(n) ? (half ? 'b' : 'a') : '') + ' / ' + total;
  slider.value = n;
  slider.setAttribute('aria-valuetext', counter.textContent);
  prev.disabled = current === 1;
  next.disabled = end === total;
  stage.scrollTo(0, 0);
  history.replaceState(history.state, '', '#p' + current + (half ? 'b' : ''));
  if (direction && !reduced.matches) {
    spread.animate([
      {transform: 'perspective(1200px) rotateY(' + (direction * 17) + 'deg)', opacity: .5},
      {transform: 'perspective(1200px) rotateY(0)', opacity: 1}
    ], {duration: 260, easing: 'ease-out'});
  }
}
function turn(delta) {
  if (split(current) && (delta > 0 ? !half : half)) display(current, 1 - half, delta);
  else display(delta > 0 ? end + 1 : current - 1, delta < 0 ? 1 : 0, delta);
}
prev.onclick = () => turn(-1);
next.onclick = () => turn(1);
slider.oninput = () => display(slider.valueAsNumber);
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target === slider) return;
  if (event.key === 'ArrowLeft') turn(-1);
  if (event.key === 'ArrowRight') turn(1);
});
let start;
stage.addEventListener('touchstart', e => {
  start = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
stage.addEventListener('touchend', e => {
  if (!start || book.classList.contains('magnified')) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) turn(dx < 0 ? 1 : -1);
  start = null;
});
narrow.addEventListener('change', () => display(current));
const initial = /^#p(\d+)(b?)$/.exec(location.hash);
display(initial && +initial[1] > 0 && +initial[1] <= total ? +initial[1] : 1, initial?.[2] ? 1 : 0);
