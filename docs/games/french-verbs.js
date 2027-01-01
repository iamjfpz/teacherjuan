'use strict';
const french = (()=>{
 const subjects='Je Tu Il Elle On Nous Vous Ils Elles'.split(' ');
 const people=[0,1,2,2,2,3,4,5,5];
 const times=['Présent','Passé composé','Imparfait','Futur simple','Futur proche','Plus-que-parfait','Futur antérieur','Passé simple','Passé antérieur','Présent du conditionnel','Passé du conditionnel','Présent du subjonctif','Passé du subjonctif','Imparfait du subjonctif','Plus-que-parfait du subjonctif'];
 const short=['Présent','Passé composé','Imparfait','Futur simple','Futur proche','Plus-que-parfait','Futur ant.','Passé simple','Passé ant.','Cond. présent','Cond. passé','Subj. présent','Subj. passé','Subj. imparfait','Subj. plus-que-parf.'];
 const verbs=`parler français
chanter une chanson
jouer au tennis
danser à la maison
écouter la radio
regarder un film
dessiner un chat
travailler en classe
marcher dans le parc
aimer la musique
chercher un livre
trouver la clé
visiter le musée
porter un sac
préparer le dîner
habiter à Paris
étudier le français
fermer la porte
laver la voiture
aider un ami
être à la maison
avoir un vélo
aller à l’école
faire du sport
venir en classe
prendre le train
voir la mer
dire bonjour
lire une histoire
écrire une lettre
boire de l’eau
pouvoir venir
vouloir jouer
savoir nager
mettre la table
partir en vacances
sortir du cinéma
dormir à la maison
courir dans le parc
apprendre le français`.split('\n').map(line=>line.split(' '));
 // Present, future stem, past participle, literary past stem and subjunctive.
 const irregular={
 être:['suis es est sommes êtes sont','ser','été','fu','sois sois soit soyons soyez soient'],
 avoir:['ai as a avons avez ont','aur','eu','eu','aie aies ait ayons ayez aient'],
 aller:['vais vas va allons allez vont','ir','allé','alla','aille ailles aille allions alliez aillent'],
 faire:['fais fais fait faisons faites font','fer','fait','fi','fasse fasses fasse fassions fassiez fassent'],
 venir:['viens viens vient venons venez viennent','viendr','venu','vin'],
 prendre:['prends prends prend prenons prenez prennent','prendr','pris','pri'],
 voir:['vois vois voit voyons voyez voient','verr','vu','vi'],
 dire:['dis dis dit disons dites disent','dir','dit','di'],
 lire:['lis lis lit lisons lisez lisent','lir','lu','lu'],
 écrire:['écris écris écrit écrivons écrivez écrivent','écrir','écrit','écrivi'],
 boire:['bois bois boit buvons buvez boivent','boir','bu','bu'],
 pouvoir:['peux peux peut pouvons pouvez peuvent','pourr','pu','pu','puisse puisses puisse puissions puissiez puissent'],
 vouloir:['veux veux veut voulons voulez veulent','voudr','voulu','voulu','veuille veuilles veuille voulions vouliez veuillent'],
 savoir:['sais sais sait savons savez savent','saur','su','su','sache saches sache sachions sachiez sachent'],
 mettre:['mets mets met mettons mettez mettent','mettr','mis','mi'],
 partir:['pars pars part partons partez partent','partir','parti','parti'],
 sortir:['sors sors sort sortons sortez sortent','sortir','sorti','sorti'],
 dormir:['dors dors dort dormons dormez dorment','dormir','dormi','dormi'],
 courir:['cours cours court courons courez courent','courr','couru','couru'],
 apprendre:['apprends apprends apprend apprenons apprenez apprennent','apprendr','appris','appri']
 };
 const compound={1:0,5:2,6:3,8:7,10:9,12:11,14:13};
 function conjugate(v,t,s,feminine=false,polite=false){
  const p=people[s],at=row=>row.split(' ')[p],root=v.slice(0,-2);
  const [present,future=v,part=root+'é',past=root+'a',sub]=irregular[v]||[];
  const nous=present?present.split(' ')[3].slice(0,-3):root;
  const imperfect='ais ais ait ions iez aient';
  if(t in compound){
   const movement=['aller','venir','partir','sortir'].includes(v);
   const agree=movement?(feminine||s===3||s===8?'e':'')+(p>=3&&!polite?'s':''):'';
   return conjugate(movement?'être':'avoir',compound[t],s)+' '+part+agree;
  }
  switch(t){
   case 0:return present?at(present):root+at('e es e ons ez ent');
   case 2:return (v==='être'?'ét':nous)+at(imperfect);
   case 3:return future+at('ai as a ons ez ont');
   case 4:return conjugate('aller',0,s)+' '+v;
   case 9:return future+at(imperfect);
   case 11:return sub?at(sub):(p===3||p===4?nous:present?present.split(' ')[5].slice(0,-3):root)+at('e es e ions iez ent');
   case 7:case 13:{
    const accented=past.replace(/[aiu]/g,(c,i)=>i===past.length-(v==='venir'?2:1)?({a:'â',i:'î',u:'û'})[c]:c);
    if(t===13)return p===2?accented+'t':past+at('sse sses - ssions ssiez ssent');
    if(p===3||p===4)return accented+(p===3?'mes':'tes');
    if(past.endsWith('a'))return past.slice(0,-1)+at('ai as a - - èrent');
    return past+at('s s t - - rent');
   }
  }
 }
 function sentence(s,t,i,word){
  const subj=subjects[s].toLowerCase();
  const clause=(s===0&&/^[aeiouéêèîâôû]/i.test(word)?'j’':subj+' ')+word+' '+verbs[i].slice(1).join(' ');
  const prefix=/^[ieo]/.test(clause)?'qu’':'que ';
  if(t>=11)return (t>=13?'Il fallait ':'Il faut ')+prefix+clause+'.';
  if(t===8)return 'Dès '+prefix+clause+', la cloche sonna.';
  return clause[0].toUpperCase()+clause.slice(1)+'.';
 }
 return {subjects,times,short,verbs,conjugate,sentence};
})();

