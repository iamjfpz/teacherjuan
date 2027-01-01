'use strict';
const es=document.documentElement.lang==='es';
const fr=document.documentElement.lang==='fr';
const pt=document.documentElement.lang==='pt-PT';
const extra=pt?portuguese:fr?french:null;
const tr=(a,b,c,d)=>pt?d:fr?c:es?a:b;
const subjects=extra?extra.subjects:tr('Yo Tú Él Ella Usted Nosotros Nosotras Vosotros Vosotras Ellos Ellas Ustedes','I You He She It We They').split(' ');
const times=extra?extra.times:tr([
 'Presente','Pretérito perfecto simple (indefinido)','Pretérito imperfecto','Futuro simple','Condicional simple',
 'Pretérito perfecto compuesto','Pretérito pluscuamperfecto','Pretérito anterior','Futuro compuesto','Condicional compuesto',
 ...['Presente','Pretérito imperfecto','Pretérito perfecto','Pretérito pluscuamperfecto','Futuro simple','Futuro compuesto'].map(t=>t+' · subj.')
],[
 'Present simple','Present continuous','Past simple','Past continuous','Future simple','Future continuous','Present perfect',
 'Present perfect continuous','Past perfect','Past perfect continuous','Future perfect','Future perfect continuous',
 'Conditional simple','Conditional continuous','Conditional perfect','Conditional perfect continuous','Be going to'
]);
const wheelTimes=extra?extra.short:es?['Presente','Indefinido','Imperfecto','Futuro','Condicional','Perf. compuesto','Pluscuamp.','P. anterior','Futuro comp.','Cond. comp.',
 'Pres. subj.','Imperf. subj.','Perf. subj.','Plusc. subj.','Futuro subj.','Fut. comp. subj.']:times.map(t=>t.replace('Conditional','Cond.').replace('continuous','cont.'));
