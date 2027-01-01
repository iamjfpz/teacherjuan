'use strict';
const $=id=>document.getElementById(id);
const codes=['es','en','fr','pt'];
const names=['Don Alonso','Cheeky Monkey','Gaston','Luzia'];
const positions=['0% 100%','100% 0%','50% 100%','100% 100%'];
const flags=[
'<rect width="60" height="36" fill="#b21927"/><rect y="9" width="60" height="18" fill="#ffca39"/><path d="M15 15H23V21Q19 27 15 21Z" fill="#b32b28" stroke="#fff1ba"/><path d="M15 14L14 11L17 12L19 10L21 12L24 11L23 14Z" fill="#a96b21"/>',
'<rect width="60" height="36" fill="#16386e"/><path d="M0 0L60 36M0 36L60 0" stroke="white" stroke-width="8"/><path d="M0 0L60 36M0 36L60 0" stroke="#bd2035" stroke-width="3"/><path d="M0 18H60M30 0V36" stroke="white" stroke-width="12"/><path d="M0 18H60M30 0V36" stroke="#bd2035" stroke-width="7"/>',
'<rect width="60" height="36" fill="white"/><path fill="#123774" d="M0 0h20v36H0z"/><path fill="#ed3744" d="M40 0h20v36H40z"/>',
'<rect width="60" height="36" fill="#ec2028"/><rect width="24" height="36" fill="#006437"/><g stroke="gold" fill="none" stroke-width="1.5"><circle cx="24" cy="18" r="9"/><ellipse cx="24" cy="18" rx="9" ry="3"/><path d="M16 13L32 23M24 9V27"/></g><path fill="white" stroke="#b10b21" stroke-width="2" d="M19 13h10v6q-5 9-10 0z"/><path stroke="#124483" stroke-width="2" d="M24 15v6M21 18h6"/>'
];
const copy=[
 ['Bienvenidos a','Aprende idiomas a cualquier edad con recursos interactivos, lecturas y fichas descargables, organizados por niveles y con el MCER como referencia.','¿Nos tomamos un té mientras aprendemos?','¡Vamos a aprender español!','Empezar','Anterior','Siguiente','Atrás','Inicio','En construcción'],
 ['Welcome to','Learn languages at any age with interactive activities, stories and downloadable worksheets, organised by level with the CEFR as a guide.','Shall we have a cup of tea while we learn?','Let’s learn English!','Start','Previous','Next','Back','Home','Under construction'],
 ['Bienvenue chez','À tout âge, apprenez les langues avec des activités interactives, des lectures et des fiches à télécharger, classées par niveau en prenant le CECRL comme référence.','On prend un thé en apprenant ?','Apprenons le français !','Commencer','Précédent','Suivant','Retour','Accueil','En construction'],
 ['Boas-vindas a','Aprende línguas em qualquer idade com atividades interativas, leituras e fichas para descarregar, organizadas por níveis com o QECR como referência.','Tomamos um chá enquanto aprendemos?','Vamos aprender português!','Começar','Anterior','Seguinte','Voltar','Início','Em construção']
];
const labels=[
 ['','Libros de lectura','Manuales','Fichas para peques','La ruleta de los verbos','Juegos','Prueba de nivel','Otros recursos','','Audios y vídeos','Actividades de verano'],
 ['MDLV School','Reading','Coursebooks','Early years worksheets','The Verb Wheel','Games','Test your level','Other resources','','Audio & video','Summer activities'],
 ['','Lectures','Manuels','Fiches pour les petits','La roue des verbes','Jeux','Test de niveau','Autres ressources','','Audios et vidéos','Activités d’été'],
 ['','Leituras','Manuais','Fichas para os mais pequenos','A roleta dos verbos','Jogos','Teste de nível','Outros recursos','','Áudio e vídeo','Atividades de verão']
];
const cambridge='https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/';
const years=Array.from({length:6},(_,i)=>i+1);
const ages=[3,4,5];
const targets=[
 ['', 'spanish/reading/','spanish/','','games/gira-y-conjuga.html','spanish/games/','spanish/level-test/','','',''],
 ['school','english/reading/','courses','early','games/spin-and-speak.html','english/games/','tests','resources','','','summer'],
 {4:'french/'},{4:'portuguese/'}
];
const pages={
 story:[[8,'Watch in English','https://www.youtube.com/watch?v=VzPDCUiP7T8'],[8,'Watch in Spanish','https://www.youtube.com/watch?v=ZiN2ID_BIMU']],
 beda:[
  [6,'Preparar examenes YLE',cambridge],
  [6,'Starters',cambridge+'starters/'],
  [6,'Movers',cambridge+'movers/'],
  [6,'Flyers',cambridge+'flyers/'],
  [6,'Modelos de examen',cambridge+'flyers/preparation/#exam-essentials'],
  [6,'Información para candidatos y padres','https://www.cambridgeenglish.org/Images/153312-yle-information-for-candidates.pdf'],
 ],
 school:[[3,'Early Years','nursery'],[2,'Primary School','primary'],[6,'BEDA','beda'],[0,'Families'],[10,'Events & Projects','events'],[7,'School Resources','resources'],[8,'Cheeky’s Journey Home','story']],
 events:[[10,'Summer activities','summer']],
 primary:years.map(n=>[2,'Year '+n,'english/year-'+n+'/']),
 nursery:ages.map(n=>[3,'Age '+n,'english/age-'+n+'/']),
 summer:ages.map(n=>[10,'My Summer Adventures · Age '+n,'english/age-'+n+'/summer/']),
 courses:[[0,'All school years','english/']],
 early:[[3,'Vocabulary · Age 4','english/age-4/vocabulary/'],[3,'Vocabulary · Age 5','english/age-5/vocabulary/'],[2,'Early years review','english/infant-review/'],[0,'All school years','english/']],
 tests:[[6,'English level test','english/level-test/'],[2,'Cambridge English · Young Learners',cambridge]],
 resources:[[7,'Kids Can · Vocabulary','vocabulary'],[2,'Kids Can · Grammar','grammar'],[3,'Early years worksheets','early'],[10,'Summer activities','summer']],
 ...Object.fromEntries(['grammar','vocabulary'].map(subject=>[subject,years.map(n=>[7,'Year '+n+' · PDF ↓','english/kids-can/kids-can-'+n+'-'+subject+'.pdf'])]))
};
let i=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function showGuest(){
 const c=copy[i];
 document.documentElement.lang=i===3?'pt-PT':codes[i];
 document.body.style.setProperty('--guest',positions[i]);
 document.querySelectorAll('.guest').forEach(el=>el.ariaLabel=names[i]);
 ['hello','intro','tea','invitation','start'].forEach((id,j)=>$(id).textContent=c[j]);
 $('flag').innerHTML='<svg aria-hidden="true" viewBox="0 0 60 36">'+flags[i]+'</svg>';

 $('choose').textContent=['Cambiar idioma','Change language','Changer de langue','Mudar de língua'][i];
 $('switcher').ariaLabel=$('choose').textContent;
 $('prev').ariaLabel=c[5];
 $('next').ariaLabel=c[6];
 $('screen').href='#'+codes[i];
}
function change(step){
 i=(i+step+4)%4;
 history.replaceState(null,'','#welcome/'+codes[i]);
 showGuest();
 if(!reduced.matches)document.querySelector('.cast .guest').animate([{opacity:0,translate:'18% 0'},{opacity:1,translate:'0 0'}],{duration:380});
}
$('prev').onclick=()=>change(-1);
$('next').onclick=()=>change(1);
document.addEventListener('keydown',e=>{
 if(!$('room').hidden && ['ArrowLeft','ArrowRight'].includes(e.key))change(e.key==='ArrowLeft'?-1:1);
});
function drawCard([icon,label,url],path){
 const card=document.createElement(url?'a':'div');
 card.className='card'+(url==='school'?' school':'');
 if(url){
  card.href=Object.hasOwn(pages,url)?'#'+path+'/'+url:url;
  if(url.endsWith('.pdf')&&!url.startsWith('https:'))card.download='';
  if(url.startsWith('https:')){card.target='_blank';card.rel='noopener noreferrer'}
 }
 if(icon===8 && url?.startsWith('https:')){
  const img=new Image();img.src='home/cheeky-toledo.webp';img.alt='';card.append(img);
 }else{
  const art=document.createElement('span');art.className='icon';
  art.style.setProperty('--pos',((icon%4)*100/3)+'% '+(Math.floor(icon/4)*50)+'%');card.append(art);
 }
 card.append(label);
 if(!url){
  const sign=document.createElement('small');sign.innerHTML='<span class="icon"></span>';sign.append(copy[i][9]);card.append(sign);
 }
 $('cards').append(card);
}
function route(){
 const hash=location.hash.slice(1);
 const parts=(hash==='cheeky'?'en/school':hash==='otros-recursos'?'en/resources':hash).split('/');
 const welcome=!codes.includes(parts[0]);
 i=Math.max(0,codes.indexOf(welcome?parts[1]:parts[0]));
 showGuest();
 $('room').hidden=!welcome;
 $('menu').hidden=welcome;
 window.scrollTo(0,0);
 if(welcome)return;
 const root=labels[i].map((s,k)=>[k,s,targets[i][k]]).filter(row=>row[1]);

 let rows=root,title=copy[i][3];
 const path=[codes[i]];
 for(const part of parts.slice(1)){
  const link=rows.find(row=>row[2]===part);
  if(!link||!Object.hasOwn(pages,part))break;
  rows=pages[part];title=link[1];path.push(part);
 }
 $('home').href='#welcome/'+codes[i];$('home').textContent='⌂ '+copy[i][8];
 $('back').href=path.length>1?'#'+path.slice(0,-1).join('/'):$('home').href;
 $('back').textContent='← '+copy[i][7];
 const heading=document.querySelector('h2');
 heading.textContent=title;
 $('cards').replaceChildren();
 rows.forEach(row=>drawCard(row,path.join('/')));
 heading.focus({preventScroll:true});
}
$('screen').onclick=async e=>{
 if(reduced.matches||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 const rect=$('board').getBoundingClientRect();
 const scale=Math.max(innerWidth/rect.width,innerHeight/rect.height);
 $('room').style.transformOrigin=rect.x+rect.width/2+'px '+(rect.y+rect.height/2)+'px';
 document.body.style.overflow='hidden';
 await $('room').animate([{transform:'scale(1)'},{transform:'scale('+scale+')'}],{duration:480,easing:'ease-in'}).finished;
 document.body.style.overflow='';
 location.hash=codes[i];
};
window.addEventListener('hashchange',route);
route();
