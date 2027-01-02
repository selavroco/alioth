/* Alioth Essay X-Ray: a deterministic, offline checker for IELTS writing by Russian and Uzbek speakers.
   It reports errors it can prove with a rule and the band ceiling that the public descriptors imply.
   It never claims to know a real band. No network, no key. Pure functions: tested in scripts/check-xray.mjs */
(function(global){
"use strict";
var RULES=[];
/* id, category (grammar | words | style | punct), severity 1-3, regex, fix, en, ru, uz, guard(match, before, after, text) */
function R(id,cat,sev,re,fix,en,ru,uz,guard){RULES.push({id:id,cat:cat,sev:sev,re:re,fix:fix,msg:{en:en,ru:ru,uz:uz},guard:guard});}
function lc(s){return String(s).toLowerCase();}
function prevWords(before,n){var m=before.split(/[.!?;:\n]/).pop().match(/[A-Za-z'’]+/g)||[];return m.slice(-n).map(lc);}
function noneOf(list,words){return !words.some(function(w){return list.indexOf(w)>=0;});}
var AUX=["does","did","do","can","could","will","would","shall","should","may","might","must","let","lets","make","makes","made","help","helps","helped","to","not","n't","cannot","can't","doesn't","didn't","won't","having","see","have","has","watch","hear"];
var NEXT="(?=\\s+(?:is|are|was|were|has|have|do|does|can|will|should|in|of|to|that|who|which|and|where|for|when|because)\\b|\\s*[.,;!?]|\\s*$)";

/* ---------- Word order, calques, prepositions ---------- */
R("according-me","words",3,/\baccording to (?:me|my (?:opinion|view|mind))\b/gi,"in my view","“According to” is for other people or sources, never for yourself.","«According to» — только о других людях и источниках, не о себе.","“According to” faqat boshqalar yoki manba haqida ishlatiladi, o‘zingiz haqingizda emas.");
R("prep-opinion","words",3,/\b(?:by|on|to|for|from) my (?:opinion|mind)\b/gi,"in my opinion","The fixed phrase is “in my opinion”.","Устойчивое выражение — «in my opinion».","Turg‘un ibora: “in my opinion”.");
R("opinion-twice","style",1,/\b(?:in my (?:opinion|view)|from my point of view),? i (?:think|believe|consider)(?: that)?\b/gi,"in my opinion","You say your opinion twice. Keep one of them.","Мнение заявлено дважды. Оставьте что-то одно.","Fikr ikki marta aytilgan. Bittasini qoldiring.");
R("discuss-about","words",3,/\b(discuss(?:ed|es|ing)?) about\b/gi,"$1","“Discuss” takes an object with no preposition: discuss the problem.","После discuss нет предлога: discuss the problem.","“Discuss”dan keyin predlog qo‘yilmaydi: discuss the problem.");
R("explain-me","words",3,/\b(explain(?:ed|s)?) (me|us|them|him|her)\b/gi,"$1 to $2","Explain something to someone: “explained to me”.","Explain требует to: «explained to me».","“Explain” bilan “to” kerak: “explained to me”.");
R("depend-from","words",3,/\b(depend(?:s|ed|ing)?) (?:from|of)\b/gi,"$1 on","It is “depend on”.","Правильно — «depend on» (не «зависеть от»).","To‘g‘risi: “depend on”.");
R("consist-from","words",3,/\b(consist(?:s|ed)?) from\b/gi,"$1 of","It is “consist of”.","Правильно — «consist of».","To‘g‘risi: “consist of”.");
R("participate-at","words",2,/\b(participat(?:e|es|ed|ing)|take part|takes part|took part) (?:at|on|to)\b/gi,"$1 in","Use “in”: participate in, take part in.","Нужен предлог in: participate in, take part in.","“In” predlogi kerak: participate in, take part in.");
R("married-with","words",2,/\bmarried with\b/gi,"married to","It is “married to”.","Правильно — «married to».","To‘g‘risi: “married to”.");
R("listen-object","words",3,/\b(listen(?:s|ed|ing)?) (music|songs|podcasts|lectures|news|radio|teachers?|parents|them|him|her|people)\b/gi,"$1 to $2","You listen to something.","Listen всегда с to: listen to music.","“Listen” doim “to” bilan: listen to music.");
R("return-back","style",1,/\b(return(?:s|ed|ing)?) back\b/gi,"$1","“Return” already means “go back”.","Return уже значит «вернуться назад».","“Return”ning o‘zi “qaytmoq” degani.");
R("enter-to","words",2,/\b(enter(?:s|ed|ing)?) (?:to|into|in) (a |the )?(university|universities|college|school|institute)\b/gi,"$1 $2$3","You enter a university, with no preposition.","Enter без предлога: enter university.","“Enter” predlogsiz: enter university.");
R("attend-to","words",2,/\b(attend(?:s|ed|ing)?) (?:to|at) (school|university|college|classes|lectures|courses|lessons|meetings)\b/gi,"$1 $2","You attend school, with no preposition.","Attend без предлога: attend school.","“Attend” predlogsiz: attend school.");
R("affect-on","words",3,/\b(affect(?:s|ed|ing)?) (?:on|to|in)\b/gi,"$1","“Affect” takes a direct object: affect children. The noun is “effect on”.","Affect без предлога: affect children. Предлог нужен существительному: effect on.","“Affect” predlogsiz: affect children. Ot bo‘lsa: effect on.");
R("influence-verb","words",2,/\b(can|may|will|could|might|to|not|also|directly|strongly|negatively|positively) influence (?:on|to)\b/gi,"$1 influence","The verb “influence” has no preposition.","Глагол influence — без предлога.","“Influence” fe’li predlogsiz keladi.");
R("impact-to","words",2,/\b(impacts?|effects?) to\b/gi,"$1 on","An impact or effect is “on” something.","Правильно: impact / effect on.","To‘g‘risi: impact / effect on.");
R("similar-with","words",2,/\bsimilar with\b/gi,"similar to","It is “similar to”.","Правильно — «similar to».","To‘g‘risi: “similar to”.");
R("interested-prep","words",2,/\binterested (?:on|about|with|by|at)\b/gi,"interested in","It is “interested in”.","Правильно — «interested in».","To‘g‘risi: “interested in”.");
R("responsible-of","words",2,/\bresponsible (?:of|about)\b/gi,"responsible for","It is “responsible for”.","Правильно — «responsible for».","To‘g‘risi: “responsible for”.");
R("solution-of","words",1,/\bsolutions? of (the|this|these|such) problems?\b/gi,function(m){return m[0].replace(/ of /i," to ");},"A solution is “to” a problem.","Правильно: solution to the problem.","To‘g‘risi: solution to the problem.");
R("change-on","words",2,/\b(increased|decreased|rose|fell|grew|declined|dropped) on (?=\d)/gi,"$1 by ","Use “by” for the size of a change: rose by 10%.","Размер изменения — с by: rose by 10%.","O‘zgarish miqdori “by” bilan: rose by 10%.");
R("nowadays-in","words",2,/\b(?:in|at) (?:the )?nowadays\b/gi,"nowadays","“Nowadays” needs no preposition.","Nowadays употребляется без предлога.","“Nowadays” predlogsiz ishlatiladi.");
R("in-last-years","words",2,/\bin (?:the )?last years\b/gi,"in recent years","Say “in recent years” or “over the last five years”.","Говорят «in recent years» или «over the last five years».","“In recent years” yoki “over the last five years” deyiladi.");
R("in-internet","words",2,/\bin (?:the )?internet\b/gi,"on the internet","Information is “on the internet”.","Правильно — «on the internet».","To‘g‘risi: “on the internet”.",function(m,b,a){return !/^\s*(age|era|world|industry|business|cafes?)\b/i.test(a);});
R("other-hand","words",3,/\b(?:in|from|by|at) the other hand\b/gi,"on the other hand","The fixed phrase is “on the other hand”.","Устойчивое выражение — «on the other hand».","Turg‘un ibora: “on the other hand”.");
R("one-side","words",2,/\b(?:from|on|in|by) one (?:side|hand)\b/gi,"on the one hand","Say “on the one hand … on the other hand”.","Говорят «on the one hand … on the other hand».","“On the one hand … on the other hand” deyiladi.",function(m,b,a){return !/^\s*of\b/i.test(a);});
R("same-time","words",2,/\bin the same time\b/gi,"at the same time","It is “at the same time”.","Правильно — «at the same time».","To‘g‘risi: “at the same time”.",function(m,b,a){return !/^\s*(period|zone|frame|slot)/i.test(a);});
R("as-conclusion","words",2,/\b(?:as (?:a )?conclusion|to conclusion|for conclusion|to make (?:a )?conclusion)\b/gi,"in conclusion","Open your last paragraph with “In conclusion” or “To conclude”.","Последний абзац начинают с «In conclusion» или «To conclude».","Oxirgi xatboshi “In conclusion” yoki “To conclude” bilan boshlanadi.");
R("do-mistake","words",3,/\b(do|does|did|doing) ((?:a |many |some |the same )?mistakes?)\b/gi,function(m){var k={"do":"make","does":"makes","did":"made","doing":"making"};return k[lc(m[1])]+" "+m[2];},"You make a mistake.","Ошибки «make», а не «do»: make a mistake.","Xato “make” qilinadi: make a mistake.");
R("make-research","words",3,/\b(make|makes|made|making) (?:a |some )?research(?:es)?\b/gi,function(m){var k={"make":"do","makes":"does","made":"did","making":"doing"};return k[lc(m[1])]+" research";},"You do or conduct research, and “research” has no article or plural.","Research «do» или «conduct», без артикля и множественного числа.","Research “do” yoki “conduct” qilinadi, artikl va ko‘plik shaklisiz.");
R("to-abroad","words",3,/\b(?:to|in|at) abroad\b/gi,"abroad","“Abroad” needs no preposition: study abroad, go abroad.","Abroad без предлога: study abroad, go abroad.","“Abroad” predlogsiz: study abroad, go abroad.");
R("say-me","words",3,/\b(said|say|says) (me|us|them|him|her)\b/gi,function(m){var k={"said":"told","say":"tell","says":"tells"};return k[lc(m[1])]+" "+m[2];},"You tell someone, but say something.","Кому-то — tell: told me. Say — что-то.","Kimgadir — “tell”: told me. “Say” — nimanidir.");
R("instead-to","words",2,/\binstead to (\w+)/gi,"instead of …-ing ($1)","Use “instead of” + -ing.","Правильно: instead of + -ing.","To‘g‘risi: instead of + -ing.");
R("despite-of","words",3,/\bdespite of\b/gi,"despite","It is “despite” or “in spite of”, never “despite of”.","Либо despite, либо in spite of.","Yo “despite”, yo “in spite of”.");
R("suggest-to","grammar",2,/\b(suggest|recommend|suggests|recommends|suggested|recommended) to ([a-z]+)\b/gi,"$1 …-ing ($2)","After “suggest” and “recommend” use -ing or “that”: I suggest reducing traffic.","После suggest и recommend — -ing или that: I suggest reducing traffic.","“Suggest” va “recommend”dan keyin -ing yoki that: I suggest reducing traffic.",function(m){return ["me","us","them","him","her","you","the","a","all","people","parents","students","everyone","my","their"].indexOf(lc(m[2]))<0;});
R("avoid-to","grammar",3,/\b(avoid|avoids|enjoy|enjoys|finish|consider|considers) to ([a-z]+)\b/gi,"$1 …-ing ($2)","After avoid, enjoy, finish, consider use -ing.","После avoid, enjoy, finish, consider — глагол с -ing.","Avoid, enjoy, finish, considerdan keyin -ing keladi.");

/* ---------- Verbs ---------- */
R("be-plus-verb","grammar",3,/\b(am|is|are|was|were) (agree|disagree|depend|depends|believe|think|exist|exists|consist|consists|belong|belongs|happen|happens|occur|occurs|appear|appears|seem|seems|help|helps|cause|causes|lead|leads)\b/gi,"$2","Two verbs in a row: remove “be”. I agree, it depends.","Лишний глагол be: I agree, it depends.","Ortiqcha “be” fe’li: I agree, it depends.",function(m,b,a){return !/^(help|cause|lead|think)$/i.test(m[2]);});
R("modal-to","grammar",3,/\b(can|could|should|must|may|might|will|would) to ([a-z]+)\b/gi,"$1 $2","No “to” after a modal verb.","После модального глагола нет to.","Modal fe’ldan keyin “to” qo‘yilmaydi.",function(m,b){return lc(m[1])!=="will"||noneOf(["the","political","a","free","their","own","strong","his","her","no","people's","good"],prevWords(b,1));});
R("modal-s","grammar",3,/\b(can|could|should|must|may|might|will|would) (not )?(helps|makes|leads|causes|becomes|gets|gives|takes|goes|has|brings|affects|improves|reduces|provides|needs|works|lives|learns|knows|solves|creates)\b/gi,function(m){var v=lc(m[3]);v=v==="has"?"have":v==="goes"?"go":v.replace(/s$/,"");return m[1]+" "+(m[2]||"")+v;},"After a modal verb use the base form.","После модального глагола — начальная форма без -s.","Modal fe’ldan keyin fe’lning asosiy shakli keladi.");
R("third-person","grammar",3,/\b(he|she|it) (have|do|go|make|need|want|help|become|cause|lead|affect|depend|bring|give|take|provide|improve|create|mean|seem|show|allow)\b/gi,function(m){var v=lc(m[2]);return m[1]+" "+(v==="have"?"has":v==="do"?"does":v==="go"?"goes":v+"s");},"He / she / it needs -s in the present simple.","С he / she / it в Present Simple нужен -s.","He / she / it bilan Present Simpleda -s kerak.",function(m,b){return noneOf(AUX,prevWords(b,2))&&!/\b(that|if|suggest\w*|recommend\w*)\s*$/i.test(b)&&!/\b(can|does|did|will|would|should|could|may|might)\b[^.!?,]*$/i.test(b.slice(-40));});
R("people-is","grammar",3,/\bpeople (is|was|has|thinks|believes|needs|wants|likes|lives|does|goes|uses|spends|works|says|gets|knows)\b/gi,function(m){var k={is:"are",was:"were",has:"have",does:"do",goes:"go"},v=lc(m[1]);return "people "+(k[v]||v.replace(/s$/,""));},"“People” is plural.","People — множественное число: people are, people think.","“People” — ko‘plik: people are, people think.",function(m,b){return noneOf(["of","for","to","by","with","between","among","in","from","about","on","helping","making","giving","than","as"],prevWords(b,5));});
R("does-verb-s","grammar",3,/\b(does not|did not|do not|doesn['’]t|didn['’]t|don['’]t) (has|goes|makes|helps|needs|wants|went|had|made|was|were|is|are|knows|thinks|gets|got)\b/gi,function(m){var k={has:"have",goes:"go",went:"go",had:"have",made:"make",got:"get",was:"be",were:"be",is:"be",are:"be"},v=lc(m[2]);return m[1]+" "+(k[v]||v.replace(/s$/,""));},"After do / does / did use the base form.","После do / does / did — начальная форма глагола.","Do / does / diddan keyin fe’lning asosiy shakli keladi.");
R("did-past","grammar",3,/\b(did not|didn['’]t) ([a-z]{3,}ed)\b/gi,function(m){return m[1]+" "+m[2].replace(/(?:ied)$/,"y").replace(/ed$/,"");},"“Did” already shows the past: did not improve.","Прошедшее время уже в did: did not improve.","O‘tgan zamon “did”da bor: did not improve.",function(m){return ["need","succeed","exceed","proceed","feed","breed","speed","embed","shed","bleed"].indexOf(lc(m[2]))<0;});
R("want-to-ing","grammar",3,/\b(want|wants|wanted|need|needs|needed|decide|decided|try|tried|able|have|has|had|tend|tends|hope|plan) to (?!(?:bring|sing|ring|swing|spring|string|cling|sting|fling|wing)\b)([a-z]+ing)\b/gi,"$1 to + base form ($2)","After “to” here use the base form: want to study.","Здесь после to — начальная форма: want to study.","Bu yerda “to”dan keyin asosiy shakl: want to study.");
R("make-to","grammar",3,/\b(make|makes|made|making|let|lets) (people|them|us|him|her|me|children|students|you) to ([a-z]+)\b/gi,"$1 $2 $3","No “to” after make / let someone: make people think.","После make / let кого-то — без to: make people think.","Make / letdan keyin “to” yo‘q: make people think.");
R("double-negative","grammar",3,/\b(do not|don['’]t|does not|doesn['’]t|did not|didn['’]t|cannot|can['’]t) ([a-z]+ )?(nothing|nobody|never|nowhere)\b/gi,function(m){var k={nothing:"anything",nobody:"anybody",never:"ever",nowhere:"anywhere"};return m[1]+" "+(m[2]||"")+k[lc(m[3])];},"English uses one negative: cannot do anything.","В английском одно отрицание: cannot do anything.","Ingliz tilida bitta inkor: cannot do anything.");
R("no-any","grammar",3,/\b(there (?:is|are)) no any\b/gi,"$1 no","“No any” is impossible: use “no” or “not any”.","«No any» не бывает: либо no, либо not any.","“No any” bo‘lmaydi: “no” yoki “not any”.");
R("since-years","grammar",2,/\bsince (\d+|two|three|four|five|ten|twenty|many|several|a few) years\b/gi,"for $1 years","“For” + length of time, “since” + starting point.","For — сколько длится, since — с какого момента.","“For” — qancha vaqt, “since” — qachondan beri.",function(m,b,a){return !/^\s*ago/i.test(a);});
R("because-of-clause","grammar",3,/\bbecause of (they|he|she|we|i|it (?:is|has|gives|makes|helps|takes|costs|was|can)|people (?:are|have|can|do|want|wanted|need|think)|there (?:is|are))\b/gi,"because $1","“Because of” + noun. Before a sentence use “because”.","Because of — только с существительным. Перед предложением — because.","“Because of” + ot. Gap oldidan “because” keladi.");
R("although-but","grammar",3,/\b(although|though|even though)\b([^.!?;\n]{5,90}), but\b/gi,"$1$2,","Use “although” or “but”, not both in one sentence.","Либо although, либо but: вместе нельзя.","Yo “although”, yo “but”: birga ishlatilmaydi.");
R("why-thats","grammar",2,/\b(?:so )?that['’]?s why\b/gi,"therefore","“That’s why” is spoken English. In an essay use “therefore” or “this is why”.","«That’s why» — разговорное. В эссе: therefore или this is why.","“That’s why” — og‘zaki uslub. Inshoda: therefore yoki this is why.");

/* ---------- Nouns, articles, agreement ---------- */
var UNC={informations:"information",advices:"advice",knowledges:"knowledge",equipments:"equipment",homeworks:"homework",furnitures:"furniture",evidences:"evidence",softwares:"software",luggages:"luggage",traffics:"traffic",pollutions:"pollution",unemployments:"unemployment",moneys:"money",childrens:"children",childs:"children",mens:"men",womens:"women",feedbacks:"feedback",progresses:"progress"};
R("uncountable","grammar",3,new RegExp("\\b("+Object.keys(UNC).join("|")+")\\b(?!['’])","gi"),function(m){return UNC[lc(m[1])];},"This noun has no plural with -s.","У этого слова нет такой формы множественного числа.","Bu so‘zning bunday ko‘plik shakli yo‘q.",function(m,b){return lc(m[1])!=="progresses"||/\b(the|many|great|some)\s*$/i.test(b);});
R("a-uncountable","grammar",3,/\b(?:an?|many|few|several) (information|advice|knowledge|equipment|homework|furniture|evidence|pollution|unemployment|traffic|money|research|progress)\b/gi,"$1","This noun is uncountable: no “a” and no “many”. Use “some”, “much” or “a piece of”.","Слово неисчисляемое: без a и many. Можно some, much, a piece of.","Bu so‘z sanalmaydi: “a” va “many”siz. Some, much, a piece of mumkin.",function(m,b,a){return !/^\s*(revolution|age|technolog\w*|desk|sources?|systems?|campaigns?|programmes?|programs?|projects?|papers?|cent\w+|institutes?|jams?|lights?|team|rate|problem|levels?|accident|gap|method|base|stor|store|shop|report|box|piece|transfer|facilit\w*|study|group|company|tax|charge|control|benefit\w*|figure\w*|market|industry|economy|worker\w*|polic\w*|signs?)\b/i.test(a);});
R("peoples","grammar",2,/\bpeoples\b(?!['’])/gi,"people","“People” is already plural.","People уже во множественном числе.","“People”ning o‘zi ko‘plik.",function(m,b){return !/\bindigenous\s*$/i.test(b);});
R("many-singular","grammar",3,new RegExp("\\b(many|several|few|various|these|those|different|other) (person|child|country|student|problem|reason|advantage|disadvantage|benefit|way|thing|factor|example|opinion|company|family|city|job|skill|opportunity|change|parent|teacher|government)"+NEXT,"gi"),function(m){var w=lc(m[2]),k={person:"people",child:"children"};return m[1]+" "+(k[w]||(/[^aeiou]y$/.test(w)?w.slice(0,-1)+"ies":w+"s"));},"A plural noun is needed here.","Здесь нужно множественное число.","Bu yerda ko‘plik shakli kerak.",function(m,b){return !/\b(no|some|any|each|every|one|the)\s*$/i.test(b)||!/^other$/i.test(m[1]);});
R("one-of","grammar",3,/\bone of the (most \w+|biggest|largest|greatest|main|major|key|best|worst|commonest|serious) ([a-z]+)(?=\s+(?:is|was|that|which|in|of|for)\b|\s*[.,;])/gi,function(m){var w=m[2];return "one of the "+m[1]+" "+(/[^aeiou]y$/.test(w)?w.slice(0,-1)+"ies":w+"s");},"“One of the …” needs a plural noun: one of the main problems.","После «one of the …» — множественное число: one of the main problems.","“One of the …”dan keyin ko‘plik: one of the main problems.",function(m){return !/(s|people|children|men|women|media|data|criteria|phenomena|in|of|to|for|is|was|that|which|and)$/i.test(m[2]);});
R("every-plural","grammar",3,/\b(every|each) (people|children|students|countries|persons|parents|teachers|governments|families|schools|citizens|years|problems)\b(?!['’])/gi,function(m){var k={people:"person",children:"child",countries:"country",families:"family"},w=lc(m[2]);return m[1]+" "+(k[w]||w.replace(/s$/,""));},"Every and each take a singular noun.","После every и each — единственное число.","Every va eachdan keyin birlik keladi.");
R("another-plural","grammar",3,/\banother (people|countries|students|problems|children|reasons|factors|ways|things|cities|companies)\b/gi,"other $1","“Another” + singular, “other” + plural.","Another — с единственным числом, other — с множественным.","“Another” + birlik, “other” + ko‘plik.");
R("this-plural","grammar",3,/\bthis (people|problems|countries|things|reasons|children|factors|advantages|disadvantages|students|ways|methods|measures|technologies)\b/gi,"these $1","“These” + plural.","С множественным числом — these.","Ko‘plik bilan “these” keladi.");
R("much-countable","grammar",3,/\bmuch (people|problems|countries|students|things|children|cars|jobs|opportunities|tourists|advantages)\b/gi,"many $1","“Many” with things you can count.","С исчисляемыми — many.","Sanaladigan narsalar bilan “many”.",function(m,b){return !/\b(too|so|very|how|as)?\s*not\s*$/i.test(b);});
R("amount-people","words",2,/\bamount of (people|students|cars|children|countries|jobs|tourists|visitors|vehicles|workers|users|passengers|houses)\b/gi,"number of $1","“Number of” with things you can count.","С исчисляемыми — number of.","Sanaladigan narsalar bilan “number of”.");
R("less-countable","words",1,/\bless (people|cars|students|children|jobs|tourists|visitors|vehicles|countries|workers|hours)\b/gi,"fewer $1","“Fewer” with things you can count.","С исчисляемыми — fewer.","Sanaladigan narsalar bilan “fewer”.");
R("number-of-are","grammar",2,/\bthe number of ((?!who\b|that\b|which\b|and\b)[a-z]+(?: (?!who\b|that\b|which\b|and\b)[a-z]+){0,3}) (are|were|have)\b/gi,function(m){var k={are:"is",were:"was",have:"has"};return "the number of "+m[1]+" "+k[lc(m[2])];},"“The number” is singular: the number of cars is growing.","The number — единственное число: the number of cars is growing.","“The number” — birlik: the number of cars is growing.");
R("people-which","grammar",2,/\b(people|person|students|children|those|parents|man|woman|teachers|workers) which\b/gi,"$1 who","Use “who” for people.","О людях — who.","Odamlar haqida “who”.");
R("there-is-many","grammar",3,/\bthere (is|was) (many|several|some people|some problems|a lot of (?:people|problems|reasons|ways|things|countries|cars)|two|three|four|various|different \w+s)\b/gi,function(m){return "there "+(lc(m[1])==="is"?"are":"were")+" "+m[2];},"“There are” before a plural.","Перед множественным числом — there are.","Ko‘plik oldidan “there are”.");
R("most-of-people","grammar",3,/\b(?:the )?(most|some|many) of people\b/gi,"$1 people","“Most people”, or “most of the people who …”.","«Most people» либо «most of the people who …».","“Most people” yoki “most of the people who …”.");
R("others-people","grammar",3,/\bothers (people|countries|students|children|things|problems)\b/gi,"other $1","“Other” never takes -s before a noun.","Перед существительным other без -s.","Otdan oldin “other”ga -s qo‘shilmaydi.");
R("double-comparative","grammar",3,/\bmore (better|worse|easier|cheaper|faster|healthier|happier|bigger|stronger|safer|richer|harder|simpler|quicker)\b/gi,"$1","One comparative is enough: better, not “more better”.","Достаточно одной сравнительной формы: better.","Bitta qiyosiy shakl yetarli: better.",function(m,b){return !/\b(any|no)\s*$/i.test(b);});
R("double-superlative","grammar",3,/\bmost (best|worst|easiest|biggest|cheapest|fastest|strongest|healthiest|largest|greatest)\b/gi,"$1","One superlative is enough: the best.","Достаточно одной превосходной формы: the best.","Bitta orttirma shakl yetarli: the best.");
R("play-role","grammar",2,/\b(play|plays|played|playing) (important|crucial|vital|key|significant|major|big|main|huge|essential) (role|part)\b/gi,function(m){var v=/^[aeiou]/i.test(m[2]);return m[1]+" "+(v?"an":"a")+" "+m[2]+" "+m[3];},"An article is missing: play an important role.","Пропущен артикль: play an important role.","Artikl tushib qolgan: play an important role.");
R("article-an","grammar",2,/\ba ([aeiou][a-z]+)\b/g,"an $1","“An” before a vowel sound.","Перед гласным звуком — an.","Unli tovush oldidan “an”.",function(m,b){return !/^(uni(?!n|m|d)|eu|one\b|once|us(?:e|ab|age|u)|ut(?:il|op)|ubiq|u[krs]\b)/i.test(m[1])&&!/['’]$/.test(b);});
R("article-an2","grammar",2,/\ba (hour|hours|honest|honou?r)\b/g,"an $1","“An”: the h is silent.","An: буква h здесь не читается.","“An”: bu yerda h o‘qilmaydi.");
R("article-a","grammar",2,/\b[Aa]n ((?:[b-dfgj-np-tv-z]|h(?!our|on|eir|erb))[a-z]{2,}|uni(?!n|m|d)[a-z]+|euro[a-z]+|one|use[a-z]*)\b/g,"a $1","“A” before a consonant sound: a university.","Перед согласным звуком — a: a university.","Undosh tovush oldidan “a”: a university.");
R("the-society","grammar",1,/\bin the society\b/gi,"in society","No article when you mean society in general.","Общество вообще — без артикля: in society.","Umuman jamiyat haqida artiklsiz: in society.",function(m,b,a){return !/^\s*(where|in|of|that|we)\b/i.test(a);});
R("year-word","grammar",2,/\b(in|by|from|since) ((?:19|20)\d\d) years?\b/gi,"$1 $2","No “year” after the number: in 1990.","После числа нет year: in 1990.","Raqamdan keyin “year” yozilmaydi: in 1990.");
R("on-year","grammar",2,/\b(?:on|at) ((?:19|20)\d\d)\b(?!\s*%)/gi,"in $1","Years take “in”.","С годами — in.","Yillar bilan “in”.");
R("percents","grammar",2,/\b(\d+(?:\.\d+)?|few|many) (?:percents|per cents)\b/gi,"$1 percent","“Percent” has no -s after a number.","После числа percent без -s.","Raqamdan keyin “percent” -s olmaydi.");

/* ---------- Spelling seen most often ---------- */
var SP={goverment:"government",govermnent:"government",goverments:"governments",enviroment:"environment",enviromental:"environmental",becouse:"because",beacuse:"because",becuase:"because",wich:"which",whitch:"which",recieve:"receive",recieved:"received",definately:"definitely",seperate:"separate",untill:"until",oppinion:"opinion",knowlege:"knowledge",knowledg:"knowledge",tecnology:"technology",technolgy:"technology",diffrent:"different",diferent:"different",adventage:"advantage",adventages:"advantages",disadventages:"disadvantages",succesful:"successful",successfull:"successful",neccessary:"necessary",necesary:"necessary",accomodation:"accommodation",begining:"beginning",beleive:"believe",belive:"believe",buisness:"business",bussiness:"business",comunication:"communication",exemple:"example",foriegn:"foreign",importent:"important",intresting:"interesting",langauge:"language",occured:"occurred",oportunity:"opportunity",opportunites:"opportunities",realy:"really",responsability:"responsibility",theese:"these",tommorow:"tomorrow",writting:"writing",studing:"studying",benifit:"benefit",benifits:"benefits",acheive:"achieve",alot:"a lot",nowdays:"nowadays",infact:"in fact",aswell:"as well",eachother:"each other",firstable:"first of all",childrens:"children",wether:"whether",thier:"their",peple:"people",poeple:"people",probelm:"problem",problemes:"problems",developement:"development",arguement:"argument",proffesional:"professional",profesional:"professional",polution:"pollution",helth:"health",healty:"healthy",usefull:"useful",beatiful:"beautiful",independant:"independent",experiance:"experience",educaton:"education",univercity:"university",collegue:"colleague",contries:"countries",decrese:"decrease",incresed:"increased",persentage:"percentage",aquire:"acquire",greatful:"grateful"};
R("spelling","words",2,new RegExp("\\b("+Object.keys(SP).join("|")+")\\b","gi"),function(m){return SP[lc(m[1])];},"Spelling.","Орфография.","Imlo xatosi.",function(m){return !UNC[lc(m[1])];});

/* ---------- Register and stock phrases ---------- */
R("contraction","style",1,/\b(?:don|doesn|didn|can|won|isn|aren|wasn|weren|shouldn|couldn|wouldn|hasn|haven|hadn)['’]t\b|\b(?:it|that|there|what|he|she)['’]s (?=(?:a|an|the|not|very|also|been|important|necessary|clear|true|because|better|hard|easy|good|bad)\b)|\b(?:i['’]m|i['’]ve|they['’]re|we['’]re|you['’]re|they['’]ve|we['’]ve|i['’]d|i['’]ll|they['’]ll)\b/gi,function(m){var w=lc(m[0]).replace("’","'").trim(),k={"can't":"cannot","won't":"will not","i'm":"I am","i've":"I have","i'd":"I would","i'll":"I will"};return (k[w]||w.replace("n't"," not").replace("'re"," are").replace("'ve"," have").replace("'ll"," will").replace("'s"," is"))+(/\s$/.test(m[0])?" ":"");},"Write the full form in an essay.","В эссе пишите полную форму.","Inshoda to‘liq shaklini yozing.");
R("informal","style",1,/\b(gonna|wanna|gotta|kids|guys|stuff|cool|super|awesome|okay|ok|tons of|lots of)\b/gi,function(m){var k={gonna:"going to",wanna:"want to",gotta:"have to",kids:"children",guys:"people",stuff:"things (name them)",cool:"impressive","super":"extremely",awesome:"excellent",okay:"acceptable",ok:"acceptable","tons of":"a great deal of","lots of":"many / a great deal of"};return k[lc(m[1])];},"Too informal for an essay.","Слишком разговорно для эссе.","Insho uchun juda og‘zaki.");
R("etc","style",1,/(?:,? and so on|\betc\b)\.?/gi,"name one more example","“Etc.” hides your ideas. Give one precise example.","«Etc.» прячет мысль. Дайте один точный пример.","“Etc.” fikrni yashiradi. Bitta aniq misol keltiring.");
R("very-very","style",1,/\bvery very\b/gi,"extremely","Use one stronger word.","Возьмите одно более сильное слово.","Bitta kuchliroq so‘z oling.");
R("cliche","style",2,/\b(?:since the dawn of (?:time|humanity|civili[sz]ation)|in today['’]?s (?:modern |fast-paced )?(?:world|society)|in (?:the |this |our )?modern world|(?:hot|burning|controversial) (?:topic|issue)|double-edged sword|every coin has two sides|two sides of (?:the|a) (?:same )?coin|well-known fact|pros and cons|in a nutshell|last but not least|food for thought|with the development of (?:technology|society|science))\b/gi,"say your own idea directly","A memorised phrase. Examiners are trained to ignore these. Open with the topic itself.","Заученная фраза. Экзаменаторы таких не засчитывают. Начните сразу с темы.","Yodlangan ibora. Imtihonchilar buni hisobga olmaydi. To‘g‘ridan-to‘g‘ri mavzudan boshlang.");

/* ---------- Punctuation and capitals ---------- */
R("lower-i","punct",2,/(^|[\s(“"])i(?=\s|['’](?:m|ve|d|ll)\b)/g,"$1I","“I” is always a capital.","I всегда с заглавной.","“I” doim bosh harf bilan.",function(m,b,a){return !/^\.\s?e/.test(a);});
R("lower-start","punct",2,/([.!?]\s+|\n\s*|^\s*)([a-z])(?=[a-z]*\b)/g,function(m){return m[1]+m[2].toUpperCase();},"Start a sentence with a capital letter.","Предложение начинается с заглавной буквы.","Gap bosh harf bilan boshlanadi.",function(m,b,a){return !/\b(e\.g|i\.e|etc|vs|approx|dr|mr|mrs|no)$/i.test(b)&&!(m[2]==="i"&&/^\b|^\s|^['’]/.test(a)&&!/^[a-z]/.test(a));});
R("space-before","punct",1,/[A-Za-z0-9]+ +[,.;:!?](?=\s|$)/g,function(m){return m[0].replace(/ +([,.;:!?])$/,"$1");},"No space before a punctuation mark.","Перед знаком препинания нет пробела.","Tinish belgisidan oldin bo‘sh joy qo‘yilmaydi.");
R("space-after","punct",1,/[a-z]{2,}[,;!?][A-Za-z]+/g,function(m){return m[0].replace(/([,;!?])/,"$1 ");},"Put a space after a punctuation mark.","После знака препинания нужен пробел.","Tinish belgisidan keyin bo‘sh joy kerak.");
R("linker-comma","punct",1,/(^|[.!?]\s+|\n\s*)(However|Moreover|Furthermore|Nevertheless|In addition|For example|For instance|Firstly|Secondly|Finally|In conclusion|As a result|Consequently|On the other hand|On the one hand)(?= (?!to\b|of\b|,)[a-zA-Z])/g,"$1$2,","Put a comma after an opening linker.","После вводного связующего слова нужна запятая.","Boshlovchi bog‘lovchidan keyin vergul kerak.",function(m,b,a){return !(m[2]==="However"&&/^ (much|many|hard|difficult|good|small|large|long)\b/.test(a));});
R("comma-splice","punct",2,/, (however|therefore|moreover|furthermore|consequently|nevertheless) (?=(?:the|it|they|this|these|i|we|people|there|he|she|some|many)\b)/gi,"; $1, ","Two sentences joined with a comma. Use a full stop or a semicolon.","Два предложения склеены запятой. Нужна точка или точка с запятой.","Ikki gap vergul bilan ulangan. Nuqta yoki nuqtali vergul kerak.");

/* ---------- Synonyms for overused words ---------- */
var SYN={important:["essential","crucial","significant"],people:["individuals","citizens","residents"],good:["beneficial","effective","positive"],bad:["harmful","damaging","negative"],big:["considerable","substantial","major"],problem:["issue","challenge","difficulty"],problems:["issues","challenges","difficulties"],think:["argue","believe","maintain"],help:["assist","support","enable"],make:["create","produce","cause"],get:["obtain","gain","receive"],show:["illustrate","reveal","indicate"],shows:["illustrates","reveals","indicates"],increase:["rise","growth","climb"],increased:["rose","grew","climbed"],decrease:["decline","fall","reduction"],decreased:["fell","declined","dropped"],because:["since","as","due to the fact that"],children:["young people","youngsters","pupils"],government:["the state","authorities","policymakers"],governments:["authorities","states","policymakers"],use:["employ","rely on","apply"],need:["require","call for","must have"],money:["funds","income","resources"],things:["name the things","factors","aspects"],very:["extremely","highly","particularly"],many:["numerous","a large number of","countless"],work:["employment","a career","labour"],students:["learners","undergraduates","pupils"],school:["the classroom","education","secondary education"],technology:["digital tools","devices","innovation"],country:["nation","state","homeland"],countries:["nations","states","economies"],also:["in addition","as well","besides"],life:["daily routine","lifestyle","well-being"],give:["provide","offer","supply"],opinion:["view","position","stance"],advantage:["benefit","strength","merit"],advantages:["benefits","strengths","merits"],disadvantages:["drawbacks","downsides","weaknesses"],cars:["private vehicles","motor traffic","vehicles"],environment:["natural world","ecosystems","surroundings"]};
var STOP={};("the a an of to in and or for with on at by from as is are was were be been being it its this that these those they them their he she his her we our you your i my me not no but so if than then there here which who whom whose what when where how why can could will would should may might must do does did have has had more most some any all each other another one two also such about into over under between through during after before while because however although only even just out up down own same both new much very many").split(" ").forEach(function(w){STOP[w]=1;});
var COMMON={};("the a an of to in and or for with on at by from as is are was were be been it its this that these those they their he she we our you i my not no but so if than there which who what when where how can could will would should may have has had do does more most some any all other one people also such about into over between because however although many much life world work time make good").split(" ").forEach(function(w){COMMON[w]=1;});
var LINKS=["however","moreover","furthermore","therefore","consequently","nevertheless","in addition","on the other hand","on the one hand","for example","for instance","in conclusion","as a result","in contrast","similarly","whereas","although","while","despite","firstly","secondly","finally","meanwhile","by contrast","overall","to conclude"];
var SUB=/\b(because|although|though|while|whereas|which|who|whose|where|when|if|unless|since|so that|even if|that|despite|provided)\b/i;

function tokens(text){return (String(text).match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[]);}
function words(text){return String(text||"").trim()?String(text).trim().split(/\s+/).length:0;}
function applyFix(rule,m){
  if(typeof rule.fix==="function")return rule.fix(m);
  return rule.fix.replace(/\$(\d)/g,function(_,d){return m[Number(d)]||"";});
}
function keepCase(orig,fix){return /^[A-Z]/.test(orig)&&/^[a-z]/.test(fix)?fix.charAt(0).toUpperCase()+fix.slice(1):fix;}

function findErrors(text,opts){
  opts=opts||{};var out=[];
  RULES.forEach(function(rule){
    if(opts.speech&&(rule.cat==="punct"||rule.id==="contraction"||rule.id==="informal"||rule.id==="spelling"))return;
    rule.re.lastIndex=0;var m;
    while((m=rule.re.exec(text))){
      if(m[0]===""){rule.re.lastIndex++;continue;}
      var s=m.index,e=s+m[0].length;
      if(rule.guard&&!rule.guard(m,text.slice(0,s),text.slice(e),text))continue;
      var fix=keepCase(m[0],applyFix(rule,m));
      var lead=(m[0].match(/^[\s.!?(“"]+/)||[""])[0].length,trail=(m[0].match(/\s+$/)||[""])[0].length;
      if(rule.id==="lower-start"||rule.id==="lower-i"||rule.id==="linker-comma"){fix=fix.slice(lead);}
      if(rule.id==="lower-start"){var w=(text.slice(s+lead).match(/^[A-Za-z'’]+/)||[""])[0];e=s+lead+w.length;fix=w.charAt(0).toUpperCase()+w.slice(1);trail=0;}
      var from=(rule.id==="lower-start"||rule.id==="lower-i"||rule.id==="linker-comma")?s+lead:s;
      out.push({s:from,e:e-trail,id:rule.id,cat:rule.cat,sev:rule.sev,bad:text.slice(from,e-trail),fix:fix.replace(/\s+$/,""),msg:rule.msg});
    }
  });
  out.sort(function(a,b){return b.sev-a.sev||(b.e-b.s)-(a.e-a.s)||a.s-b.s;});
  var kept=[];
  out.forEach(function(x){if(!kept.some(function(k){return x.s<k.e&&k.s<x.e;}))kept.push(x);});
  return kept.sort(function(a,b){return a.s-b.s;});
}

function repetition(toks,promptToks){
  var n={},inPrompt={};(promptToks||[]).forEach(function(w){inPrompt[lc(w)]=1;});
  toks.forEach(function(w){w=lc(w);if(w.length>2&&(!STOP[w]||SYN[w]))n[w]=(n[w]||0)+1;});
  var min=Math.max(5,Math.round(toks.length/50));
  return Object.keys(n).filter(function(w){return n[w]>=min+(inPrompt[w]?2:0);}).map(function(w){return {word:w,count:n[w],alt:SYN[w]||[]};}).sort(function(a,b){return b.count-a.count;}).slice(0,5);
}

/* opts: task "task1" | "task2", minimum, prompt, speech */
function analyse(text,opts){
  text=String(text||"").replace(/\r\n?/g,"\n");opts=opts||{};
  var task=opts.task||"task2",minimum=opts.minimum||(task==="task1"?150:250);
  var toks=tokens(text),n=words(text),paras=text.split(/\n\s*\n|\n/).filter(function(p){return p.trim();});
  var sents=text.replace(/\b(e\.g|i\.e|etc|Mr|Mrs|Dr)\./g,"$1").replace(/(\d)\.(\d)/g,"$1,$2").split(/[.!?]+(?=\s|$)/).filter(function(x){return /[A-Za-z]/.test(x);});
  var common=toks.filter(function(w){return COMMON[lc(w)];}).length,uniq={};toks.forEach(function(w){uniq[lc(w)]=1;});
  var uniqN=Object.keys(uniq).length;
  if(toks.length<15||common/toks.length<0.2||(toks.length>60&&uniqN/toks.length<0.2))
    return {ok:false,words:n,errors:[],checks:[],ceiling:null,repeats:[]};
  var errors=findErrors(text,opts),errW=errors.filter(function(e){return e.sev>=2&&e.cat!=="style";}).length;
  var per100=Math.round(errW/Math.max(toks.length,1)*1000)/10;
  var low=lc(text),links=LINKS.filter(function(l){return new RegExp("\\b"+l+"\\b").test(low);});
  var complex=sents.filter(function(s){return SUB.test(s);}).length,longS=sents.filter(function(s){return words(s)>42;}).length;
  var result={ok:true,words:n,minimum:minimum,paragraphs:paras.length,sentences:sents.length,avgSentence:Math.round(toks.length/Math.max(1,sents.length)),complexShare:Math.round(complex/Math.max(1,sents.length)*100),errors:errors,per100:per100,links:links,repeats:repetition(toks,tokens(opts.prompt||"")),checks:[],ceiling:null};
  if(opts.speech)return result;

  var checks=result.checks;
  /* cap = the highest band the public descriptors allow while this problem stays */
  function C(id,crit,ok,cap,en,ru,uz){checks.push({id:id,crit:crit,ok:!!ok,cap:ok?9:cap,msg:{en:en,ru:ru,uz:uz}});}
  C("length","TR",n>=minimum,n<minimum*0.6?4:n<minimum*0.85?5:6,
    n+" of "+minimum+" words",n+" из "+minimum+" слов",minimum+" so‘zdan "+n+" ta");
  if(task==="task1"){
    C("overview","TR",/\b(overall|in general|in summary|it is (?:clear|evident|noticeable|apparent)|generally speaking)\b/i.test(text),5,
      "Overview of the main trends. Without it Task Achievement stops at 5.","Общий вывод (overview). Без него Task Achievement не выше 5.","Umumiy xulosa (overview). Usiz Task Achievement 5 dan oshmaydi.");
    C("data","TR",opts.noData||(text.match(/\d/g)||[]).length>=3,5,
      "Figures from the chart support the text","Цифры из графика подтверждают текст","Grafikdagi raqamlar matnni tasdiqlaydi");
    C("compare","TR",/\b(compar\w*|whereas|while|than|higher|lower|more|less|fewer|similar|both|contrast|respectively|before|after)\b/i.test(text),6,
      "Comparisons between the items","Есть сравнения между показателями","Ko‘rsatkichlar taqqoslangan");
    C("no-opinion","TR",!/\b(i think|i believe|in my (?:opinion|view))\b/i.test(text),6,
      "No personal opinion in Task 1","В Task 1 нет личного мнения","Task 1 da shaxsiy fikr yo‘q");
    C("paragraphs","CC",paras.length>=3,5,"At least 3 paragraphs (you have "+paras.length+")","Минимум 3 абзаца (у вас "+paras.length+")","Kamida 3 xatboshi (sizda "+paras.length+")");
  }else{
    var OP=/\b(i (?:\w+ )?(?:agree|disagree|believe|think|argue|maintain|support|feel)|in my (?:opinion|view)|from my perspective|my (?:own )?(?:view|position|opinion)|this essay (?:will )?(?:argue|agree|disagree|discuss|examine|explain|outline|suggest)\w*|i would argue|i am convinced|outweigh)\b/i;
    C("position","TR",OP.test(paras[0]||"")||(paras.length<3&&OP.test(text)),paras.length&&OP.test(text)?6:5,
      "Your position is clear in the first paragraph","Позиция ясна уже в первом абзаце","Pozitsiyangiz birinchi xatboshidayoq aniq");
    C("example","TR",/\b(for example|for instance|such as|to illustrate|a (?:good|clear|recent) example|e\.g)\b/i.test(text),6,
      "Ideas are supported with an example","Идеи подкреплены примером","Fikrlar misol bilan asoslangan");
    C("conclusion","TR",/\b(in conclusion|to conclude|to sum up|in summary|overall)\b/i.test(paras[paras.length-1]||""),6,
      "A conclusion that answers the question","Есть вывод, который отвечает на вопрос","Savolga javob beradigan xulosa bor");
    C("paragraphs","CC",paras.length>=4,paras.length<2?4:paras.length<3?5:6,
      "4 or more paragraphs (you have "+paras.length+")","4 абзаца или больше (у вас "+paras.length+")","4 yoki ko‘proq xatboshi (sizda "+paras.length+")");
  }
  var key=[];tokens(opts.prompt||"").forEach(function(w){w=lc(w);if(w.length>4&&!STOP[w]&&key.indexOf(w)<0&&!/^(people|think|others?|believe|should|extent|agree|disagree|discuss|views?|opinion|reasons?|examples?|relevant|knowledge|experience|include|summari[sz]e|information|selecting|reporting|features|comparisons|chart|graph|table|below|shows?|write|least|words|between|advantages|disadvantages|outweigh)$/.test(w))key.push(w);});
  if(key.length>=4){
    var hit=key.filter(function(w){return low.indexOf(w.slice(0,Math.max(4,w.length-3)))>=0;}).length;
    C("topic","TR",hit>=Math.min(3,Math.ceil(key.length/4)),5,"The text answers this prompt","Текст отвечает на это задание","Matn shu topshiriqqa javob beradi");
  }
  C("links","CC",links.length>=(task==="task1"?2:4),6,"Different linking phrases: "+links.length,"Разных связок: "+links.length,links.length+" xil bog‘lovchi");
  C("repeat","LR",result.repeats.filter(function(r){return r.count>=Math.max(6,Math.round(toks.length/35));}).length<2,6,
    "No word is repeated too often","Нет слов, которые повторяются слишком часто","Haddan ortiq takrorlangan so‘z yo‘q");
  C("accuracy","GRA",per100<1.5,per100>=8?4:per100>=5?5:6,
    "Few proven errors ("+per100+" per 100 words)","Мало явных ошибок ("+per100+" на 100 слов)","Aniq xatolar kam (100 so‘zga "+per100+")");
  C("complex","GRA",result.complexShare>=(task==="task1"?22:35),5.5,result.complexShare+"% of sentences are complex",result.complexShare+"% предложений сложные",result.complexShare+"% gaplar murakkab");
  C("run-on","GRA",longS===0,6,"No overlong sentences (over 42 words)","Нет слишком длинных предложений (больше 42 слов)","Juda uzun gaplar yo‘q (42 so‘zdan ortiq)");
  var caps={TR:9,CC:9,LR:9,GRA:9};
  checks.forEach(function(c){caps[c.crit]=Math.min(caps[c.crit],c.cap);});
  /* Rules cannot prove a band above 7, so a clean text is reported as 7+ and never higher. */
  var mean=(Math.min(7,caps.TR)+Math.min(7,caps.CC)+Math.min(7,caps.LR)+Math.min(7,caps.GRA))/4;
  result.caps=caps;result.ceiling=Math.floor(mean*2)/2;result.open=mean>=7;
  result.blockers=checks.filter(function(c){return !c.ok;}).sort(function(a,b){return a.cap-b.cap;});
  return result;
}

/* Short drills: [wrong, right, second wrong]. Keyed by rule so a learner gets the ones they actually break. */
var DRILLS={
 "according-me":["According to me, cities need more parks.","In my view, cities need more parks.","By my opinion, cities need more parks."],
 "discuss-about":["This essay will discuss about both views.","This essay will discuss both views.","This essay will discuss on both views."],
 "depend-from":["Success depends from effort.","Success depends on effort.","Success is depend on effort."],
 "be-plus-verb":["I am agree with this statement.","I agree with this statement.","I agreeing with this statement."],
 "uncountable":["The internet gives us many informations.","The internet gives us a lot of information.","The internet gives us an information."],
 "people-is":["Most people thinks that exercise is useful.","Most people think that exercise is useful.","Most people is thinking that exercise is useful."],
 "third-person":["It have a positive effect on health.","It has a positive effect on health.","It having a positive effect on health."],
 "modal-to":["Governments should to invest in schools.","Governments should invest in schools.","Governments should investing in schools."],
 "modal-s":["Sport can helps children relax.","Sport can help children relax.","Sport can to help children relax."],
 "double-comparative":["Online courses are more cheaper.","Online courses are cheaper.","Online courses are most cheaper."],
 "affect-on":["Pollution affects on our health.","Pollution affects our health.","Pollution effects on our health."],
 "many-singular":["There are many reason for this trend.","There are many reasons for this trend.","There is many reasons for this trend."],
 "one-of":["Traffic is one of the biggest problem in cities.","Traffic is one of the biggest problems in cities.","Traffic is one of the biggest problem of cities."],
 "although-but":["Although cars are convenient, but they pollute the air.","Although cars are convenient, they pollute the air.","Although cars are convenient but they pollute the air."],
 "despite-of":["Despite of the rain, the match continued.","Despite the rain, the match continued.","In spite the rain, the match continued."],
 "play-role":["Parents play important role in education.","Parents play an important role in education.","Parents play the important role at education."],
 "other-hand":["From the other hand, tourism creates jobs.","On the other hand, tourism creates jobs.","In the other hand, tourism creates jobs."],
 "do-mistake":["Everyone does mistakes when learning.","Everyone makes mistakes when learning.","Everyone is doing mistakes when learning."],
 "to-abroad":["Many students go to abroad.","Many students go abroad.","Many students go in abroad."],
 "number-of-are":["The number of cars are growing.","The number of cars is growing.","The number of cars were growing now."],
 "article-a":["She studies at an university in Tashkent.","She studies at a university in Tashkent.","She studies at university of Tashkent the."],
 "make-to":["Good teachers make students to think.","Good teachers make students think.","Good teachers make students thinking."],
 "because-of-clause":["Prices rose because of people wanted more goods.","Prices rose because people wanted more goods.","Prices rose because of people want more goods."],
 "suggest-to":["I suggest to build more cycle lanes.","I suggest building more cycle lanes.","I suggest build more cycle lanes."],
 "change-on":["Sales increased on 20 percent.","Sales increased by 20 percent.","Sales increased with 20 percent."],
 "every-plural":["Every countries has its own traditions.","Every country has its own traditions.","Every country have its own traditions."],
 "since-years":["She has lived here since ten years.","She has lived here for ten years.","She lives here since ten years."],
 "amount-people":["The amount of tourists rose in 2020.","The number of tourists rose in 2020.","The amount of tourists raised in 2020."],
 "people-which":["People which live in cities walk more.","People who live in cities walk more.","People what live in cities walk more."],
 "double-negative":["Poor families cannot do nothing about it.","Poor families cannot do anything about it.","Poor families can do not nothing about it."],
 "comma-splice":["Fees are high, however many students still apply.","Fees are high; however, many students still apply.","Fees are high however, many students still apply."],
 "explain-me":["The teacher explained me the rule.","The teacher explained the rule to me.","The teacher explained for me the rule."],
 "most-of-people":["Most of people own a phone.","Most people own a phone.","The most people own a phone."],
 "there-is-many":["There is many ways to save energy.","There are many ways to save energy.","There are many way to save energy."],
 "want-to-ing":["Young people want to studying online.","Young people want to study online.","Young people want studying online."]
};
function ruleById(id){for(var i=0;i<RULES.length;i++)if(RULES[i].id===id)return RULES[i];return null;}

var DEMO="Nowadays many people thinks that children should to learn coding at school. According to me, it is good idea because of it gives more better job opportunities. Although some parents say it is too early, but technology play important role in our life. I am agree that schools can helps students to get this knowledges.";
global.AliothXray={analyse:analyse,findErrors:findErrors,rules:RULES,ruleById:ruleById,drills:DRILLS,demo:DEMO,words:words};
})(typeof window!=="undefined"?window:globalThis);
