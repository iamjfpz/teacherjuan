if (document.querySelector('.reader.portrait')) {
  const page = document.querySelector('#page');
  const previous = document.querySelector('#prev');
  const next = document.querySelector('#next');
  const count = Number(document.querySelector('.reader').dataset.count);
  let current = 1;

  function turn(delta) {
    const number = current + delta;
    if (number < 1 || number > count) return;
    current = number;
    page.src = number + '.webp';
    page.alt = 'Página ' + number;
    document.querySelector('output').textContent = number + ' / ' + count;
    previous.disabled = number === 1;
    next.disabled = number === count;
  }

  previous.onclick = () => turn(-1);
  next.onclick = () => turn(1);
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft') turn(-1);
    if (event.key === 'ArrowRight') turn(1);
  });
} else {
  import('./book.js');
}
