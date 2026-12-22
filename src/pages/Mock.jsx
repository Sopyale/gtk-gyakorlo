import { useEffect, useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Clock, Share2, XCircle } from 'lucide-react';
import Focus from '../components/Focus.jsx';
import QuestionCard, { Steps, Why } from '../components/QuestionCard.jsx';
import Ring from '../components/Ring.jsx';
import { scopeQuestions } from '../lib/data.js';
import { correctText, drawMock, MOCK_MIX, mixCount, record, score, TYPES } from '../lib/quiz.js';
import { href } from '../lib/route.js';

const MINUTES = 20;
const maxPoints = (qs) => qs.reduce((s, q) => s + (q.points ?? 1), 0);
// Points like 3,5 or 0,63 (igaz–hamis can be worth a fraction).
const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('hu-HU');
const show = (q, r) => {
  if (r === undefined) return 'nincs válasz';
  if (typeof r === 'boolean') return r ? 'Igaz' : 'Hamis';
  if (q.type === 'tobbszoros') return q.statements.map((st, k) => `${r[k] ? '☑' : '☐'} ${st.text}`).join('\n');
  if (q.type === 'kifejtos') return `${r.text}\n(${r.got.length} / ${q.answer.length} pont kipipálva)`;
  if (typeof r === 'object') return Object.entries(r).map(([l, v]) => `${l}: ${v}`).join('\n');
  return r;
};

// Eredménykártya: the score and the per-chapter lines as text, via the share sheet or the clipboard (no answers, no name).
function Share({ text }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); setCopied(true); }
    } catch { /* the student closed the share sheet */ }
  };
  return <button className="btn sec" onClick={share}>{copied ? <Check size={18} aria-hidden="true" /> : <Share2 size={18} aria-hidden="true" />}{copied ? 'Kimásolva' : 'Eredmény megosztása'}</button>;
}

