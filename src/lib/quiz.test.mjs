// Self-check for the quiz helpers: node src/lib/quiz.test.mjs
import assert from 'node:assert/strict';
globalThis.localStorage = undefined; // exercise the memory fallback
const { normalize, isCorrect, apportion, record, correctText, schedule, due, drawMock, fieldCorrect, MOCK_MIX, zhLevel, forgive, checkDefinition, definitionVerdict, score, markDay, streak, weekDays } = await import('./quiz.js');
const { load } = await import('./storage.js');

assert.equal(normalize('  Ceteris   Páribus! '), 'ceteris paribus');
assert.ok(isCorrect({ type: 'rovid-valasz', answer: ['ceteris paribus'] }, 'CETERIS paribus'));
assert.ok(!isCorrect({ type: 'rovid-valasz', answer: ['ceteris paribus'] }, 'ceteris'));
assert.ok(isCorrect({ type: 'rovid-valasz', answer: ['hosszú mintaválasz'], keywords: ['jobb minőség'] }, 'Mert jobb minőségre következtetnek'));
assert.ok(!isCorrect({ type: 'rovid-valasz', answer: ['hosszú mintaválasz'], keywords: ['jobb minőség'] }, 'mert drága'));
// Other wording of a term: endings, an article, one typo, extra words.
const term = { type: 'rovid-valasz', answer: ['mikroökonómia'] };
for (const ok of ['mikroökonómiát', 'a mikroökonomia', 'mikroökonómai', 'Mikroökonómia.']) assert.ok(isCorrect(term, ok), ok);
for (const bad of ['makroökonómia', 'mikro', 'közgazdaságtan']) assert.ok(!isCorrect(term, bad), bad);
assert.ok(isCorrect({ type: 'rovid-valasz', answer: ['evolúciós csökevény'] }, 'csökevények, evolúciós'));
assert.ok(!isCorrect({ type: 'rovid-valasz', answer: ['evolúciós csökevény'] }, 'evolúció'));
assert.ok(!isCorrect({ type: 'rovid-valasz', answer: ['határtermék'] }, 'határtermék-bevétel'));
assert.ok(isCorrect({ type: 'igaz-hamis', answer: false }, false));
assert.ok(!isCorrect({ type: 'igaz-hamis', answer: false }, null));
assert.ok(isCorrect({ type: 'parositas', answer: [['a', '1'], ['b', '2']] }, { a: '1', b: '2' }));
assert.ok(!isCorrect({ type: 'parositas', answer: [['a', '1'], ['b', '2']] }, { a: '2', b: '1' }));
assert.equal(correctText({ type: 'abra', answer: true }), 'Igaz');
assert.deepEqual(apportion({ 1: 10, 2: 10, 3: 5 }, 5), { 1: 2, 2: 2, 3: 1 });
assert.equal(Object.values(apportion({ 1: 3, 2: 3, 3: 3 }, 16)).reduce((a, b) => a + b), 16);

const q = { id: 'x' };
record(q, false); assert.equal(load('wrong', {}).x, 0);
record(q, true); assert.equal(load('wrong', {}).x, 1);
record(q, false); assert.equal(load('wrong', {}).x, 0);
record(q, true); record(q, true); assert.ok(!('x' in load('wrong', {})));
record(q, false); forgive(q); assert.ok(!('x' in load('wrong', {})) && !('x' in load('review', {})) && load('answers', {}).x);

// Mock ZH: full mix, ZH-level when there are enough, otherwise falls back to the whole pool.
const bank = Object.keys(MOCK_MIX).flatMap((type) => Array.from({ length: 30 }, (_, k) => ({ id: `${type}${k}`, type, chapter: 1 + (k % 3), difficulty: k < 10 ? 2 : 3 })));
const mock = drawMock(bank);
assert.equal(mock.length, Object.values(MOCK_MIX).reduce((a, b) => a + b));
assert.ok(mock.every(zhLevel));
assert.equal(drawMock(bank.map((q) => ({ ...q, difficulty: 2 }))).length, mock.length);