// Base, third-person singular, gerund, past, participle and sentence ending.
const englishVerbs=`play plays playing played played football
walk walks walking walked walked to school
jump jumps jumping jumped jumped over a log
dance dances dancing danced danced to the music
watch watches watching watched watched a film
listen listens listening listened listened to music
help helps helping helped helped a friend
clean cleans cleaning cleaned cleaned the kitchen
wash washes washing washed washed the dishes
open opens opening opened opened the door
close closes closing closed closed the window
visit visits visiting visited visited the museum
paint paints painting painted painted a picture
cook cooks cooking cooked cooked dinner
work works working worked worked at home
study studies studying studied studied English
talk talks talking talked talked to a friend
look looks looking looked looked at the sky
climb climbs climbing climbed climbed a tree
kick kicks kicking kicked kicked the ball
be is being was been very kind
have has having had had lunch
do does doing did done the homework
go goes going went gone to the park
make makes making made made a cake
eat eats eating ate eaten an apple
drink drinks drinking drank drunk water
run runs running ran run in the park
swim swims swimming swam swum in the pool
read reads reading read read a story
write writes writing wrote written a letter
sing sings singing sang sung a song
ride rides riding rode ridden a bike
take takes taking took taken a photo
give gives giving gave given a present
come comes coming came come home
see sees seeing saw seen a doctor
buy buys buying bought bought a book
draw draws drawing drew drawn a cat
sleep sleeps sleeping slept slept on the sofa`.split('\n').map(line=>line.split(' '));
function englishForm(s,t,i){
 const [base,third,ing,past,part]=englishVerbs[i];
 const singular=s>=2&&s<=4;
 const am=s===0?'am':singular?'is':'are', was=s===0||singular?'was':'were';
 const have=singular?'has ':'have ';
 return [base==='be'?am:singular?third:base,am+' '+ing,base==='be'?was:past,was+' '+ing,
  'will '+base,'will be '+ing,have+part,
  have+'been '+ing,'had '+part,'had been '+ing,'will have '+part,'will have been '+ing,
  'would '+base,'would be '+ing,'would have '+part,'would have been '+ing,am+' going to '+base][t];
}
const spanishVerbs=`hablar inglés
bailar en casa
estudiar francés
cantar en el coro
viajar en tren
comer fruta
beber agua
aprender español
vivir en Madrid
subir las escaleras
recibir un regalo
comprar pan
caminar por el parque
cocinar en casa
mirar el cielo
escuchar música
trabajar en equipo
correr por la playa
dibujar un árbol
visitar el museo
ser amable
estar en casa
ir al colegio
tener tiempo
hacer los deberes
decir la verdad
venir a clase
poder ayudar
querer jugar
poner la mesa
salir al patio
ver una película
dar un paseo
saber la respuesta
leer un cuento
escribir una carta
abrir la puerta
dormir bien
jugar al fútbol
pedir ayuda`.split('\n').map(line=>line.split(' '));
// Present, preterite, present subjunctive, irregular future stem, participle, imperfect.
const overrides={
 ser:['soy eres es somos sois son','fui fuiste fue fuimos fuisteis fueron','sea seas sea seamos seáis sean','','','era eras era éramos erais eran'],
 estar:['estoy estás está estamos estáis están','estuve estuviste estuvo estuvimos estuvisteis estuvieron','esté estés esté estemos estéis estén'],
 ir:['voy vas va vamos vais van','fui fuiste fue fuimos fuisteis fueron','vaya vayas vaya vayamos vayáis vayan','','','iba ibas iba íbamos ibais iban'],
 tener:['tengo tienes tiene tenemos tenéis tienen','tuve tuviste tuvo tuvimos tuvisteis tuvieron','tenga tengas tenga tengamos tengáis tengan','tendr'],
 hacer:['hago haces hace hacemos hacéis hacen','hice hiciste hizo hicimos hicisteis hicieron','haga hagas haga hagamos hagáis hagan','har','hecho'],
 decir:['digo dices dice decimos decís dicen','dije dijiste dijo dijimos dijisteis dijeron','diga digas diga digamos digáis digan','dir','dicho'],
 venir:['vengo vienes viene venimos venís vienen','vine viniste vino vinimos vinisteis vinieron','venga vengas venga vengamos vengáis vengan','vendr'],
 poder:['puedo puedes puede podemos podéis pueden','pude pudiste pudo pudimos pudisteis pudieron','pueda puedas pueda podamos podáis puedan','podr'],
 querer:['quiero quieres quiere queremos queréis quieren','quise quisiste quiso quisimos quisisteis quisieron','quiera quieras quiera queramos queráis quieran','querr'],
 poner:['pongo pones pone ponemos ponéis ponen','puse pusiste puso pusimos pusisteis pusieron','ponga pongas ponga pongamos pongáis pongan','pondr','puesto'],
 salir:['salgo sales sale salimos salís salen','','salga salgas salga salgamos salgáis salgan','saldr'],
 ver:['veo ves ve vemos veis ven','vi viste vio vimos visteis vieron','vea veas vea veamos veáis vean','','visto','veía veías veía veíamos veíais veían'],
 dar:['doy das da damos dais dan','di diste dio dimos disteis dieron','dé des dé demos deis den'],
 saber:['sé sabes sabe sabemos sabéis saben','supe supiste supo supimos supisteis supieron','sepa sepas sepa sepamos sepáis sepan','sabr'],
 leer:['','leí leíste leyó leímos leísteis leyeron','','','leído'],
 escribir:['','','','','escrito'],abrir:['','','','','abierto'],
 dormir:['duermo duermes duerme dormimos dormís duermen','dormí dormiste durmió dormimos dormisteis durmieron','duerma duermas duerma durmamos durmáis duerman'],
 jugar:['juego juegas juega jugamos jugáis juegan','jugué jugaste jugó jugamos jugasteis jugaron','juegue juegues juegue juguemos juguéis jueguen'],
 pedir:['pido pides pide pedimos pedís piden','pedí pediste pidió pedimos pedisteis pidieron','pida pidas pida pidamos pidáis pidan']
};
const haber={
 5:'he has ha hemos habéis han',
 6:'había habías había habíamos habíais habían',
 7:'hube hubiste hubo hubimos hubisteis hubieron',
 8:'habré habrás habrá habremos habréis habrán',
 9:'habría habrías habría habríamos habríais habrían',
 12:'haya hayas haya hayamos hayáis hayan',
 13:'hubiera hubieras hubiera hubiéramos hubierais hubieran',
 15:'hubiere hubieres hubiere hubiéremos hubiereis hubieren'
};
function spanishForm(v,t,p){
 const [pres,preterite,sub,future,part,imp]=overrides[v]||[];
 const stem=v.slice(0,-2),ar=v.endsWith('ar'),at=row=>row.split(' ')[p];
 if(haber[t])return at(haber[t])+' '+(part||stem+(ar?'ado':'ido'));
 switch(t){
 case 0:return pres?at(pres):stem+at(ar?'o as a amos áis an':v.endsWith('er')?'o es e emos éis en':'o es e imos ís en');
 case 1:return preterite?at(preterite):stem+at(ar?'é aste ó amos asteis aron':'í iste ió imos isteis ieron');
 case 2:return imp?at(imp):stem+at(ar?'aba abas aba ábamos abais aban':'ía ías ía íamos íais ían');
 case 3:case 4:return (future||v)+at(t===3?'é ás á emos éis án':'ía ías ía íamos íais ían');
 case 10:return sub?at(sub):stem+at(ar?'e es e emos éis en':'a as a amos áis an');
 case 11:case 14:{
  const root=spanishForm(v,1,5).slice(0,-3);
  return (p===3?root.slice(0,-1)+(root.endsWith('a')?'á':'é'):root)+at(t===14?'re res re remos reis ren':'ra ras ra ramos rais ran');
 }
 }
}
const person=[0,1,2,2,2,3,3,4,4,5,5,5];
const verbs=extra?extra.verbs:es?spanishVerbs:englishVerbs;
const formFor=(s,t,v)=>extra?extra.conjugate(verbs[v][0],t,s):es?spanishForm(verbs[v][0],t,person[s]):englishForm(s,t,v);
function sentence(s,t,v,word){
 if(extra)return extra.sentence(s,t,v,word);
 let tail=verbs[v].slice(es?1:5).join(' ');
 if(es&&v===20&&person[s]>=3)tail+='s';
 const clause=subjects[s].toLowerCase()+' '+word+' '+tail;
 if(es){
  if(t===7)return 'En cuanto '+clause+', sonó el timbre.';
  if(t>=14)return 'Si '+clause+', se avisará al maestro.';
  if(t===11||t===13)return 'Ojalá '+clause+'.';
  if(t===10||t===12)return 'Espero que '+clause+'.';
 }
 return subjects[s]+' '+word+' '+tail+'.';
}
const $=id=>document.getElementById(id);
const audioPlayer=setupSpeech();
function setupSpeech(){
 const synth=window.speechSynthesis;
 const button=$('voice');
 const locale=tr('es-ES','en-GB','fr-FR','pt-PT');
 const key='wheel.voice.'+locale;
 const picker=document.createElement('select');
 const note=document.createElement('div');
 note.setAttribute('role','status');
 picker.ariaLabel=tr('Voz','Voice','Voix','Voz');
 picker.style.cssText='max-width:95%;margin:6px;font-size:16px';
 picker.hidden=true;
 button.after(picker,note);
 const unavailable=tr('No se puede reproducir la frase. Prueba otra voz o navegador.','Cannot play the sentence. Try another voice or browser.','Lecture impossible. Essaie une autre voix ou un autre navigateur.','Não foi possível ler a frase. Experimenta outra voz ou outro navegador.');
 let preference='',voices=[],current=null,text='';
 try{preference=localStorage.getItem(key)||''}catch{}
 const language=v=>v.lang.replaceAll('_','-').toLowerCase();
 function quality(v){
  const native=language(v)===locale.toLowerCase();
  const natural=/natural|neural|premium|enhanced|multilingual|wavenet/i.test(v.name);
  return (native?100:0)+(natural?50:0)+(v.localService?0:15)+(v.default?1:0);
 }
 function refresh(){
  voices=(synth?.getVoices()||[]).filter(v=>language(v).split('-')[0]===locale.slice(0,2))
   .sort((a,b)=>quality(b)-quality(a));
  picker.replaceChildren(...voices.map(v=>new Option(v.name+' · '+v.lang,v.voiceURI)));
  if(voices.some(v=>v.voiceURI===preference))picker.value=preference;
  picker.hidden=button.hidden||!voices.length;
 }
 function stop(){
  current=null;
  synth?.cancel();
  note.textContent='';
 }
 function play(){
  stop();
  refresh();
  if(!synth||!window.SpeechSynthesisUtterance){
   note.textContent=unavailable;
   return;
  }
  const voice=voices[picker.selectedIndex];
  const line=new SpeechSynthesisUtterance(text);
  if(voice)line.voice=voice;
  line.lang=voice?.lang||locale;
  current=line;
  line.onerror=()=>{if(current===line)note.textContent=unavailable};
  line.onend=()=>{if(current===line)current=null};
  synth.speak(line);
 }
 picker.onchange=()=>{
  preference=picker.value;
  try{localStorage.setItem(key,preference)}catch{}
  play();
 };
 button.onclick=play;
 synth?.addEventListener('voiceschanged',refresh);
 refresh();
 return {
  hide(){stop();picker.hidden=button.hidden=true},
  show(sentence){text=sentence;button.hidden=false;refresh()}
 };
}
const names=pt?['Pronome','Tempo e modo','Verbo']:fr?["Pronoms","Temps et modes","Verbes"]:tr(['Pronombre','Tiempo verbal','Verbo'],['Pronoun','Tense','Verb']);
const labels=[subjects,times,verbs.map(row=>row[0])];
const groups=[[[names[0],0,subjects.length]],pt?portuguese.groups:fr?[['Indicatif et futur proche',0,9],['Conditionnel',9,11],['Subjonctif',11,15]]:es?[['Indicativo',0,10],['Subjuntivo',10,16]]:[['Core tenses',0,7],['More perfect forms',7,12],['Conditionals',12,16],['Other future forms',16,17]],
 [[tr('Regulares','Regular',"Réguliers","Regulares"),0,20],[tr('Irregulares','Irregular',"Irréguliers","Irregulares"),20,40]]];
