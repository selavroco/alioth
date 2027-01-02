// Essay X-Ray checks. Run: node scripts/check-xray.mjs
import '../xray.js';
const X = globalThis.AliothXray;
let failed = false;
function check(cond, label, detail) { if (!cond) failed = true; console.log(cond ? 'PASS' : 'FAIL', label, cond ? '' : detail || ''); }

/* Clean texts must stay clean: a false alarm teaches a wrong rule. */
const GOOD2 = `It is often argued that universities should give priority to scientific subjects because they contribute directly to economic growth. While I accept that science deserves generous funding, I believe that the arts and humanities are equally valuable and should not be neglected.

There are good reasons why governments favour science. Medical research, for example, has extended life expectancy in almost every country, and engineering has transformed the way people travel and communicate. Graduates in these fields also tend to find work quickly, which reassures taxpayers that their money is being used well. Moreover, problems such as climate change cannot be solved without a steady supply of trained researchers.

Nevertheless, a society that invests only in laboratories would soon be impoverished in other ways. Students of history learn to weigh evidence and to question official accounts, skills that are essential in a democracy. Literature and music help us to understand the lives of others, and the creative industries employ hundreds of thousands of people. In the United Kingdom, for instance, they generate more revenue than car manufacturing. Any policy that treats these subjects as a luxury is therefore short-sighted. What is needed is a balance, and it is the will to fund both that is often missing.

In conclusion, although scientific research brings clear practical benefits, I do not think that it should be supported at the expense of the arts. Universities serve the public best when they offer a broad range of courses and allow each student to choose.`;
const GOOD1 = `The line graph compares how much time three age groups spent looking at screens each day between 2000 and 2020.

Overall, screen time rose in all three groups, and the increase was sharpest among teenagers. The gap between the youngest and the oldest users widened considerably over the period.

In 2000, teenagers spent about 2 hours a day in front of a screen, which was similar to the figure for adults. By 2010 this had doubled to 4 hours, whereas adults had reached only 3.1 hours. The number of hours continued to climb, and teenagers finished the period at just over 7 hours, more than any other group.

People over 60 started at 1.5 hours. Their figure grew slowly for the first decade before it accelerated after 2012, and it stood at 3.4 hours in 2020. At that point it was still lower than the level that teenagers had already passed ten years earlier.`;
const TRICKY = `Let it go. It can help them become better. The percentage of people is small. The number of people who are old is rising. Does it make sense? This helps it grow. He said that the university is a useful place for a European. The more people think, the better. All he does is help others. There is a one-off fee. An hour later an MP arrived with an SMS. Lifelong learning is a must. These days many a family business fails. The company sells equipment to universities and to others. Some of the problems that people have are serious. What is needed is time. A union is an example of this. They are helping people who have no money. Is it necessary to have cars? In 2020, 30 percent of people had phones. The main cause is lack of sleep and the effects are seen in school. Most of the people who came left. He was able to bring a friend. A few problems remain. In such a case one of the most important is this. I can agree with it. One of the main social problems is crime. There is some evidence that research helps. Many research projects fail. It depends on them. I have to bring it. Money is used by people in the society of artists. She might need it. The child whose parents work is at home. I recommend to everyone that book.`;
const ids = r => r.errors.map(e => e.id + ':' + e.bad).join(', ');
const g2 = X.analyse(GOOD2, { task: 'task2' }), g1 = X.analyse(GOOD1, { task: 'task1' });
check(g2.errors.length === 0, 'strong Task 2 essay: no false alarms', ids(g2));
check(g1.errors.length === 0 && g1.open, 'strong Task 1 report: no false alarms, no ceiling', ids(g1));
const tr = X.analyse(TRICKY, {});
check(tr.errors.length === 0, 'tricky but correct sentences: no false alarms', ids(tr));

/* Every drill: the wrong sentence is caught, the right one is not, options differ. */
for (const [id, d] of Object.entries(X.drills)) {
  check(!!X.ruleById(id) && X.findErrors(d[0]).some(e => e.id === id), 'drill ' + id + ': mistake caught');
  check(X.findErrors(d[1]).length === 0, 'drill ' + id + ': right answer clean', JSON.stringify(X.findErrors(d[1]).map(e => e.id)));
  check(new Set(d).size === 3, 'drill ' + id + ': three different options');
}
/* Every rule is explained in all three languages. */
check(X.rules.every(r => r.msg.en && r.msg.ru && r.msg.uz), 'all rules explained in EN, RU and UZ');
check(new Set(X.rules.map(r => r.id)).size === X.rules.length, 'rule ids are unique');
/* Honest limits. */
check(X.analyse('blah asdf qwer zxcv '.repeat(80), {}).ok === false, 'gibberish gets no verdict');
check(g2.ceiling <= 7 && g1.ceiling <= 7, 'rules never claim a band above 7');
check(X.analyse(X.demo, {}).errors.length >= 8, 'demo essay shows its errors');
const one = X.analyse(GOOD2.replace(/\n+/g, ' '), { task: 'task2' });
check(one.ceiling < g2.ceiling || one.blockers.some(b => b.id === 'paragraphs'), 'missing paragraphs lower the ceiling');
console.log(failed ? 'RESULT: FAIL' : 'RESULT: PASS');
process.exit(failed ? 1 : 0);
