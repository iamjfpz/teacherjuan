/* One set of portrait pages; desktop groups them into the original two-page spreads. */
(() => {
  const data = JSON.parse(document.getElementById('reader-data').textContent);
  const pages = data.pages;
  const total = pages.length;
  const viewport = window.matchMedia('(min-width: 900px) and (pointer: fine)');
  const mode = document.getElementById('reading-mode');
  const spread = document.getElementById('page-spread');
  const counter = document.getElementById('page-counter');
  const prev = ['prev', 'prev-bottom'].map(id => document.getElementById(id));
  const next = ['next', 'next-bottom'].map(id => document.getElementById(id));
  let current = 1;

  function doublePage() {
    return mode.value === 'double' || (mode.value === 'auto' && viewport.matches);
  }

  function group(page) {
    if (!doublePage() || page === 1 || page === total) return [page];
    const left = page % 2 === 0 ? page : page - 1;
    return [left, Math.min(left + 1, total)];
  }

  function render() {
    const visible = group(current);
    current = visible[0];
    spread.classList.toggle('double', visible.length > 1);
    spread.classList.toggle('single', visible.length === 1);
    const nodes = visible.map(number => {
      const item = pages[number - 1];
      const element = document.createElement('div');
      element.className = 'graded-page';
      const img = document.createElement('img');
      img.src = item.file;
      img.width = 1000;
      img.height = 1415;
      img.alt = item.text ? data.pagename + ' ' + number : data.illustration + ' · ' + data.pagename + ' ' + number;
      img.draggable = false;
      element.append(img);
      if (item.text) {
        const transcript = document.createElement('div');
        transcript.className = 'visually-hidden';
        transcript.textContent = item.text;
        element.append(transcript);
      }
      return element;
    });
    spread.replaceChildren(...nodes);
    const last = visible[visible.length - 1];
    counter.textContent = visible.join('–') + ' / ' + total;
    prev.forEach(button => button.disabled = current === 1);
    next.forEach(button => button.disabled = last === total);
    // Warm up the next spread without loading every page on mobile.
    for (let i = last + 1; i <= Math.min(total, last + (doublePage() ? 2 : 1)); i++) {
      const image = new Image();
      image.src = pages[i - 1].file;
    }
  }

  function turn(delta) {
    const visible = group(current);
    const target = delta > 0 ? visible[visible.length - 1] + 1 : visible[0] - 1;
    if (target < 1 || target > total) return;
    current = target;
    render();
  }

  prev.forEach(button => button.addEventListener('click', () => turn(-1)));
  next.forEach(button => button.addEventListener('click', () => turn(1)));
  mode.addEventListener('change', render);
  viewport.addEventListener('change', () => { if (mode.value === 'auto') render(); });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.matches('button, input, textarea, select, [contenteditable="true"]')) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); turn(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); turn(1); }
  });

  // Mobile: a deliberate horizontal swipe turns a page; vertical moves still scroll.
  let start = null;
  spread.addEventListener('touchstart', event => {
    if (event.touches.length === 1) start = [event.touches[0].clientX, event.touches[0].clientY];
    else start = null;
  }, {passive: true});
  spread.addEventListener('touchend', event => {
    if (!start || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start[0], dy = touch.clientY - start[1];
    if (Math.abs(dx) >= 70 && Math.abs(dx) > Math.abs(dy) * 1.6) turn(dx < 0 ? 1 : -1);
    start = null;
  }, {passive: true});
  render();
})();