const selected=labels.map((list,i)=>list.map((_,k)=>i===1?(pt?[0,1,2,4,8,10].includes(k):fr?k<5:es?k<6||k>=10&&k<=12:k<7):i!==2||k<4||k>=20&&k<24));
const pools=[[],[],[]],results=[null,null,null],angles=[0,0,0];
let busy=false,done=false,total=0,right=0;
function element(tag,parent,text){
 const node=document.createElement(tag);parent.append(node);
 if(text!==undefined)node.textContent=text;
 return node;
}
function action(parent,text,fn){
 const b=element('button',parent,text);b.type='button';b.onclick=fn;return b;
}
const wheels=names.map((name,i)=>{
 const column=element('article',$('w'));
 const details=element('details',column);
 const summary=element('summary',details);
 element('b',summary,(i+1)+' · '+name);
 const count=element('small',summary);
 const box=element('div',details);box.className='choices';
 const checks=[];
 for(const [title,start,end] of groups[i]){
  const field=element('fieldset',box);
  element('legend',field,title);
  const controls=element('div',field);
  for(const on of [true,false])action(controls,on?tr('Todos','All',"Tous","Todos"):tr('Ninguno','None',"Aucun","Nenhum"),()=>{
   for(let j=start;j<end;j++)checks[j].checked=on;
   update(i);
  });
  const grid=element('div',field);grid.className='grid';
  for(let j=start;j<end;j++){
   const label=element('label',grid);
   const input=element('input',label);checks[j]=input;input.type='checkbox';
   input.checked=selected[i][j];input.onchange=()=>update(i);
   label.append(times===labels[i]?times[j].replace(' · subj.',''):labels[i][j]);
  }
 }
 action(box,tr('Listo','Done',"Valider","Pronto"),()=>details.open=false).className='apply';
 const button=action(column,'',()=>spin([i]));button.className='wheel';
 const canvas=element('canvas',button);canvas.width=canvas.height=1000;
 canvas.setAttribute('aria-hidden','true');
 const value=element('strong',button);
 return {details,checks,button,canvas,count,value};
});
const colors=[['#235749','#337261','#435f38'],['#384e73','#456690','#365b69'],['#884121','#a95633','#804835']];
function draw(i){
 const pool=pools[i],canvas=wheels[i].canvas,c=canvas.getContext('2d');
 canvas.style.transition='none';canvas.style.transform='rotate(0deg)';angles[i]=0;
 c.setTransform(1,0,0,1,500,500);c.clearRect(-500,-500,1000,1000);
 const arc=2*Math.PI/pool.length;
 pool.forEach((id,j)=>{
  c.save();c.rotate(j*arc-Math.PI/2);c.beginPath();c.moveTo(0,0);
  c.arc(0,0,490,-arc/2,arc/2);c.closePath();
  c.fillStyle=colors[i][pool.length%2&&j===pool.length-1?2:j%2];c.fill();
  c.strokeStyle='#ffefc8';c.lineWidth=4;c.stroke();
  const text=i===1?wheelTimes[id]:labels[i][id];
  const lines=i===1?text.replace(' · subj.',' subj.').split(' '):[text];
  const size=i===1?Math.min(50,Math.floor(560/(Math.max(4,pool.length)*lines.length))+10):pool.length>24?34:pool.length>14?44:54;
  c.font='bold '+size+'px Georgia,serif';c.textAlign='right';c.textBaseline='middle';c.fillStyle='#fff9e8';
  lines.forEach((line,k)=>c.fillText(line,459,(k-(lines.length-1)/2)*size,i===1&&pool.length>12?235:pool.length>24?205:310));
  c.restore();
 });
 c.beginPath();c.arc(0,0,80,0,Math.PI*2);c.fillStyle='#f6c463';c.fill();
 c.fillStyle='#49341d';c.font='bold 95px Georgia';c.textAlign='center';c.fillText(i+1,0,31);
}
function update(i){
 const w=wheels[i];
 pools[i]=w.checks.flatMap((b,j)=>b.checked?[j]:[]);
 results[i]=null;done=false;
 w.count.textContent=pools[i].length+' / '+labels[i].length+' · '+tr('Elegir','Choose',"Choisir","Escolher");
 w.value.textContent=pools[i].length?tr('Girar','Spin',"Tourner","Rodar"):tr('Elige opciones','Select options',"Choisir des options","Escolhe opções");
 w.button.setAttribute('aria-label',nameFor(i));
 draw(i);lock();round();
}
function nameFor(i){return names[i]+': '+wheels[i].value.textContent}
function lock(){
 const invalid=pools.some(p=>!p.length);
 $('all').disabled=busy||invalid;
 $('mode').disabled=busy;
 for(const w of wheels){
  w.button.disabled=busy||invalid;
  w.details.inert=busy;
 }
}
function spin(ids){
 if(busy||pools.some(p=>!p.length))return;
 busy=true;done=false;lock();clearTask();
 $('q').textContent=tr('Girando…','Spinning…',"En cours…","A rodar…");
 const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1050;
 for(const i of ids){
  const pool=pools[i],w=wheels[i];
  const j=Math.floor(Math.random()*pool.length);
  results[i]=pool[j];angles[i]=360*(Math.ceil(angles[i]/360)+3)-360*j/pool.length;
  w.canvas.style.transition='transform '+delay+'ms cubic-bezier(.15,.55,.18,1)';
  w.canvas.style.transform='rotate('+angles[i]+'deg)';
  w.value.textContent='…';
 }
 setTimeout(()=>{
  for(const i of ids){
   const w=wheels[i];w.value.textContent=labels[i][results[i]];
   w.button.setAttribute('aria-label',nameFor(i));
  }
  busy=false;lock();round();
 },delay);
}
function clearTask(){
 $('answers').replaceChildren();$('answers').onsubmit=null;$('msg').className='';$('msg').textContent='';audioPlayer.hide();
}
function normalize(text){
 if(extra)return text.normalize().trim().toLowerCase().replace(/’/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');
 return text.normalize().trim().toLowerCase().replace(/[.!?]+$/,'').replace(/’/g,"'").replace(/\s+/g,' ')
 .replace(/'d /,[8,9].includes(results[1])?' had ':' would ').replace(/'ll /,' will ').replace(/'ve /,' have ').replace(/'re /,' are ').replace(/^i'm /,'i am ')
 .replace(/^(he|she|it)'s /,[6,7].includes(results[1])?'$1 has ':'$1 is ');
}
function round(){
 if(busy||done)return;
 clearTask();
 const missing=pools.findIndex(p=>!p.length);
 if(missing!==-1){$('q').textContent=tr('Selecciona al menos una opción en ','Select at least one option in ',"Choisis au moins une option dans ","Escolhe pelo menos uma opção em ")+names[missing]+'.';return}
 if(results.includes(null)){
  $('q').textContent=tr('Falta girar: ','Still to spin: ',"À tourner : ","Falta rodar: ")+names.filter((_,i)=>results[i]===null).join(' · ');
  return;
 }
 const [s,t,v]=results,answer=formFor(s,t,v),model=sentence(s,t,v,answer);
 const mode=$('mode').selectedIndex,form=$('answers');
 $('q').textContent=sentence(s,t,v,'_____');
 function finish(value){
  if(done||busy)return;
  if(value!==null){
   const valid=[answer,model];
   if(es&&[11,13].includes(t)){
    const alt=answer.replace(/ra(mos|s|is|n)?(?= |$)/,'se$1');valid.push(alt,sentence(s,t,v,alt));
   }
   if(pt&&t===1&&s===5&&answer.endsWith('ámos')){
    const alt=answer.replace(/ámos$/,'amos');
    valid.push(alt,sentence(s,t,v,alt));
   }
   if(fr&&[0,5,6].includes(s)){
    for(const female of [false,true])for(const polite of s===6?[true,false]:[false]){
     const alternate=french.conjugate(verbs[v][0],t,s,female,polite);
     valid.push(alternate,sentence(s,t,v,alternate));
    }
   }
   const ok=valid.some(x=>normalize(x)===normalize(value));
   right+=Number(ok);total++;
   $('score').textContent=tr('Aciertos: ','Score: ',"Score : ","Acertos: ")+right+' / '+total;
   if(!ok){
    $('msg').className='retry';
    $('msg').textContent=tr('↻ ¡Inténtalo otra vez!','↻ Try again!',"↻ Essaie encore !","↻ Tenta outra vez!");
    const input=form.querySelector('input');
    if(input){input.focus();input.select()}
    $('msg').scrollIntoView({block:'nearest'});
    return;
   }
  }
  done=true;clearTask();$('q').textContent=model;
  $('msg').className=value===null?'model':'success';
  $('msg').textContent=value===null?tr('Respuesta modelo','Model answer',"Réponse modèle","Resposta modelo"):tr('✓ ¡Muy bien!','✓ Well done!',"✓ Bravo !","✓ Muito bem!");
  $('msg').scrollIntoView({block:'nearest'});
  if(es||extra||verbs[v][0]!=='read'||![2,6,8,10,14].includes(t))audioPlayer.show(model);
 }
 if(mode===2){action(form,tr('Ver respuesta','Show answer',"Voir la réponse","Ver resposta"),()=>finish(null));return}
 if(mode===1){
  const input=element('input',form);input.required=true;input.autocomplete='off';input.spellcheck=false;
  input.placeholder=tr('Verbo o frase completa','Verb or full sentence',"Verbe ou phrase complète","Verbo ou frase completa");input.setAttribute('aria-label',input.placeholder);
  element('button',form,tr('Comprobar','Check',"Vérifier","Verificar")).type='submit';
  form.onsubmit=e=>{e.preventDefault();if(input.value.trim())finish(input.value)};
  return;
 }
 const options=new Set([answer]);
 for(let k=1;k<subjects.length;k++)options.add(formFor((s+k)%subjects.length,t,v));
 for(let k=1;k<times.length;k++)options.add(formFor(s,(t+k)%times.length,v));
 const choices=[...options].slice(0,es||extra?3:4);
 while(choices.length){
  const x=choices.splice(Math.floor(Math.random()*choices.length),1)[0];
  const label=es||extra?x:sentence(s,t,v,x);
  action(form,label,()=>finish(label));
 }
}
$('all').onclick=()=>spin([0,1,2]);
$('mode').onchange=round;
$('reset').onclick=()=>{
 if(busy)return;
 right=total=0;$('score').textContent='';
 wheels.forEach((_,i)=>update(i));
};
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{$('msg').textContent=tr('Pantalla completa no disponible','Full screen unavailable',"Plein écran indisponible","Ecrã inteiro indisponível")}
};
wheels.forEach((_,i)=>update(i));