// Ismétlés: miss -> due in 1 day; right answers on due days -> 3 days, 7 days, then done; early answers change nothing.
const y = { id: 'y' }, r = () => load('review', {}).y;
schedule('y', false, '2026-10-01'); assert.deepEqual(r(), { step: 0, due: '2026-10-02' });
assert.equal(due([y], '2026-10-01').length, 0); assert.equal(due([y], '2026-10-02').length, 1);
schedule('y', true, '2026-10-01'); assert.equal(r().due, '2026-10-02');
schedule('y', true, '2026-10-02'); assert.deepEqual(r(), { step: 1, due: '2026-10-05' });
schedule('y', true, '2026-10-05'); assert.deepEqual(r(), { step: 2, due: '2026-10-12' });
schedule('y', true, '2026-10-12'); assert.equal(r(), undefined);
(await import('./storage.js')).save('streak', { last: '', count: 0 }); // record() above already marked today
markDay('2026-11-01'); markDay('2026-11-01'); markDay('2026-11-02');
assert.equal(streak('2026-11-02'), 2); assert.equal(streak('2026-11-03'), 2, 'yesterday still counts');
assert.equal(streak('2026-11-04'), 0); markDay('2026-11-05'); assert.equal(streak('2026-11-05'), 1, 'a gap restarts it');
assert.equal(weekDays('2026-11-05'), 2, 'Sunday belongs to the week before');
console.log('quiz helpers ok');

// Typed definitions
{
  const card = { concepts: [['vágy', 'hiányérzet'], ['jószág', 'termék'], ['cselekvés', 'késztet'], ['fogyasztás', 'kielégít']] };
  const a = checkDefinition(card, 'Hiányérzet egy termék iránt, ami cselekvésre késztet, és fogyasztással elégül ki.');
  assert.deepEqual(a.found, [true, true, true, true]);
  assert.equal(definitionVerdict(a.share, null), 'jo');
  const b = checkDefinition(card, 'Amikor valami nagyon kell.');
  assert.equal(b.share, 0);
  assert.equal(definitionVerdict(b.share, null), 'rossz');
  assert.equal(definitionVerdict(0.5, 0.85), 'jo');
  assert.equal(definitionVerdict(0.25, 0.72), 'reszben');
  const c = checkDefinition({ concepts: [['nem etikus', 'etikátlan']] }, 'önző és etikus');
  assert.equal(c.share, 0);
}
console.log('definition checks ok');

// Calculation tasks (Matematika)
{
  const f = (accept, answer) => ({ label: 'a)', accept, answer });
  for (const ok of ['13/24', '0,5417', '0.542', ' 0,5417 ']) assert.ok(fieldCorrect(f('frac', '13/24'), ok), ok);
  for (const bad of ['0,54', '54,17', '', 'abc']) assert.ok(!fieldCorrect(f('frac', '13/24'), bad), bad);
  assert.ok(fieldCorrect(f('frac', '-21/2'), '−10,5'));
  assert.ok(fieldCorrect(f('dec', '0,5714'), '0,5714'));
  assert.ok(!fieldCorrect(f('dec', '0,5714'), '4/7'));
  assert.ok(!fieldCorrect(f('dec', '0,5714'), '57,14'));
  assert.ok(fieldCorrect(f('int', '500 000'), '500000'));
  assert.ok(fieldCorrect(f('int', '17 576 000'), '17 576 000'));
  assert.ok(!fieldCorrect(f('int', '500 000'), '500000,4'));
  for (const ok of ['1,11', '1,114', '1,1136']) assert.ok(fieldCorrect(f('round', '1,1136'), ok), ok);
  for (const bad of ['1,1', '1,12', '1']) assert.ok(!fieldCorrect(f('round', '1,1136'), bad), bad);
  const q = { type: 'szamolas', fields: [f('dec', '0,23'), { label: 'b)', accept: 'dec', answer: '0,28' }] };
  assert.ok(isCorrect(q, { 'a)': '0,23', 'b)': '0.28' }));
  assert.ok(!isCorrect(q, { 'a)': '0,23', 'b)': '0,27' }), 'no partial credit');
  const mock = drawMock([1, 1, 2, 2, 3].map((chapter, i) => ({ id: i, chapter })), { perChapter: 1 });
  assert.deepEqual(mock.map((x) => x.chapter), [1, 2, 3]);
  const some = drawMock([1, 1, 2, 2, 3].map((chapter, i) => ({ id: i, chapter })), { perChapter: 1, chapters: [1, 3] });
  assert.deepEqual(some.map((x) => x.chapter).sort(), [1, 3]);
  // Typed effects keep their signs: Eszk+ Erd- is not Eszk- Erd-.
  const eff = { accept: 'text', answer: 'Eszk+ Erd-', alts: ['Erd- Eszk+'] };
  assert.ok(fieldCorrect(eff, 'erd- eszk+') && fieldCorrect(eff, 'Eszk+ Erd-'));
  assert.ok(!fieldCorrect(eff, 'Eszk- Erd-') && !fieldCorrect(eff, 'Eszk+ Erd+'));
}
console.log('calculation checks ok');

