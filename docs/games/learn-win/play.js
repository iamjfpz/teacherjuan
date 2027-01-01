const spanishEdition=document.documentElement.lang==='es'
const es=spanishEdition||new URLSearchParams(location.search).get('lang')==='es', l=+es
const t=(a,b)=>es?b:a, title=t('Learn and Win','Aprende y gana')
document.documentElement.lang=t('en','es')
document.title=title
const games=[
['🎯','The Challenge','El reto','Use each word beginning once. Write the whole word.','Usa cada comienzo una vez. Escribe la palabra completa.'],
['⚔️','The Duel','El duelo','Two teams take turns. Choose the word that matches the clue.','Dos equipos se turnan. Elegid la palabra que corresponde a la pista.'],
['🔎','Hidden Words','Nombres ocultos','Use the topic and missing letters to find the word.','Usa el tema y las letras visibles para completar la palabra.'],
['🧭','Follow the Clues','Siguiendo la pista','Select all four words in the group.','Selecciona las cuatro palabras del grupo.'],
['🎡','Hidden Panel','Panel oculto','Guess letters or solve the whole phrase. Each new letter costs one point.','Prueba letras o resuelve la frase. Cada letra nueva cuesta un punto.'],
['🧮','Human Calculator','La calculadora humana','Start with the first number. Follow the steps in order. Write the result in digits.','Empieza por el primer número. Sigue los pasos en orden y escribe el resultado en cifras.'],
['🧩','Match the Pairs','Cada oveja con su pareja','Match each clue with one word from the list.','Relaciona cada pista con una palabra de la lista.'],
['⚡','Quick-Fire Questions','Preguntas relámpago','Answer as many questions as you can. One timer for the entire round.','Responde tantas preguntas como puedas. Un solo reloj para toda la ronda.'],
['🏆','You Choose','Tú eliges','Pick a topic and a score. Higher scores reveal fewer letters.','Elige tema y puntuación. A más puntos, menos letras visibles.'],
['💡','Clue by Clue','Pista a pista','Guess the word in five clues. Each extra clue costs one point.','Adivina la palabra con cinco pistas. Cada pista extra cuesta un punto.']
]
const $=id=>document.getElementById(id), app=$('app')
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const norm=s=>s.trim().toLowerCase().replace(/[áéíóú]/g,c=>'aeiou'['áéíóú'.indexOf(c)]).replace(/[¿?¡!.,]/g,'').replace(/\s+/g,' ')
const button=(text,action,style='')=>`<button class="${style}" onclick="${action}">${text}</button>`
let g,level=0,limit=60,round,bank,index,score,teams,remaining,deadline,interval,paused,extra,letters,chosen,locked,board,historyRows
function shell(content){
 clearInterval(interval)
 if(spanishEdition){
  const back=g==null?'<a href="../">← Juegos</a>':button('← '+title,'menu()')
  app.innerHTML='<nav>'+back+'<a href="../../../#welcome/es">⌂ Inicio</a></nav>'+content
  return
 }
 app.innerHTML=`<nav><a href="../../${t('english','spanish')}/games/">← ${t('Games','Juegos')}</a>${g==null?'<a href="?lang='+t('es','en')+'">'+t('Español','English')+'</a>':button('↩ '+title,'menu()')}</nav>`+content
}
function menu(){
 g=null
 shell(`<header><small>${spanishEdition?'ESPAÑOL':'ENGLISH · ESPAÑOL'} &nbsp; / &nbsp; A1 · A2</small><h1>${title}</h1><p>${t('Choose a game to begin.','Elige un juego para empezar.')}</p></header><div class="grid">${games.map(([icon,...names],i)=>button('<span class="art"><small>'+String(i+1).padStart(2,'0')+'</small>'+icon+'</span>'+names[l],'setup('+i+')','tile')).join('')}</div>`)
}
function setup(i){
 g=i
 shell(`<header><small>${title}</small><h1>${games[g][1+l]}</h1><p>${games[g][3+l]}</p></header>
 <section class="box"><div class="controls"><label>${t('Level','Nivel')}<select id="level" onchange="level=+this.value"><option value="0">A1</option><option value="1">A2</option></select></label>
 <label>${g===7?t('Round timer','Tiempo por ronda'):t('Time per question','Tiempo por pregunta')}<select id="limit" onchange="limit=+this.value">${[30,60,90,120,0].map(n=>'<option value="'+n+'">'+(n?n+' s':t('No limit','Sin límite'))+'</option>').join('')}</select></label></div>
 <div class="actions">${button('▶ '+t('Play','Jugar'),'start()','go')}${button(t('Print worksheet + answers','Imprimir ficha y soluciones'),'worksheet()')}</div></section>`)
 $('level').value=level;$('limit').value=limit
}
function maths(){
 const nums=t('zero one two three four five six seven eight nine ten','cero uno dos tres cuatro cinco seis siete ocho nueve diez').split(' ')
 const rand=()=>1+Math.floor(Math.random()*9)
 let n=rand(),steps=[nums[n]]
 for(let i=0;i<(level?5:3);i++){
 let k=rand()
 if(level&&i===1){k=2+rand()%3;n*=k;steps.push(t('multiply by ','multiplica por ')+nums[k])}
 else if(n>k&&Math.random()<.6){n-=k;steps.push(t('subtract ','resta ')+nums[k])}
 else{n+=k;steps.push(t('add ','suma ')+nums[k])}
 }
 return {a:String(n),q:steps.join(' → ')}
}
function build(){
 const words=vocabulary[level].map((r,i)=>({a:r[l],q:r[l+2],cat:Math.floor(i/4)}))
 const pool=shuffle(words)
 const topic=w=>topics[w.cat][l]
 let rows=pool.slice(0,g===7?12:g===1?8:6)
 bank=[]
 if(g===0){
 const seen=new Set()
 rows=pool.filter(w=>{const key=w.a.slice(0,2);if(seen.has(key))return false;seen.add(key);return true}).slice(0,7)
 bank=shuffle(rows.map(w=>w.a.slice(0,2).toUpperCase()))
 }
 if(g===1||g===7)rows.forEach(w=>w.opts=shuffle([w.a,...shuffle(words.filter(x=>x!==w)).slice(0,3).map(x=>x.a)]))
 if(g===2)rows.forEach(w=>{w.q=topic(w);w.mask=w.a.split('').map((c,i)=>i% (level?3:2)?'_':c).join('')})
 if(g===3)rows=shuffle(topics.map((pair,c)=>{
 const answers=pool.filter(w=>w.cat===c).map(w=>w.a)
 return {a:answers.join(', '),answers,q:pair[l],opts:shuffle([...answers,...pool.filter(w=>w.cat!==c).slice(0,level?8:4).map(w=>w.a)])}
 }))
 if(g===4)rows=shuffle(phrases[level]).map(r=>({a:r[l],q:r[l+2],points:5}))
 if(g===5)rows=Array.from({length:5},maths)
 if(g===6)bank=shuffle(rows.map(w=>w.a))
 if(g===8)rows=topics.flatMap((pair,c)=>pool.filter(w=>w.cat===c).slice(0,2).map((w,i)=>({...w,q:pair[l]+' · '+w.q,points:10*(i+1),mask:i?'':w.a[0]+'_' .repeat(w.a.length-1)})))
 if(g===9)rows.forEach(w=>{w.hints=[topic(w),w.a.length+t(' letters',' letras'),t('Ends in ','Termina en ')+w.a.at(-1),w.q,t('Starts with ','Empieza por ')+w.a.slice(0,2)];w.points=5})
 return rows
}
function mask(w){
 return g===4?w.a.split('').map((c,i)=>c===' '||i===0||letters.has(norm(c))?c:'_').join(''):w.mask||''
}
function start(){
 round=build();score=0;teams=[0,0];historyRows=[];board=[];remaining=limit*1000
 next()
}
function next(){
 clearInterval(interval)
 if(historyRows.length===round.length)return finish()
 if(g===8){
 shell('<section class="box"><h2>'+games[g][1+l]+' · '+score+'</h2><div class="grid">'+round.map((w,i)=>board.includes(i)?'<button disabled>✓</button>':button(topics[w.cat][l]+' · '+w.points,'ask('+i+')')).join('')+'</div></section>')
 }else ask(historyRows.length)
}
function ask(i){
 index=i;board.push(i);locked=false;extra=0;letters=new Set;chosen=new Set;paused=false
 if(g!==7)remaining=limit*1000
 const w=round[i]
 let status=g===1?'A '+teams[0]+' · B '+teams[1]+' — '+t('Team ','Equipo ')+(i%2?'B':'A'):t('Score ','Puntos ')+score
 shell(`<section class="box"><div class="bar"><span>${games[g][1+l]} · A${level+1}</span><span>${historyRows.length+1}/${round.length} · ${status}</span>
 <time id="clock"></time>${button(t('Pause','Pausa'),'pauseGame()','pause')}</div>
 <div id="task"><p>${games[g][3+l]}</p><h2 id="question"></h2><div class="mask" id="mask"></div>
 <div id="choices" class="choices"></div>
 <div id="entry"></div><div class="actions" id="actions"></div>
 <div id="feedback" role="status"></div></div></section>`)
 $('question').textContent=w.q
 const options=w.opts||(g===6?bank:[])
 $('choices').innerHTML=options.map((s,k)=>button(s,'pick('+k+',this)')).join('')
 if(g===0)$('choices').textContent=bank.join('   ·   ')
 if(g===3)$('entry').innerHTML=button(t('Check','Comprobar'),'checkSelection()','go')
 else if(!options.length)$('entry').innerHTML=`<form class="actions" onsubmit="submitText();return false"><input id="answer" aria-label="${t('Answer','Respuesta')}" placeholder="${t('Answer','Respuesta')}" autocomplete="off" spellcheck="false" ${g===5?'inputmode="numeric"':''} required><button class="go">${t('Check','Comprobar')}</button></form>`
 $('actions').innerHTML=(g===9?button(t('Another clue','Otra pista'),'hint()'):'')+button(t('Skip','Pasar'),'resolve(false)')
 updatePrompt();$('answer')?.focus();resume()
}
function updatePrompt(){
 const w=round[index]
 $('mask').textContent=mask(w).toUpperCase()
 $('mask').hidden=!mask(w)
 if(g===9){
 $('question').textContent=w.hints.slice(0,extra+1).join(' · ')+' ('+(5-extra)+' pt)'
 $('actions').firstChild.disabled=extra===4
 }
 if(g===4)$('question').textContent=w.q+' ('+Math.max(1,5-extra)+' pt) · '+[...letters].join(' ').toUpperCase()
}
function hint(){if(extra<4)extra++;updatePrompt()}
function pick(k,b){
 const w=round[index],value=(w.opts||bank)[k]
 if(g!==3)return resolve(value===w.a)
 if(chosen.has(value))chosen.delete(value);else chosen.add(value)
 b.classList.toggle('selected',chosen.has(value));b.setAttribute('aria-pressed',chosen.has(value))
}
function checkSelection(){const a=round[index].answers;resolve(chosen.size===4&&a.every(x=>chosen.has(x)))}
function submitText(){
 const val=norm($('answer').value),w=round[index]
 if(!val)return
 if(g===4&&val.length===1){
 if(!letters.has(val)&&/^[a-zñ]$/.test(val)){letters.add(val);extra++}
 $('answer').value='';updatePrompt()
 if(!mask(w).includes('_'))resolve(true)
 return
 }
 resolve(val===norm(w.a))
}
function tick(){
 if(locked||paused)return
 remaining=Math.max(0,deadline-performance.now())
 $('clock').textContent=Math.ceil(remaining/1000)+' s'
 $('clock').className=remaining<=10000?'low':''
 if(remaining<=0)resolve(false,true)
}
function resume(){
 if(!limit){$('clock').textContent='∞';return}
 deadline=performance.now()+remaining;interval=setInterval(tick,100);tick()
}
function pauseGame(){
 if(locked)return
 if(!paused&&limit)tick()
 if(locked)return
 paused=!paused;clearInterval(interval)
 $('task').hidden=paused
 document.querySelector('.pause').textContent=paused?t('Resume','Continuar'):t('Pause','Pausa')
 if(!paused)resume()
}
function resolve(ok,expired=false){
 if(locked||paused)return
 if(limit&&performance.now()>=deadline){expired=true;ok=false}
 locked=true;clearInterval(interval)
 const w=round[index],points=ok?Math.max(1,(w.points||1)-extra):0
 score+=points;teams[index%2]+=points;historyRows.push({w,ok})
 if(g===6||g===0)bank=bank.filter(x=>x!==(g===6?w.a:w.a.slice(0,2).toUpperCase()))
 if(g===7){
 remaining=deadline-performance.now()
 if(expired)return finish()
 return next()
 }
 for(const id of ['choices','entry','actions'])$(id).hidden=true
 document.querySelector('.pause').hidden=true
 $('feedback').classList.toggle('correct',ok)
 $('feedback').innerHTML='<h2>'+(expired?t('Time is up','Tiempo agotado'):ok?(spanishEdition?'¡Muy bien! +':'✓ +')+points:t('Answer','Respuesta'))+' · '+w.a+'</h2>'+button(t('Continue','Continuar'),'next()','go')
 $('feedback').lastChild.focus()
}
function finish(){
 const total=round.reduce((s,w)=>s+(w.points||1),0)
 shell('<section class="box"><h2>'+games[g][1+l]+' · '+(g===1?'A '+teams[0]+' — B '+teams[1]:score+' / '+total)+'</h2><ol>'+historyRows.map(({w,ok})=>'<li>'+(ok?'✓ ':'✗ ')+w.q+' — <b>'+w.a+'</b></li>').join('')+'</ol><div class="actions">'+button(t('Play again','Otra partida'),'start()','go')+button(t('Settings','Configuración'),'setup(g)')+'</div></section>')
}
function worksheet(){
 const rows=build(),heading='<h1>'+games[g][1+l]+' · A'+(level+1)+'</h1>'
 letters=new Set
 const questions=rows.map((w,i)=>{
 let prompt=g===9?w.hints.join(' · '):w.q
 if(g===1)prompt=(i%2?'B':'A')+' · '+prompt
 if(g===8)prompt=w.points+' pt · '+prompt
 if(mask(w))prompt+=' · '+mask(w).toUpperCase()
 if(w.opts)prompt+='<br>'+w.opts.join(' / ')
 return '<li>'+prompt+(w.opts?'':'<span class="blank"></span>')+'</li>'
 }).join('')
 $('paper').innerHTML='<article>'+heading+t('Name','Nombre')+': ________________________<p>'+games[g][3+l]+'</p><b>'+bank.join(' · ')+'</b><ol>'+questions+'</ol></article><article>'+heading+'<h2>'+t('Answer key','Solucionario')+'</h2><ol>'+rows.map(w=>'<li>'+w.a+'</li>').join('')+'</ol></article>'
 window.print()
}
menu()
