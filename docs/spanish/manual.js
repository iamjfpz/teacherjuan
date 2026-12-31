const form = document.querySelector('.pager');
const number = form.querySelector('input');
const image = document.querySelector('.paper img');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
const zoom = document.querySelector('#zoom');
const last = Number(number.max);
let current = 1;
const fields = document.querySelector('#fields');
const practice = document.querySelector('.practice');
const message = practice.querySelector('[role=status]');
const responses = new Map();
const clean = value => value.normalize('NFC').trim().replace(/\s+/g,' ')
  .replace(/[.!?;]+$/g,'').toLowerCase().replace(/\s*\+\s*/g,'+');

function renderFields(page) {
  const items = exercises[page] || [];
  const values = responses.get(page) || [];
  responses.set(page, values);
  practice.hidden = !items.length;
  fields.replaceChildren();
  message.textContent = '';
  const groups = items.map(([rect, key], index) => {
    const radio = typeof key === 'string';
    const options = radio ? rect : [['', ...rect]];
    return options.map(([value, left, top, width, height], i) => {
      const input = document.createElement('input');
      input.type = radio ? 'radio' : 'text';
      input.name = 'answer-' + index;
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.setAttribute('aria-label', 'Respuesta ' + (index + 1) +
        (radio ? ', opción ' + (i + 1) : ''));
      Object.assign(input.style, {
        left: left + '%', top: top + '%', width: width + '%', height: height + '%'
      });
      input.value = radio ? value : values[index] || '';
      if (radio) input.checked = values[index] === value;
      input.oninput = () => {
        values[index] = input.value;
        groups[index].forEach(el => el.removeAttribute('aria-invalid'));
        message.textContent = '';
      };
      fields.append(input);
      return input;
    });
  });
  document.querySelector('#check').onclick = () => {
    let correct = 0, pending = 0;
    items.forEach(([, key], index) => {
      const value = values[index] || '';
      if (!value.trim()) { pending++; return; }
      const ok = typeof key === 'string' ? key === value :
        key.some(answer => clean(answer) === clean(value));
      if (ok) correct++;
      for (const input of groups[index]) {
        if (input.type === 'text' || input.checked) input.setAttribute('aria-invalid', String(!ok));
      }
    });
    message.textContent = correct + ' correctas · ' + (items.length - correct - pending) +
      ' por revisar · ' + pending + ' en blanco';
  };
  document.querySelector('#clear').onclick = () => {
    responses.delete(page);
    renderFields(page);
  };
}

function showPage(page) {
  if (!Number.isInteger(page) || page < 1 || page > last) return;
  current = page;
  number.value = page;
  previous.disabled = page === 1;
  next.disabled = page === last;
  image.alt = 'Página ' + page;
  image.src = page + '.webp';
  image.closest('.paper').scrollTo(0, 0);
  renderFields(page);
  history.replaceState(history.state, '', '#p' + page);
}

form.onsubmit = event => {
  event.preventDefault();
  showPage(number.valueAsNumber);
};
previous.onclick = () => showPage(current - 1);
next.onclick = () => showPage(current + 1);
zoom.onclick = () => {
  const large = image.closest('.paper').classList.toggle('large');
  zoom.setAttribute('aria-pressed', String(large));
  zoom.textContent = large ? 'Reducir' : 'Ampliar';
};
document.addEventListener('keydown', event => {
  if (event.target instanceof HTMLInputElement || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') showPage(current - 1);
  if (event.key === 'ArrowRight') showPage(current + 1);
});
const start = Number(location.hash.slice(2));
showPage(Number.isInteger(start) && start >= 1 && start <= last ? start : 1);