// New ZH types: többszörös választás, relációanalízis, kifejtős, text fields (Számvitel), mock mix per exam
{
  const multi = { type: 'tobbszoros', points: 5, statements: [true, false, true, false, true].map((answer, k) => ({ text: `s${k}`, answer })) };
  assert.ok(isCorrect(multi, [true, false, true, false, true]));
  assert.ok(!isCorrect(multi, [true, false, true, false, false]));
  assert.equal(score(multi, [true, false, true, false, false]), 4, 'one point per statement');
  assert.equal(score(multi, null), 0);
  const rel = { type: 'relacio', answer: 'C', statements: ['a', 'b'] };
  assert.ok(isCorrect(rel, 'C') && !isCorrect(rel, 'A'));
  assert.match(correctText(rel), /^C\) Az első állítás igaz/);
  const essay = { type: 'kifejtos', points: 9, answer: ['def', 'jell', 'pelda', 'kapcs'] };
  assert.ok(isCorrect(essay, { text: 'x', got: [0, 1, 2, 3] }));
  assert.ok(!isCorrect(essay, { text: 'x', got: [0, 1] }));
  assert.equal(score(essay, { text: 'x', got: [0, 1] }), 4.5);
  assert.equal(score(essay, { text: 'x', got: [0] }), 2, 'rounded down to half points');
  const acc = { label: '1. T', accept: 'text', answer: 'Áruk', alts: ['26', '261'] };
  for (const ok of ['áruk', 'Aruk', ' 26 ', '261']) assert.ok(fieldCorrect(acc, ok), ok);
  for (const bad of ['', 'anyagok', '2']) assert.ok(!fieldCorrect(acc, bad), bad);
  assert.equal(score({ type: 'igaz-hamis', answer: true }, true), 1);
  const bank2 = ['tobbszoros', 'kifejtos', 'igaz-hamis'].flatMap((type) => Array.from({ length: 5 }, (_, k) => ({ id: `${type}${k}`, type, chapter: 1, difficulty: 3 })));
  const m2 = drawMock(bank2, { mix: { tobbszoros: 2, kifejtos: 1 } });
  assert.equal(m2.length, 3);
  assert.ok(m2.every((x) => x.type !== 'igaz-hamis'));
}
console.log('new ZH type checks ok');