export default function Mock({ subject }) {
  const mock = subject.exam.mock;
  const LIMIT = (mock?.minutes ?? MINUTES) * 60;
  const [phase, setPhase] = useState('intro');
  const [qs, setQs] = useState([]);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [left, setLeft] = useState(LIMIT);

  useEffect(() => {
    if (phase !== 'run') return;
    const end = Date.now() + LIMIT * 1000;
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(s);
      if (!s) setPhase('done');
    }, 250);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') qs.forEach((q, k) => answers[k] && record(q, answers[k].ok));
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const back = <a className="back" href={href(subject.path)}><ArrowLeft size={18} aria-hidden="true" />{subject.title}</a>;

  if (phase === 'intro') {
    return (
      <div className="wrap page narrow">{back}
        <div className="empty"><Clock size={36} aria-hidden="true" /><h1>ZH-szimuláció</h1>
          {mock?.perChapter
            ? <p>{mock.minutes} perc, feladattípusonként {mock.perChapter} feladat, összesen {maxPoints(drawMock(scopeQuestions(subject), mock))} pont. Részpont nincs: egy feladat csak akkor ér pontot, ha minden mezője jó. Visszajelzést csak a végén kapsz.</p>
            : mock?.mix
            ? <p>{mock.minutes ?? MINUTES} perc, {mixCount(mock.mix)} ZH-szintű kérdés: {Object.entries(mock.mix).map(([t, v]) => `${v.n ?? v} ${TYPES[t].toLowerCase()}`).join(', ')}{mock.points ? `, összesen ${mock.points} pont` : ''}.
              {mock.multiScoring === 'deduct'
                ? ' A többszörös választásnál a rossz jelölés és a kihagyott igaz állítás is levon a pontból (0 alá nem mehet), a párosítás páronként, a kifejtős a kipipált pontok súlya szerint ér pontot.'
                : ' A többszörös választás állításonként, a kifejtős a kipipált pontok arányában ér pontot.'} Visszajelzést csak a végén kapsz.</p>
            : <p>{MINUTES} perc, {Object.values(MOCK_MIX).reduce((a, b) => a + b, 0)} ZH-szintű kérdés: {MOCK_MIX['igaz-hamis']} igaz–hamis, {MOCK_MIX.feleletvalasztos} feleletválasztós, {MOCK_MIX['rovid-valasz']} rövid válasz és {MOCK_MIX.abra} ábrás, mert a ZH-n sok lesz az ábrás kérdés. A kérdések a fejezetek arányában jönnek. Visszajelzést csak a végén kapsz.</p>}
          <button className="btn pri" onClick={() => { setQs(drawMock(scopeQuestions(subject), mock)); setAnswers([]); setI(0); setLeft(LIMIT); setPhase('run'); }}>Indítás</button>
        </div>
      </div>
    );
  }

  if (phase === 'run') {
    const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
    return (
      <div className="wrap page narrow">
        <div className="run-head">{back}
          <span className="focus-tools"><span className={`timer ${left < 120 ? 'low' : ''}`} role="timer" aria-label={`Hátralévő idő: ${mm} perc ${ss} másodperc`}>
            <Clock size={16} aria-hidden="true" />{mm}:{ss}</span>
          <Focus timer={false} /></span>
        </div>
        <div className="progress" aria-hidden="true"><i style={{ width: `${(i / qs.length) * 100}%` }} /></div>
        <p className="count">{i + 1} / {qs.length}</p>
        <QuestionCard key={i} q={qs[i]} feedback={false} onNext={() => {}}
          onAnswer={(ok, r) => {
            const next = [...answers]; next[i] = { ok, r }; setAnswers(next);
            setTimeout(() => (i + 1 < qs.length ? setI(i + 1) : setPhase('done')), 220);
          }} />
        <button className="btn ghost" onClick={() => setPhase('done')}>Beadás most</button>
      </div>
    );
  }

  // Points per question (calculation: all or nothing; többszörös and kifejtős: partial, see score()).
  const ok = qs.reduce((s, q, k) => s + score(q, answers[k]?.r, mock), 0);
  const max = maxPoints(qs);
  const chapters = subject.chapters.map((c) => {
    const idx = qs.map((q, k) => [q, k]).filter(([q]) => q.chapter === c.n);
    return { ...c, n: c.n, all: idx.length, ok: idx.filter(([, k]) => answers[k]?.ok).length };
  }).filter((c) => c.all);

  return (
    <div className="wrap page narrow">{back}
      <div className="result share-card">
        <Ring value={max ? ok / max : 0} size={132} label={`Eredmény: ${fmt(ok)} / ${fmt(max)}`} />
        <div><small>{subject.title} · ZH-szimuláció · {new Date().toLocaleDateString('hu-HU')}</small>
          <h1>{fmt(ok)} / {fmt(max)} pont</h1><p className="lede">{left ? 'Beadtad a ZH-t.' : 'Lejárt az idő.'}</p>
          <div className="cta"><button className="btn pri" onClick={() => setPhase('intro')}>Új ZH-szimuláció</button>
            <Share text={[`${subject.title}, ZH-szimuláció: ${fmt(ok)} / ${fmt(max)} pont (${max ? Math.round((ok / max) * 100) : 0}%)`,
              ...chapters.map((c) => `${c.no ?? c.n}. ${c.short}: ${c.ok} / ${c.all}`), location.href.split('#')[0]].join('\n')} /></div></div>
      </div>
      <h2 className="sub">{mock?.perChapter ? 'Feladattípusonként' : 'Fejezetenként'}</h2>
      <ul className="breakdown">
        {chapters.map((c) => (
          <li key={c.n}><span>{c.no ?? c.n}. {c.short}</span><i><b style={{ width: `${(c.ok / c.all) * 100}%` }} /></i><span>{c.ok} / {c.all}</span></li>
        ))}
      </ul>
      <h2 className="sub">Kérdésenként</h2>
      <ol className="review">
        {qs.map((q, k) => {
          const a = answers[k];
          return (
            <li key={q.id} className={a?.ok ? 'right' : 'wrong'}>
              <b>{a?.ok ? <CheckCircle2 size={18} aria-label="Helyes" /> : <XCircle size={18} aria-label="Hibás" />}{q.question}</b>
              <p>Válaszod: <span className="pre">{show(q, a?.r)}</span> <small>({fmt(score(q, a?.r, mock))} / {fmt(q.points ?? 1)} pont)</small></p>
              {!a?.ok && <p>Helyes válasz: <span className="pre">{correctText(q)}</span></p>}
              {q.steps && <Steps q={q} />}
              {q.why && <Why q={q} picked={a?.r} />}
              <p className="muted">{q.explanation} <small>Forrás: {q.source}</small></p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
