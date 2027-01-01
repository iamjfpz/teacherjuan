'use strict';
const portuguese=(()=>{
 const subjects='Eu Tu Ele Ela Você Nós Vós Vocês Eles Elas'.split(' ');
 const people=[0,1,2,2,2,3,4,5,5,5];
 const groups=[['Indicativo',0,8],['Condicional',8,10],['Conjuntivo',10,16]];
 const times=['Presente','Pretérito perfeito simples','Pretérito imperfeito','Pretérito mais-que-perfeito simples','Futuro simples','Pretérito perfeito composto','Pretérito mais-que-perfeito composto','Futuro composto','Condicional simples','Condicional composto','Presente do conjuntivo','Pretérito imperfeito do conjuntivo','Futuro do conjuntivo','Pretérito perfeito do conjuntivo','Pretérito mais-que-perfeito do conjuntivo','Futuro composto do conjuntivo'];
 const short=['Presente','Perf. simples','Imperfeito','Mais-que-perf.','Futuro','Perf. comp.','Mais-que-perf. comp.','Futuro comp.','Condicional','Cond. comp.','Pres. conj.','Imperf. conj.','Fut. conj.','Perf. conj.','Mais-que-perf. conj.','Fut. comp. conj.'];
 const verbs=`falar português
cantar no coro
estudar música
dançar em casa
viajar de comboio
comprar pão
desenhar um barco
escutar a rádio
trabalhar em equipa
visitar o museu
comer fruta
beber água
aprender francês
correr no parque
vender livros
viver em Lisboa
subir as escadas
partir cedo
assistir ao espetáculo
dividir o bolo
ser feliz
estar em casa
ter tempo
ir à escola
fazer o jantar
dizer a verdade
trazer o livro
poder ajudar
querer aprender
saber a resposta
ver o mar
vir à festa
dar um abraço
pôr a mesa
ler um conto
escrever uma carta
abrir a janela
dormir bem
pedir ajuda
ouvir música`.split('\n').map(line=>line.split(' '));
 // Present, preterite, subjunctive stem, participle, future stem, imperfect.
 const irregular={
 ser:['sou és é somos sois são','fui foste foi fomos fostes foram','sej','sido','ser','era eras era éramos éreis eram'],
 estar:['estou estás está estamos estais estão','estive estiveste esteve estivemos estivestes estiveram','estej'],
 ter:['tenho tens tem temos tendes têm','tive tiveste teve tivemos tivestes tiveram','tenh','tido','ter','tinha tinhas tinha tínhamos tínheis tinham'],
 ir:['vou vais vai vamos ides vão','fui foste foi fomos fostes foram','v','ido','ir','ia ias ia íamos íeis iam'],
 fazer:['faço fazes faz fazemos fazeis fazem','fiz fizeste fez fizemos fizestes fizeram','faç','feito','far'],
 dizer:['digo dizes diz dizemos dizeis dizem','disse disseste disse dissemos dissestes disseram','dig','dito','dir'],
 trazer:['trago trazes traz trazemos trazeis trazem','trouxe trouxeste trouxe trouxemos trouxestes trouxeram','trag','trazido','trar'],
 poder:['posso podes pode podemos podeis podem','pude pudeste pôde pudemos pudestes puderam','poss'],
 querer:['quero queres quer queremos quereis querem','quis quiseste quis quisemos quisestes quiseram','queir'],
 saber:['sei sabes sabe sabemos sabeis sabem','soube soubeste soube soubemos soubestes souberam','saib'],
 ver:['vejo vês vê vemos vedes veem','vi viste viu vimos vistes viram','vej','visto'],
 vir:['venho vens vem vimos vindes vêm','vim vieste veio viemos viestes vieram','venh','vindo','vir','vinha vinhas vinha vínhamos vínheis vinham'],
 dar:['dou dás dá damos dais dão','dei deste deu demos destes deram'],
 pôr:['ponho pões põe pomos pondes põem','pus puseste pôs pusemos pusestes puseram','ponh','posto','por','punha punhas punha púnhamos púnheis punham'],
 ler:['leio lês lê lemos ledes leem','li leste leu lemos lestes leram','lei','lido'],
 escrever:[null,null,null,'escrito'],
 abrir:[null,null,null,'aberto'],
 dormir:['durmo dormes dorme dormimos dormis dormem',null,'durm'],
 pedir:['peço pedes pede pedimos pedis pedem',null,'peç'],
 ouvir:['ouço ouves ouve ouvimos ouvis ouvem',null,'ouç']
 };
 const compound={5:0,6:2,7:4,9:8,13:10,14:11,15:12};
 function conjugate(v,t,s){
  const p=people[s],at=row=>row.split(' ')[p],root=v.slice(0,-2),ar=v.endsWith('ar'),er=v.endsWith('er');
  const [present,past,sub,part,future,imperfect]=irregular[v]||[];
  if(t in compound)return conjugate('ter',compound[t],s)+' '+(part||root+(ar?'ado':'ido'));
  switch(t){
   case 0:return present?at(present):root+at(ar?'o as a amos ais am':'o es e '+(er?'emos eis':'imos is')+' em');
   case 1:return past?at(past):root+at(ar?'ei aste ou ámos astes aram':er?'i este eu emos estes eram':'i iste iu imos istes iram');
   case 2:return imperfect?at(imperfect):root+at(ar?'ava avas ava ávamos áveis avam':'ia ias ia íamos íeis iam');
   case 4:case 8:return (future||v)+at(t===4?'ei ás á emos eis ão':'ia ias ia íamos íeis iam');
   case 10:
    if(v==='dar')return at('dê dês dê demos deis deem');
    if(v==='ir')return at('vá vás vá vamos vades vão');
    if(v==='estar')return at('esteja estejas esteja estejamos estejais estejam');
    return (sub||root)+at(ar?'e es e emos eis em':'a as a amos ais am');
   case 3:case 11:case 12:{
    const stem=conjugate(v,1,7).slice(0,-3);
    if(t===12)return stem+at('r res r rmos rdes rem');
    const vowel={a:'á',i:'í',o:'ô',e:past?'é':'ê'}[stem.slice(-1)];
    return (p===3||p===4?stem.slice(0,-1)+vowel:stem)+at(t===3?'ra ras ra ramos reis ram':'sse sses sse ssemos sseis ssem');
   }
  }
 }
 function sentence(s,t,i,word){
  const tail=i===20&&people[s]>=3?'felizes':verbs[i].slice(1).join(' ');
  const clause=subjects[s].toLowerCase()+' '+word+' '+tail;
  if(t===12||t===15)return 'Quando '+clause+', a Luzia vai cantar.';
  if(t===11||t===14)return 'A Luzia queria que '+clause+'.';
  if(t===10||t===13)return 'A Luzia espera que '+clause+'.';
  return subjects[s]+' '+word+' '+tail+'.';
 }
 return {subjects,groups,times,short,verbs,conjugate,sentence};
})();
