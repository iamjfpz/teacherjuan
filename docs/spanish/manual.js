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
const results = new Map();

function place(element, [left, top, width, height]) {
  Object.assign(element.style, {
    left: left + '%', top: top + '%', width: width + '%', height: height + '%'
  });
  fields.append(element);
}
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
      place(input, [left, top, width, height]);
      input.value = radio ? value : values[index] || '';
      if (radio) input.checked = values[index] === value;
      input.oninput = () => {
        values[index] = input.value;
        results.delete(page + ':' + index);
        showResult(index);
        message.textContent = '';
      };
      return input;
    });
  });
  const marks = (marksByPage[page] || []).map(rect => {
    const mark = document.createElement('span');
    mark.className = 'mark';
    mark.setAttribute('aria-hidden', 'true');
    place(mark, rect);
    return mark;
  });
  function showResult(index) {
    const ok = results.get(page + ':' + index);
    marks[index].textContent = ok === undefined ? '' : ok ? '✓' : '✗';
    marks[index].classList.toggle('wrong', ok === false);
    for (const input of groups[index]) {
      input.removeAttribute('aria-invalid');
      if (ok !== undefined && (input.type === 'text' || input.checked)) {
        input.setAttribute('aria-invalid', String(!ok));
      }
    }
  }
  groups.forEach((_, index) => showResult(index));
  function check(refs) {
    let correct = 0, pending = 0;
    refs.forEach(([p, index]) => {
      const key = exercises[p][index][1];
      const value = responses.get(p)?.[index] || '';
      if (!value.trim()) { pending++; return; }
      const ok = typeof key === 'string' ? key === value :
        key.some(answer => clean(answer) === clean(value));
      if (ok) correct++;
      results.set(p + ':' + index, ok);
      if (p === page) showResult(index);
    });
    message.textContent = correct + (correct === 1 ? ' correcta · ' : ' correctas · ') + (refs.length - correct - pending) +
      ' por revisar · ' + pending + ' en blanco';
  }
  for (const [i, [rect, refs]] of (checksByPage[page] || []).entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Check';
    button.setAttribute('aria-label', 'Check · Corregir ejercicio ' + (i + 1));
    button.onclick = () => check(refs);
    place(button, rect);
  }
  document.querySelector('#check').onclick = () => check(items.map((_, i) => [page, i]));
  document.querySelector('#clear').onclick = () => {
    items.forEach((_, i) => results.delete(page + ':' + i));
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