// Menedzsment 3. ZH: matching with extra answers, deduction scoring, filtered and weighted mock draw
{
  const { essayWeights, mixCount } = await import('./quiz.js');
  const match = { type: 'parositas', points: 6, answer: [['a', '1'], ['b', '2']], extra: ['x'] };
  assert.match(correctText(match), /Nincs hozzájuk pár: x$/);
  assert.equal(score(match, { a: '1', b: 'x' }), 3, 'matching scores per right pair');
  assert.equal(score(match, { a: '1', b: '2' }), 6);
  const multi = { type: 'tobbszoros', points: 5, statements: [true, false, true, false, true].map((answer, k) => ({ text: `s${k}`, answer })) };
  const deduct = { multiScoring: 'deduct' };
  assert.equal(score(multi, [true, false, true, false, true], deduct), 5, 'all right = all points');
  assert.equal(score(multi, [true, true, true, false, true], deduct), 3, 'a wrong tick loses one share');
  assert.equal(score(multi, [true, false, true, false, false], deduct), 1.5, 'a missed true statement loses one share');
  assert.equal(score(multi, [false, false, false, false, false], deduct), 0, 'never below 0');
  assert.equal(score(multi, [true, true, false, true, false], deduct), 0, 'never below 0, wrong ticks');
  assert.equal(score(multi, [true, false, true, false, false]), 4, 'without deduct: per statement');
  const essay = { type: 'kifejtos', points: 8, answer: ['Típus (1 p): a', 'Indoklás (2 p): b', 'Stressz (1 p): c', 'Más (3 p): d', 'Különbség (1 p): e'] };
  assert.deepEqual(essayWeights(essay), [1, 2, 1, 3, 1]);
  assert.equal(score(essay, { text: 'x', got: [0, 1, 4] }), 4);
  assert.deepEqual(essayWeights({ ...essay, points: 9 }), [1.8, 1.8, 1.8, 1.8, 1.8], 'weights that do not add up are ignored');

  const mk = (type, chapter, k, extra = {}) => ({ id: `${type}${chapter}${k}`, type, chapter, difficulty: 3, ...extra });
  const bank = [
    ...[6, 7, 8, 9, 10, 11, 12].flatMap((c) => Array.from({ length: 6 }, (_, k) => mk('igaz-hamis', c, k))),
    ...[6, 8, 12].flatMap((c) => Array.from({ length: 3 }, (_, k) => mk('tobbszoros', c, k, { points: 5, statements: [] }))),
    ...[6, 7, 9].flatMap((c) => [4, 6].map((n, k) => mk('parositas', c, k, { points: n, answer: Array.from({ length: n }, (_, j) => [`l${j}`, `r${j}`]) }))),
    ...Array.from({ length: 3 }, (_, k) => mk('kifejtos', 8, k, { points: 8, answer: ['a', 'b'] })),
  ];
  const cfg = { ordered: true, mix: {
    'igaz-hamis': { n: 8, points: 5, boost: { 10: 3, 11: 3, 12: 3 } },
    tobbszoros: { n: 1, chapters: [6, 7] }, parositas: { n: 1, chapters: [6, 7, 8], pairs: 6 }, kifejtos: { n: 1, chapters: [8] } } };
  assert.equal(mixCount(cfg.mix), 11);
  let late = 0;
  for (let i = 0; i < 50; i++) {
    const d = drawMock(bank, cfg);
    assert.deepEqual(d.map((q) => q.type), [...Array(8).fill('igaz-hamis'), 'tobbszoros', 'parositas', 'kifejtos'], 'parts stay in order');
    assert.equal(d.filter((q) => q.type === 'igaz-hamis').reduce((s, q) => s + q.points, 0), 5, '8 questions share 5 points');
    assert.ok(d[8].chapter === 6 && d[9].chapter !== 9 && d[9].answer.length === 6 && d[10].chapter === 8);
    late += d.slice(0, 8).filter((q) => q.chapter >= 10).length;
    assert.equal(new Set(d.map((q) => q.id)).size, 11, 'no question twice');
  }
  assert.ok(late / 50 > 4, 'boosted chapters 10–12 get most of the true/false part');
  // a chapter with fewer questions than its share is topped up from the rest
  const small = [mk('igaz-hamis', 1, 0), ...Array.from({ length: 5 }, (_, k) => mk('igaz-hamis', 2, k))];
  assert.equal(drawMock(small, { mix: { 'igaz-hamis': { n: 5, boost: { 1: 100 } } } }).length, 5);
}
console.log('Menedzsment 3. ZH checks ok');
