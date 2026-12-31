const stage = document.querySelector('#stage');
const lang = document.querySelector('#placement').dataset.language;
const levels = ['A1','A2','B1','B2','C1','C2'];
const answers = [];
const orders = questions.map(() => {
  const values = [1,2,3];
  for (let i=2; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [values[i],values[j]] = [values[j],values[i]];
  }
  return [...values,4];
});
const start = document.querySelector('#start');
start.disabled = false;
start.onclick = () => show(0);

function show(i) {
  const row = questions[i];
  stage.innerHTML = `
    <div class="count">Pregunta ${i+1} de 30</div>
    <progress aria-label="Progreso" max="30" value="${i+1}"></progress>
    <form><fieldset><legend lang="${lang}">${row[0]}</legend>
    ${orders[i].map(k => `<label lang="${k===4?'es':lang}">
      <input type="radio" name="choice" value="${k}" required ${answers[i]===k?'checked':''}>
      ${row[k] ?? 'No lo sé'}</label>`).join('')}</fieldset>
    <div class="actions"><button type="button" class="back" ${i?'':'disabled'}>Anterior</button>
    <button>${i===29?'Revisar':'Siguiente'}</button></div></form>`;
  stage.querySelector('form').onchange = e => answers[i] = Number(e.target.value);
  stage.querySelector('.back').onclick = () => show(i-1);
  stage.querySelector('form').onsubmit = e => {
    e.preventDefault();
    if (i===29) review(); else show(i+1);
  };
  stage.focus();
}

function review() {
  stage.innerHTML = `<h2>Revisa tus respuestas</h2>
    <p>Has marcado «No lo sé» en ${answers.filter(n=>n===4).length} de 30. Pulsa una respuesta para cambiarla.</p>
    <button id="finish">Ver mi nivel</button>
    ${questions.map((row,i)=>`<button class="edit" data-index="${i}">${i+1}. ${row[0]}<br>→ ${row[answers[i]]??'No lo sé'}</button>`).join('')}`;
  stage.querySelectorAll('.edit').forEach(b=>b.onclick=()=>show(Number(b.dataset.index)));
  stage.querySelector('#finish').onclick = result;
  stage.focus();
}

function result() {
  const scores = levels.map((_,i)=>answers.slice(i*5,i*5+5).filter(n=>n===1).length);
  const gap = scores.findIndex(n=>n<4);
  const passed = gap<0 ? 6 : gap;
  const uneven = scores.slice(passed+1).some(n=>n>=4);
  const estimate = levels[passed-1] ?? 'A1 aún sin confirmar';
  stage.innerHTML = `<div class="eyebrow">Nivel orientativo · MCER</div>
    <h2 class="score">${estimate}</h2>
    <p>${scores.reduce((a,b)=>a+b)} aciertos de 30 · ${answers.filter(n=>n===4).length} sin responder</p>
    <div class="bands">${levels.map((l,i)=>`<span>${l} <b>${scores[i]}/5</b></span>`).join('')}</div>
    <p>El piloto estima el último nivel con al menos 4 de 5 aciertos en cada bloque desde A1.
    ${uneven?'Tus resultados son irregulares. El nivel puede estar infravalorado. Revisa los errores con tu profesor.':''}</p>
    <p><b>${passed===6?'Prueba tareas de expresión oral y escrita de C2.':'Te recomendamos practicar '+levels[passed]+'.'}</b>
    Esta estimación se limita a gramática, vocabulario y lectura. No certifica tu nivel global.</p>
    <details><summary>Revisar las 30 soluciones</summary>
    ${questions.map((q,i)=>`<p><b>${i+1}. ${levels[Math.floor(i/5)]} · ${answers[i]===1?'Correcta':'Repasar'}</b><br>
    ${q[0]}<br>Tu respuesta · ${q[answers[i]]??'No lo sé'}${answers[i]===1?'':'<br>Solución · '+q[1]}</p>`).join('')}</details>
    <button id="restart">Repetir la prueba</button>`;
  stage.querySelector('#restart').onclick = () => location.reload();
  stage.focus();
}
