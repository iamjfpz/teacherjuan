const form = document.querySelector('.pager');
const number = form.querySelector('input');
const image = document.querySelector('.paper img');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
const zoom = document.querySelector('#zoom');
const last = Number(number.max);
let current = 1;

function showPage(page) {
  if (!Number.isInteger(page) || page < 1 || page > last) return;
  current = page;
  number.value = page;
  previous.disabled = page === 1;
  next.disabled = page === last;
  image.alt = 'Página ' + page;
  image.src = page + '.webp';
  image.parentElement.scrollTo(0, 0);
  history.replaceState(history.state, '', '#p' + page);
}

form.onsubmit = event => {
  event.preventDefault();
  showPage(number.valueAsNumber);
};
previous.onclick = () => showPage(current - 1);
next.onclick = () => showPage(current + 1);
zoom.onclick = () => {
  const large = image.parentElement.classList.toggle('large');
  zoom.setAttribute('aria-pressed', String(large));
  zoom.textContent = large ? 'Reducir' : 'Ampliar';
};
document.addEventListener('keydown', event => {
  if (event.target === number || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') showPage(current - 1);
  if (event.key === 'ArrowRight') showPage(current + 1);
});
const start = Number(location.hash.slice(2));
showPage(Number.isInteger(start) && start >= 1 && start <= last ? start : 1);
