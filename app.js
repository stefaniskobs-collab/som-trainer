'use strict';
// ---------- text ----------
const TX = {
  en: {
    today: 'Today', subjects: 'Subjects', cards: 'Cards', mock: 'Mock exam', settings: 'Settings',
    dayOf: (a, b) => `Day ${a} of ${b}`, left: d => d > 1 ? `${d} days to the exam` : d === 1 ? 'The exam is tomorrow' : d === 0 ? 'The exam is today' : 'The exam date has passed',
    reviews: 'Reviews due', fresh: 'New subjects', extra: 'Also today', est: m => `${m} min`, total: h => `${h} h left today`,
    start: 'Start', resume: 'Continue', review: 'Review', again: 'Practise again', doneToday: 'Done today', allDone: 'Today’s plan: done.', ahead: 'Next subject now',
    coreOnly: 'short answer only', behind: 'Too much for today → marked subjects: only the short answer, proofs later.',
    mockItem: n => `Mock exam, ${n} subjects`, sleep: 'Last day: stop early, sleep a full night → better memory.',
    steps: ['Idea', 'Idea quiz', 'Lesson', 'Quiz', 'Proof', 'Write it down', 'Mark'], ideaHint: 'First only the idea, nothing to memorise. Move the sliders. The drawings exaggerate: real deformations are too small to see.', tryIt: 'Try', play: 'Play', toLesson: 'To the lesson', theIdea: 'Idea', recall: 'Idea quiz', toRecall: 'Start the idea quiz', sortP: 'Tap the right one on each row.', picsP: 'Tap the right picture.', setP: 'Use the controls under the drawing, then check.', check: 'Check', again: 'Show the idea again', subject: 'Subject', prev: 'Back', quit: 'Save and leave',
    readHint: 'Read once, slowly. Each proof line: say why, out loud. Do not copy.',
    quiz: 'Quiz', toQuiz: 'Start the quiz', wrongP: 'One is false. Tap it.', matchP: 'Tap one on the left, then its pair.', orderP: 'Tap the proof steps in order. 1 slip allowed.', early: 'Not yet: another step comes first.',
    yes: 'Right.', no: 'Not this one.', comes: 'It comes back later.', cont: 'Next', finish: 'Finish', inRow: n => `${n} in a row`, locked: 'Locked in', first: (a, b) => `Right first time: ${a} / ${b}`, bestRun: n => `Longest run: ${n}`, look: 'Look again', mix: 'Mixed quiz', mixItem: n => `Mixed quiz: ${n} questions, earlier subjects`,
    toProof: 'Practise the proof', toBlank: 'Write it down',
    given: 'Given', rung: ['Last steps hidden', 'All steps hidden'], ladderHint: 'First write the line on paper, then show it.', show: 'Show', got: 'I had it', miss: 'I missed it',
    redo: n => `Repeat the ${n} missed`, nextRung: 'Hide all steps', nextProof: 'Next proof', step: 'Step',
    blankHint: 'Guide closed. Whole answer, on paper:', order: 'definition → sketch → hypotheses → proof → boxed formula → strength condition', coreHint: 'Guide closed. Short answer, on paper: definition → sketch → formula → strength condition. No proof.',
    finished: 'Done. Mark it', markHint: 'Tick only what is on your paper.', core: 'must have', sketch: 'Sketch', guide: 'Guide answer', save: 'Save the result',
    result: 'Result', short: 'Short answer', whole: 'Whole answer', missing: 'Missing from your paper', nothing: 'Nothing missing.', next: d => `Next review: ${d}`, noNext: 'No more reviews.',
    fix: 'Repeat the proof', back: 'Back to today', nextOne: 'Next',
    st: ['not started', 'needs work', 'short answer ready', 'full answer ready'], openGuide: 'Guide answer', learn: 'Study', idea: 'Shared idea',
    cardsNone: 'No cards left today. New cards: after you study their subject.', answer: 'Show answer', knew: 'I knew it', didnt: 'I did not', cardsLeft: n => `${n} left`, cardsExtra: 'For spare minutes.', draw: 'Draw on paper first.',
    mockIntro: 'Random subjects → all on paper, no guide → mark each one.', mockDraw: 'Draw the subjects', mockNone: 'First study some subjects: only those are drawn.', mockMark: 'Done. Mark them', past: 'Earlier mock exams',
    exam: 'Exam date', startD: 'First study day', per: 'Subjects in a mock exam', hours: 'Study hours per day', language: 'Language', data: 'Progress', exp: 'Save a backup', imp: 'Load a backup', reset: 'Delete all progress', resetQ: 'Delete all progress? No undo.', badFile: 'Not a trainer backup.', noStore: 'This browser does not save progress → use Chrome or Edge.', local: 'Saved only in this browser, on this device.',
  },
  ro: {
    today: 'Astăzi', subjects: 'Subiecte', cards: 'Cartonașe', mock: 'Simulare', settings: 'Setări',
    dayOf: (a, b) => `Ziua ${a} din ${b}`, left: d => d > 1 ? `${d} zile până la examen` : d === 1 ? 'Examenul este mâine' : d === 0 ? 'Examenul este azi' : 'Data examenului a trecut',
    reviews: 'De repetat', fresh: 'Subiecte noi', extra: 'Tot astăzi', est: m => `${m} min`, total: h => `Mai sunt ${h} h astăzi`,
    start: 'Începe', resume: 'Continuă', review: 'Repetă', again: 'Exersează din nou', doneToday: 'Făcute astăzi', allDone: 'Planul de astăzi: gata.', ahead: 'Subiectul următor, acum',
    coreOnly: 'doar răspunsul scurt', behind: 'Prea mult pentru astăzi → subiectele marcate: doar răspunsul scurt, demonstrațiile mai târziu.',
    mockItem: n => `Simulare de examen, ${n} subiecte`, sleep: 'Ultima zi: oprește-te devreme, dormi toată noaptea → memorie mai bună.',
    steps: ['Ideea', 'Quiz idei', 'Lecția', 'Quiz', 'Demonstrație', 'Scrie pe foaie', 'Corectează'], ideaHint: 'Întâi doar ideea, fără nimic de memorat. Mișcă cursoarele. Desenele exagerează: deformațiile reale sunt prea mici ca să se vadă.', tryIt: 'Încearcă', play: 'Redă', toLesson: 'La lecție', theIdea: 'Ideea', recall: 'Quiz idei', toRecall: 'Încep quizul despre idei', sortP: 'Atinge varianta corectă pe fiecare rând.', picsP: 'Atinge desenul corect.', setP: 'Folosește comenzile de sub desen, apoi verifică.', check: 'Verifică', again: 'Arată din nou ideea', subject: 'Subiectul', prev: 'Înapoi', quit: 'Salvează și ieși',
    readHint: 'Citește o dată, încet. Fiecare rând din demonstrație: spune de ce, cu voce tare. Nu copia.',
    quiz: 'Quiz', toQuiz: 'Încep quizul', wrongP: 'Una este falsă. Atinge-o.', matchP: 'Atinge unul din stânga, apoi perechea lui.', orderP: 'Atinge pașii demonstrației în ordine. 1 greșeală permisă.', early: 'Încă nu: alt pas vine înainte.',
    yes: 'Corect.', no: 'Nu este bine.', comes: 'Revine mai târziu.', cont: 'Următoarea', finish: 'Termină', inRow: n => `${n} la rând`, locked: 'Fixat', first: (a, b) => `Corecte din prima: ${a} / ${b}`, bestRun: n => `Cea mai lungă serie: ${n}`, look: 'Mai uită-te o dată', mix: 'Quiz mixt', mixItem: n => `Quiz mixt: ${n} întrebări, subiecte anterioare`,
    toProof: 'Exersează demonstrația', toBlank: 'Scriu pe foaie',
    given: 'Se dă', rung: ['Ultimii pași ascunși', 'Toți pașii ascunși'], ladderHint: 'Întâi scrii rândul pe foaie, apoi îl arăți.', show: 'Arată', got: 'L-am avut', miss: 'L-am greșit',
    redo: n => `Repetă pașii greșiți (${n})`, nextRung: 'Ascunde toți pașii', nextProof: 'Demonstrația următoare', step: 'Pasul',
    blankHint: 'Ghidul închis. Tot răspunsul, pe foaie:', order: 'definiție → schiță → ipoteze → demonstrație → formula încadrată → condiția de rezistență', coreHint: 'Ghidul închis. Răspunsul scurt, pe foaie: definiție → schiță → formulă → condiția de rezistență. Fără demonstrație.',
    finished: 'Gata. Corectez', markHint: 'Bifează doar ce este pe foaia ta.', core: 'obligatoriu', sketch: 'Schiță', guide: 'Răspunsul din ghid', save: 'Salvează rezultatul',
    result: 'Rezultat', short: 'Răspunsul scurt', whole: 'Răspunsul complet', missing: 'Lipsește de pe foaia ta', nothing: 'Nu lipsește nimic.', next: d => `Următoarea repetare: ${d}`, noNext: 'Fără alte repetări.',
    fix: 'Repetă demonstrația', back: 'Înapoi la ziua de azi', nextOne: 'Următorul',
    st: ['neînceput', 'de lucrat', 'răspuns scurt pregătit', 'răspuns complet pregătit'], openGuide: 'Răspunsul din ghid', learn: 'Învață', idea: 'Ideea comună',
    cardsNone: 'Fără cartonașe astăzi. Altele noi: după ce înveți subiectul lor.', answer: 'Arată răspunsul', knew: 'Am știut', didnt: 'Nu am știut', cardsLeft: n => `au mai rămas ${n}`, cardsExtra: 'Pentru minute libere.', draw: 'Desenează întâi pe foaie.',
    mockIntro: 'Subiecte trase la sorți → tot pe foaie, fără ghid → corectezi pe rând.', mockDraw: 'Trage subiectele', mockNone: 'Întâi învață câteva subiecte: doar acelea se trag la sorți.', mockMark: 'Gata. Le corectez', past: 'Simulări anterioare',
    exam: 'Data examenului', startD: 'Prima zi de studiu', per: 'Subiecte la o simulare', hours: 'Ore de studiu pe zi', language: 'Limba', data: 'Progres', exp: 'Salvează o copie', imp: 'Încarcă o copie', reset: 'Șterge tot progresul', resetQ: 'Ștergi tot progresul? Nu se poate anula.', badFile: 'Nu este o copie a progresului.', noStore: 'Acest browser nu salvează progresul → folosește Chrome sau Edge.', local: 'Salvat doar în acest browser, pe acest dispozitiv.',
  },
};
const FAMILIES = [
  { s: [1, 3, 4, 5, 6, 12, 13], en: ['Foundations and joints', 'Definitions, tables and sketches'], ro: ['Noțiuni de bază și îmbinări', 'Definiții, tabele și schițe'] },
  { s: [7, 14, 15, 17, 22], en: ['Stress formulas', 'Geometry → Hooke → equilibrium'], ro: ['Formule de tensiuni', 'Geometric → fizic (Hooke) → static'] },
  { s: [9, 10, 11, 23], en: ['Shared force or torque', 'Equilibrium + compatibility'], ro: ['Forță sau moment împărțit', 'Echilibru + compatibilitate'] },
  { s: [2, 8, 19, 20, 21], en: ['Differential equations', 'Write the equation, integrate, use the boundary conditions'], ro: ['Ecuații diferențiale', 'Scrii ecuația, integrezi, pui condițiile la limită'] },
  { s: [16, 18, 24], en: ['Shear in walls and slices', 'Equilibrium of a cut piece'], ro: ['Tensiuni tangențiale în pereți', 'Echilibrul unei bucăți tăiate'] },
  { s: [25, 26], en: ['Rotated element', 'Find the faces where τ = 0'], ro: ['Elementul rotit', 'Cauți fețele pe care τ = 0'] },
];
const PLAN = [[1, 6, 5, 7, 2], [14, 15, 16, 17, 22, 3], [8, 9, 10, 11, 23, 24], [18, 19, 20, 21, 4], [25, 26, 12, 13]]; // each subject comes after the ones it needs
const QUIZ = 8, MIXED = 12, QUIZ_MIN = 4, MIXED_MIN = 5, IDEA_MIN = 10; // questions and minutes

// ---------- state ----------
const KEY = 'som-trainer', fakeDay = new URLSearchParams(location.search).get('date');
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => fakeDay || iso(new Date());
const num = d => Date.parse(d + 'T00:00:00Z') / 864e5, diff = (a, b) => num(b) - num(a), plus = (d, k) => new Date((num(d) + k) * 864e5).toISOString().slice(0, 10);
const blank = () => ({ v: 1, lang: 'en', start: today(), exam: plus(today(), 7), per: 3, hours: 6, subj: {}, cards: {}, mocks: [], cur: null, q: {}, games: {}, play: null });
let st = blank();
try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first run */ }
let stored = true;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { stored = false; } };
let view = 'today', ui = {}; // ui = short-lived state of the current screen
const T = () => TX[st.lang], S = n => window.SOM[st.lang][n - 1], proof = n => S(n).ladders.length > 0;
const log = n => st.subj[n] || [];
const niceDate = d => new Date(d + 'T12:00:00').toLocaleDateString(st.lang === 'ro' ? 'ro-RO' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

// ---------- schedule ----------
const planDay = () => { // subject -> index of the day it is first studied
  const D = Math.max(1, diff(st.start, st.exam)), m = {};
  if (D === 7) { PLAN.forEach((a, i) => a.forEach(n => { m[n] = i; })); return m; }
  const order = PLAN.flat(), learn = Math.max(1, Math.round(D * 5 / 7)), cost = n => proof(n) ? 40 : 25, all = order.reduce((a, n) => a + cost(n), 0);
  let c = 0; for (const n of order) { m[n] = Math.min(learn - 1, Math.floor(c / all * learn)); c += cost(n); } return m;
};
const stage = n => { let k = 0, prev = ''; for (const e of log(n)) { if (!k) k = 1; else if (e.core === 100 && e.d !== prev) k++; prev = e.d; } return k; };
const due = n => { // first review after 1 day, second 2 days later; a missed must-have item brings it back the next day
  const l = log(n); if (!l.length) return null; const e = l[l.length - 1], k = stage(n), lastDay = plus(st.exam, -1);
  if (k >= 3 && e.core === 100) return null;
  const d = plus(e.d, e.core === 100 && k === 2 ? 2 : 1); return d <= lastDay ? d : e.d < lastDay ? lastDay : null;
};
const level = n => { const l = log(n); if (!l.length) return 0; const e = l[l.length - 1]; return e.core < 100 ? 1 : e.all < 90 ? 2 : 3; };
const memoMin = n => S(n).recall ? Math.round(S(n).recall.length / 5) : 0;
const minutes = (n, kind, core) => kind === 'first' ? (S(n).idea ? IDEA_MIN : 0) + memoMin(n) + QUIZ_MIN + (core ? 15 : proof(n) ? 40 : 25) : stage(n) > 1 ? 8 : 15;
const mix = n => n * 7 % 26; // fixed shuffle, so neighbours in the list come from different families
const deck = () => { const d = today(), a = []; for (let n = 1; n <= 26; n++) if (log(n).length) S(n).cards.forEach((c, i) => { const id = n + '.' + i, h = st.cards[id]; if (!h || h.d !== d || !h.ok) a.push({ id, n, i, w: !h ? 1 : !h.ok ? 0 : 2 + num(h.d) }); }); return a.sort((x, y) => x.w - y.w || x.i - y.i || mix(x.n) - mix(y.n)); };
const todo = () => {
  const d = today(), m = planDay(), k = diff(st.start, d), order = PLAN.flat();
  const reviews = order.filter(n => due(n) && due(n) <= d).sort((a, b) => level(a) - level(b) || mix(a) - mix(b)).map(n => ({ n, kind: 'review', min: minutes(n, 'review') }));
  const mixed = (st.games.mix || []).some(g => g.d === d) ? 0 : mixIds().length;
  const mock = diff(d, st.exam) <= 3 && diff(d, st.exam) > 0 && order.some(n => log(n).length) && !st.mocks.some(x => x.d === d);
  let sum = reviews.reduce((a, r) => a + r.min, 0) + (mixed ? MIXED_MIN : 0) + (mock ? st.per * 25 : 0), behind = false;
  const spent = order.reduce((a, n) => a + log(n).filter(e => e.d === d).reduce((b, e) => b + (e.kind === 'first' ? minutes(n, 'first') : 12), 0), 0);
  let extra = order.reduce((a, n) => a + (log(n).some(e => e.d === d && e.kind === 'first') ? memoMin(n) : 0), 0); // the idea quiz never pushes a proof out of the day
  const fresh = order.filter(n => !log(n).length && m[n] <= k).map(n => { let core = false, min = minutes(n, 'first'); extra += memoMin(n); if (sum + spent + min - extra > st.hours * 60 && proof(n)) { core = behind = true; min = minutes(n, 'first', true); } sum += min; return { n, kind: 'first', core, min }; });
  return { reviews, fresh, mixed, mock, sum, behind, done: order.filter(n => log(n).some(e => e.d === d)), next: order.find(n => !log(n).length) };
};

// ---------- quiz ----------
// Question id: "16.3" = question 3 of subject 16, "16.o0" = put its proof 0 in order, "16.i3" = question 3 of its idea quiz.
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quizQ = id => { const [n, i] = id.split('.'), s = S(+n); if (i[0] === 'i') return { n: +n, ...s.recall[+i.slice(1)] }; if (i[0] !== 'o') return { n: +n, ...s.quiz[+i] }; const d = s.ladders[+i.slice(1)]; return { n: +n, t: 'order', q: d.title, steps: d.steps, free: d.free }; };
const weight = id => { const h = st.q[id]; return !h ? 1 : !h.ok ? 0 : 2 + num(h.d); }; // missed first, then new, then oldest
const byWeight = ids => shuffle(ids).sort((a, b) => weight(a) - weight(b));
const subjectIds = (n, core) => { // one proof, the match, and the rest from the pool; the proof comes last
  const all = byWeight(S(n).quiz.map((_, i) => n + '.' + i)), match = all.filter(id => quizQ(id).t === 'match'), rest = all.filter(id => !match.includes(id)), order = core ? [] : byWeight(S(n).ladders.map((_, i) => n + '.o' + i)).slice(0, 1);
  const pick = rest.slice(0, QUIZ - match.length - order.length); return [...pick.slice(0, 3), ...match, ...pick.slice(3), ...order];
};
const recallIds = n => { const s = S(n), part = x => s.idea.slice(0, x.i[0]).filter(y => y.h).length; return byWeight(s.recall.map((_, i) => n + '.i' + i)).map((id, k) => [part(quizQ(id)), k, id]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(a => a[2]); }; // all questions, chapter by chapter, shuffled inside each chapter
const mixIds = () => { // earlier subjects only, one question from each in turn
  const d = today(), g = PLAN.flat().filter(n => log(n).length && log(n)[0].d < d).map(n => byWeight(S(n).quiz.map((_, i) => n + '.' + i))).sort((a, b) => weight(a[0]) - weight(b[0])), out = [];
  for (let r = 0; r < 10 && out.length < MIXED; r++) for (const a of g) if (out.length < MIXED && a[r]) out.push(a[r]); return out;
};
const deal = id => { const x = quizQ(id), k = (x.steps || x.p || x.o || []).length; if (x.t === 'set') delete VIZ.state[x.id + '?']; return { id, perm: shuffle([...Array(k).keys()]), got: [], slips: 0 }; };
const newGame = (key, ids) => ({ key, d: today(), all: ids.length, queue: ids, miss: [], right: 0, run: 0, best: 0, at: deal(ids[0]) });
const G = () => view === 'play' ? st.play : st.cur.step === 'recall' ? st.cur.memo : st.cur.game;
const settle = ok => { // the first answer counts for the score; a missed question goes to the back of the queue
  const g = G(), id = g.at.id, first = !g.miss.includes(id); g.at.ok = ok;
  if (first) st.q[id] = { d: today(), ok }; if (ok) { g.right++; g.run++; g.best = Math.max(g.best, g.run); } else { g.run = 0; if (first) g.miss.push(id); }
};
const padlock = shut => `<svg class="padlock ${shut ? 'shut' : ''}" viewBox="0 0 48 60" aria-hidden="true"><path class="shackle" d="M13 32V17a11 11 0 0 1 22 0v15"/><rect x="5" y="27" width="38" height="29" rx="6"/><path class="hole" d="M24 38v8"/></svg>`;
const brief = a => a.every(o => String(o).replace(/<[^>]*>|&#?\w+;/g, '').length < 11) ? 'short' : ''; // short answers go side by side, also on a phone
const game = (t, g, after) => {
  const pins = `<div class="lock ${g.all > 14 ? 'many' : ''}" role="img" aria-label="${g.right} / ${g.all}">${padlock(g.over)}<div class="pins">${Array.from({ length: g.all }, (_, i) => `<i class="${i < g.right ? 'set' : ''} ${g.at && g.at.ok && i === g.right - 1 ? 'new' : ''}"></i>`).join('')}</div><span>${g.run > 1 && !g.over ? t.inRow(g.run) : ''}</span></div>`;
  if (g.over) return `${pins}<h1>${t.locked}</h1><p class="big">${t.first(g.all - g.miss.length, g.all)}<br>${t.bestRun(g.best)}</p>${g.miss.length ? `<h2>${t.look}</h2><ul class="miss">${g.miss.map(id => { const x = quizQ(id); return `<li><b>${x.q}</b><br>${x.t === 'pick' ? x.o[0] + (/[.!?]$/.test(x.o[0]) ? ' ' : '. ') : ''}${x.why || x.steps.map(y => y.do).join(' → ')}</li>`; }).join('')}</ul>` : ''}<div class="acts foot">${after}</div>`;
  const a = g.at, x = quizQ(a.id), end = a.ok !== undefined; let body, ask = { wrong: t.wrongP, match: t.matchP, order: t.orderP, sort: t.sortP, pics: t.picsP, set: t.setP }[x.t] || ''; VIZ.setLang(st.lang);
  if (x.t === 'pick' || x.t === 'wrong') body = `<div class="opts ${x.i ? brief(x.o) : ''}">${a.perm.map((o, i) => `<button data-act="answer" data-o="${o}" data-key="${i + 1}" ${end ? 'disabled' : ''} class="${end ? (o === 0 ? 'right' : o === a.pick ? 'bad' : 'dim') : ''}"><kbd>${i + 1}</kbd><span>${x.o[o]}</span></button>`).join('')}</div>`;
  if (x.t === 'pics') body = `<div class="opts pics ${x.box && x.box[2] > 3 * x.box[3] ? 'wide' : ''}">${a.perm.map((o, i) => `<button data-act="answer" data-o="${o}" data-key="${i + 1}" ${end ? 'disabled' : ''} class="${end ? (o === 0 ? 'right' : o === a.pick ? 'bad' : 'dim') : ''}"><kbd>${i + 1}</kbd>${VIZ.snap(x.id, x.o[o], { hide: x.hide, box: x.box, put: '' })}</button>`).join('')}</div>`;
  if (x.t === 'sort') body = `<div class="sorts ${brief(x.p.map(p => p[0]))}">${a.perm.map(j => { const done = a.got.includes(j), bad = (a.no || []).includes(j); return `<div class="${done ? 'done' : ''}"><span>${x.p[j][0]}</span>${x.b.map((b, k) => `<button data-act="sort" data-j="${j}" data-k="${k}" ${done ? 'disabled' : ''} class="${done ? (x.p[j][1] === k ? 'right' : bad ? 'bad' : 'dim') : ''}">${b}</button>`).join('')}</div>`; }).join('')}</div>`;
  if (x.t === 'set') body = `<figure class="viz todo ${end ? 'end' : ''}" data-viz="${x.id}?" ${end || !x.hide ? '' : `data-hide="${x.hide}"`}></figure>${end ? '' : `<div class="acts">${btn('check', t.check, 'main')}</div>`}`;
  if (x.pic) body = `<figure class="viz still">${VIZ.snap(x.pic.id, x.pic.v, { hide: end ? '' : x.pic.hide })}</figure>${body}`;
  if (x.t === 'match') { const cell = (s, j) => `<button data-act="pair" data-s="${s}" data-j="${j}" ${a.got.includes(j) ? 'disabled' : ''} class="${a.got.includes(j) ? 'right' : a.sel && a.sel[0] === s && a.sel[1] === j ? 'sel' : a.bad && a.bad[s] === j ? 'bad' : ''}">${a.got.includes(j) ? `<kbd>${a.got.indexOf(j) + 1}</kbd>` : ''}<span>${x.p[j][s]}</span></button>`; body = `<div class="pairs"><div>${x.p.map((_, j) => cell(0, j)).join('')}</div><div>${a.perm.map(j => cell(1, j)).join('')}</div></div>`; }
  if (x.t === 'order') body = `<ol class="ladder placed">${a.got.map(j => `<li><div class="do">${x.steps[j].do}</div><div class="ln tex">${x.steps[j].tex}</div></li>`).join('')}</ol><div class="opts one">${a.perm.filter(j => !a.got.includes(j)).map(j => `<button data-act="place" data-j="${j}" class="${a.bad === j ? 'bad' : ''}"><span>${x.steps[j].do}</span></button>`).join('')}</div>${a.bad !== undefined && !end ? `<p class="note warn">${t.early}</p>` : ''}`;
  return `${pins}<div class="quiz">${view === 'play' ? `<p class="eyebrow">${t.subject} ${x.n}. ${S(x.n).title}</p>` : ''}<h2 class="qq">${x.q}</h2>${ask ? `<p class="hint">${ask}</p>` : ''}${body}<div aria-live="polite">${end ? `<div class="note ${a.ok ? 'good' : 'warn'}"><b>${a.ok ? t.yes : t.no}</b> ${x.why || ''}${a.ok ? '' : ` <i>${t.comes}</i>`}</div><div class="acts">${btn('nextq', g.queue.length === 1 && a.ok ? t.finish : t.cont, 'main')}${x.i && !ui.again ? btn('again', t.again) : ''}</div>` : ''}</div></div>${end && x.i && ui.again ? `<div class="ideas">${idea(t, S(x.n), x.i[0] - 1)}</div>` : ''}`;
};

// ---------- screens ----------
const $ = s => document.querySelector(s), btn = (act, label, cls = '', data = '') => `<button class="${cls}" data-act="${act}" ${data}>${label}</button>`;
const top_ = () => { const t = T(); $('#top').innerHTML = `<div class="bar"><b class="logo">SoM&nbsp;Trainer</b><nav>${['today', 'subjects', 'cards', 'mock', 'settings'].map(v => `<button data-act="go" data-v="${v}" ${view === v ? 'aria-current="page"' : ''}>${t[v]}</button>`).join('')}</nav><div class="lang">${['en', 'ro'].map(l => `<button data-act="lang" data-v="${l}" aria-pressed="${st.lang === l}">${l.toUpperCase()}</button>`).join('')}</div></div>`; };
const strip = () => `<div class="strip" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<span class="l${level(i + 1)}">${i + 1}</span>`).join('')}</div><p class="legend">${T().st.map((s, i) => `<span><i class="l${i}"></i>${s}</span>`).join('')}</p>`;
const row = (r, label) => `<li><span class="n">${r.n}</span><span class="t">${S(r.n).title}<small>${T().est(r.min)}${r.core ? ` · <em>${T().coreOnly}</em>` : ''}</small></span>${btn('open', label, 'go', `data-n="${r.n}" data-kind="${r.kind}" data-core="${r.core ? 1 : ''}"`)}</li>`;
const screens = {
  today() {
    const t = T(), x = todo(), D = diff(st.start, st.exam), k = diff(st.start, today()) + 1, left = diff(today(), st.exam);
    let h = `<div class="lead"><p class="eyebrow">${k >= 1 && k <= D ? t.dayOf(k, D) : niceDate(today())}</p><h1>${t.left(left)}</h1>${x.sum ? `<p>${t.total((x.sum / 60).toLocaleString(st.lang === 'ro' ? 'ro-RO' : 'en-GB', { maximumFractionDigits: 1 }))}</p>` : ''}</div>${strip()}`;
    if (!stored) h += `<p class="note warn">${t.noStore}</p>`;
    if (left === 1) h += `<p class="note">${t.sleep}</p>`;
    if (x.behind) h += `<p class="note warn">${t.behind}</p>`;
    if (st.cur) h += `<div class="resume"><span>${st.cur.mock ? t.mock : `${t.subject} ${st.cur.n}: ${S(st.cur.n).title}`}</span>${btn('resume', t.resume, 'main')}</div>`;
    if (x.reviews.length) h += `<h2>${t.reviews}</h2><ol class="list">${x.reviews.map(r => row(r, t.review)).join('')}</ol>`;
    if (x.fresh.length) h += `<h2>${t.fresh}</h2><ol class="list">${x.fresh.map(r => row(r, t.start)).join('')}</ol>`;
    if (x.mixed || x.mock) h += `<h2>${t.extra}</h2><ol class="list">${x.mixed ? `<li><span class="n">?</span><span class="t">${t.mixItem(x.mixed)}<small>${t.est(MIXED_MIN)}</small></span>${btn('mixed', st.play && st.play.key === 'mix' && st.play.d === today() ? t.resume : t.start, 'go')}</li>` : ''}${x.mock ? `<li><span class="n">✎</span><span class="t">${t.mockItem(st.per)}<small>${t.est(st.per * 25)}</small></span>${btn('go', t.start, 'go', 'data-v="mock"')}</li>` : ''}</ol>`;
    if (!x.reviews.length && !x.fresh.length && !x.mixed && !x.mock) h += `<p class="note good">${t.allDone}</p>`;
    if (!x.fresh.length && x.next) h += `<p>${btn('open', t.ahead, '', `data-n="${x.next}" data-kind="first"`)}</p>`;
    if (x.done.length) h += `<h2>${t.doneToday}</h2><p class="chips">${x.done.map(n => `<span class="l${level(n)}">${n}</span>`).join('')}</p>`;
    return h;
  },
  subjects() {
    const t = T();
    if (ui.idea) { const s = S(ui.idea); return `${backbar(t, s.recall ? btn('memo', t.recall, '', `data-n="${s.n}"`) : '')}<h1>${s.n}. ${s.title}</h1>${ideas(t, s)}${s.recall ? `<div class="foot">${btn('memo', t.toRecall, 'main', `data-n="${s.n}"`)}</div>` : ''}`; }
    if (ui.guide) { const s = S(ui.guide); return `${backbar(t)}<h1>${s.n}. ${s.title}</h1><article class="guide">${s.full}</article>`; }
    return FAMILIES.map(f => `<section class="fam"><h2>${f[st.lang][0]}</h2><p class="idea">${t.idea}: ${f[st.lang][1]}</p><ol class="list">${f.s.map(n => `<li><span class="n l${level(n)}">${n}</span><span class="t">${S(n).title}<small>${t.st[level(n)]}${due(n) ? ' · ' + t.next(niceDate(due(n))).toLowerCase() : ''}${(st.games[n] || []).length ? ` · ${t.quiz.toLowerCase()} ${(g => g.ok + '/' + g.of)(st.games[n][st.games[n].length - 1])}` : ''}</small></span>${S(n).idea ? btn('idea', t.theIdea, '', `data-n="${n}"`) : ''}${btn('guide', t.openGuide, '', `data-n="${n}"`)}${log(n).length ? btn('solo', t.quiz, '', `data-n="${n}"`) : ''}${btn('open', log(n).length ? t.again : t.learn, 'go', `data-n="${n}" data-kind="${log(n).length ? 'review' : 'first'}"`)}</li>`).join('')}</ol></section>`).join('');
  },
  cards() {
    const t = T(), d = deck(); if (!ui.card) ui.card = d.find(c => c.id !== ui.lastCard) || d[0]; const c = ui.card;
    if (!c) return `<h1>${t.cards}</h1><p class="note">${t.cardsNone}</p>`;
    const k = S(c.n).cards[c.i];
    return `<p class="hint">${t.cardsExtra}</p><p class="eyebrow">${t.subject} ${c.n} · ${t.cardsLeft(d.length)}</p><div class="card"><div class="q">${k.q}</div>${k.t === 'sketch' ? `<p class="hint">${t.draw}</p>` : ''}${ui.shown ? `<div class="a">${k.a}</div><div class="acts">${btn('card', t.didnt, 'bad', 'data-ok=""')}${btn('card', t.knew, 'main', 'data-ok="1"')}</div>` : `<div class="acts">${btn('flip', t.answer, 'main')}</div>`}</div>`;
  },
  mock() {
    const t = T();
    if (st.cur && st.cur.mock) return screens.session();
    const can = PLAN.flat().some(n => log(n).length);
    return `<h1>${t.mock}</h1><p>${can ? t.mockIntro : t.mockNone}</p>${can ? btn('draw', t.mockDraw, 'main') : ''}${st.mocks.length ? `<h2>${t.past}</h2><ul class="past">${st.mocks.slice().reverse().map(m => `<li>${niceDate(m.d)}: ${m.r.map(r => `${r.n} (${r.all}%)`).join(', ')}</li>`).join('')}</ul>` : ''}`;
  },
  settings() {
    const t = T();
    return `<h1>${t.settings}</h1><div class="form"><label>${t.exam}<input type="date" data-set="exam" value="${st.exam}"></label><label>${t.startD}<input type="date" data-set="start" value="${st.start}"></label><label>${t.per}<input type="number" min="1" max="6" data-set="per" value="${st.per}"></label><label>${t.hours}<input type="number" min="1" max="14" step="0.5" data-set="hours" value="${st.hours}"></label></div><h2>${t.data}</h2><p>${t.local}</p><p class="acts">${btn('export', t.exp)}<label class="file">${t.imp}<input type="file" accept="application/json" data-import></label>${btn('reset', t.reset, 'bad')}</p>`;
  },
  play() { const t = T(), g = st.play, mix = g.key === 'mix'; return `${backbar(t, `<b>${mix ? t.mix : String(g.key)[0] === 'i' ? t.recall : t.quiz}</b>`)}${game(t, g, btn('leave', mix ? t.back : t.subjects, 'main'))}`; },
  session() {
    const t = T(), c = st.cur, s = c.n ? S(c.n) : null, i = STEPS.indexOf(c.step), been = trail(c).map(h => h.step);
    const steps = c.mock ? '' : `<ol class="steps">${t.steps.map((x, j) => j !== i && ((j === 0 && !s.idea) || (j === 1 && !s.recall) || (j === 4 && (!s.ladders.length || c.core)) || (j < 5 && c.kind !== 'first')) ? '' : `<li ${j === i ? 'aria-current="step"' : ''} class="${j < i ? 'past' : ''}">${j < i && been.includes(STEPS[j]) ? btn('jump', x, '', `data-v="${STEPS[j]}"`) : x}</li>`).join('')}</ol>`;
    const head = `${backbar(t, btn('quit', t.quit))}${steps}${s && c.step !== 'blank' ? `<p class="eyebrow">${t.subject} ${c.n}</p><h1>${s.title}</h1>` : ''}`;
    return head + flow[c.step](t, c, s);
  },
};
const backbar = (t, right = '') => `<div class="backbar">${btn('back', `<span aria-hidden="true">←</span> ${t.prev}`, 'back')}${right}</div>`; // stays in view while the page scrolls
const item = (t, k) => `${k.k === 'sketch' ? `<b class="sk">${t.sketch}:</b> ` : ''}${k.t}${k.core ? ` <em>${t.core}</em>` : ''}`; // one checklist line
const idea = (t, s, i) => { const x = s.idea[i]; return `<section><div><h3><span class="n">${i + 1}</span><span>${x.t}</span></h3>${x.p.map(p => `<p>${p}</p>`).join('')}<p class="try"><b>${t.tryIt}:</b> ${x.try}</p></div><figure class="viz" data-viz="${s.n}.${i + 1}"></figure></section>`; };
const ideas = (t, s) => `<p class="note">${t.ideaHint}</p><div class="ideas">${s.idea.map((x, i) => (x.h ? `<h2>${x.h}</h2>` : '') + idea(t, s, i)).join('')}</div>`;
const flow = {
  idea: (t, c, s) => `${ideas(t, s)}<div class="foot">${s.recall ? btn('step', c.memo && !c.memo.over ? t.resume : t.toRecall, 'main', 'data-v="recall"') : ''}${btn('step', t.toLesson, s.recall ? '' : 'main', 'data-v="read"')}</div>`,
  recall: (t, c) => game(t, c.memo, btn('step', t.toLesson, 'main', 'data-v="read"')),
  read: (t, c, s) => `<p class="note">${t.readHint}</p><article class="guide">${s.full}</article><div class="foot">${btn('step', c.game ? t.resume : t.toQuiz, 'main', 'data-v="game"')}</div>`,
  game: (t, c, s) => game(t, c.game, s.ladders.length && !c.core ? btn('step', t.toProof, 'main', 'data-v="proof"') : btn('step', t.toBlank, 'main', 'data-v="blank"')),
  proof(t, c, s) {
    const L = s.ladders[c.lad || 0], rung = c.rung || 0, from = rung ? 0 : Math.floor(L.steps.length / 2); ui.ans = ui.ans || {};
    const hidden = (ui.only || L.steps.map((_, j) => j).filter(j => j >= from)), a = ui.ans, cur = hidden.find(j => a[j] === undefined);
    const rows = L.steps.map((x, j) => {
      const isHid = hidden.includes(j), open = !isHid || a[j] !== undefined || ui.peek === j;
      if (isHid && !open && j !== cur) return `<li class="wait"><div class="do">${t.step} ${j + 1}</div><div class="ln"></div></li>`;
      return `<li class="${a[j] === false ? 'missed' : ''} ${j === cur ? 'cur' : ''}"><div class="do">${x.do}</div><div class="ln">${open ? `<div class="tex">${x.tex}</div><p class="why">${x.why}</p>` : ''}${j === cur ? `<div class="acts">${ui.peek === j ? btn('ans', t.miss, 'bad', 'data-ok=""') + btn('ans', t.got, 'main', 'data-ok="1"') : btn('peek', t.show, 'main', `data-j="${j}"`)}</div>` : ''}</div></li>`;
    }).join('');
    const missed = hidden.filter(j => a[j] === false); let foot = '';
    if (cur === undefined) foot = missed.length ? btn('redo', t.redo(missed.length), 'main') : rung === 0 ? btn('rung', t.nextRung, 'main') : (c.lad || 0) < s.ladders.length - 1 ? btn('lad', t.nextProof, 'main') : btn('step', t.toBlank, 'main', 'data-v="blank"');
    return `<div class="two"><div class="given"><h2>${L.title}</h2><p><b>${t.given}.</b> ${L.given}</p><p class="hint">${t.rung[rung]}. ${t.ladderHint}</p></div><ol class="ladder">${rows}</ol></div><div class="foot">${foot}</div>`;
  },
  blank(t, c, s) {
    const list = c.mock ? c.mock.map(n => S(n)) : [s];
    return `<div class="sheet"><div class="clock" id="clock"></div>${list.map(x => `<h1>${x.n}. ${x.title}</h1><p class="ask">${x.ask}</p>`).join('')}<p class="hint">${c.core ? t.coreHint : t.blankHint}<br>${c.core ? '' : t.order}</p><div class="acts">${btn('mark', c.mock ? t.mockMark : t.finished, 'main')}</div></div>`;
  },
  mark: (t, c, s) => `<div class="two mark"><div class="tick"><p class="note">${t.markHint}</p>${s.check.map((k, i) => `<label><input type="checkbox" data-tick="${i}" ${(c.ticks || []).includes(i) ? 'checked' : ''}><span>${item(t, k)}</span></label>`).join('')}<div class="foot">${btn('save', t.save, 'main')}</div></div><article class="guide"><h2>${t.guide}</h2>${s.full}</article></div>`,
  result(t, c, s) {
    const e = c.res, miss = s.check.filter((_, i) => !e.ticks.includes(i)), d = due(c.n), more = c.mock && c.at < c.mock.length - 1;
    return `<div class="score"><div><b>${e.core}%</b>${t.short}</div><div><b>${e.all}%</b>${t.whole}</div></div>${miss.length ? `<h2>${t.missing}</h2><ul class="miss">${miss.map(k => `<li>${item(t, k)}</li>`).join('')}</ul>` : `<p class="note good">${t.nothing}</p>`}<p>${d ? t.next(niceDate(d)) : t.noNext}</p><div class="foot">${!c.mock && s.ladders.length && miss.some(k => k.k === 'proof') ? btn('step', t.fix, '', 'data-v="proof"') : ''}${more ? btn('nextmock', t.nextOne, 'main') : btn('end', t.back, 'main')}</div>`;
  },
};
save();
const render = (keep, y = 0) => { document.documentElement.lang = st.lang; top_(); $('#app').innerHTML = (screens[view] || screens.today)(); $('#app').className = view + (view === 'session' ? ' ' + st.cur.step : ''); if (!keep) scrollTo(0, y); tick(); VIZ.mount($('#app'), st.lang, T().play); };
const tick = () => { const c = $('#clock'); if (!c || !st.cur) return; const s = Math.floor((Date.now() - st.cur.t0) / 1000); c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
setInterval(tick, 1000);
const STEPS = ['idea', 'recall', 'read', 'game', 'proof', 'blank', 'mark', 'result'];
const trail = c => c.hist || (c.hist = !c.step || c.kind !== 'first' ? [] : STEPS.slice(0, STEPS.indexOf(c.step)).filter(v => v === 'idea' ? S(c.n).idea : v === 'recall' ? c.memo : v !== 'proof' || (proof(c.n) && !c.core)).map(step => ({ step }))); // the steps behind the current one; older saved progress has no list yet
const goStep = v => {
  const c = st.cur, h = trail(c); if (c.step) h.push({ step: c.step, lad: c.lad, rung: c.rung, n: c.n, at: c.at, res: c.res, y: scrollY });
  if (c.step === 'blank') c.spent = Date.now() - c.t0; if (c.step === 'result') { c.ticks = []; c.spent = 0; if (v === 'proof') c.saved = []; }
  Object.assign(c, { step: v, lad: 0, rung: 0 }); if (v === 'blank') c.t0 = Date.now() - (c.spent || 0); if (v === 'game' && !c.game) c.game = newGame(c.n, subjectIds(c.n, c.core)); if (v === 'recall' && (!c.memo || c.memo.over)) c.memo = newGame('i' + c.n, recallIds(c.n)); ui = {};
};
const goBack = () => { // one step back, nothing is lost; gives the scroll position there, or null when there is nothing behind
  const c = st.cur, up = ui.y || 0;
  if (view === 'session' && c) {
    ui = {};
    if (c.step === 'proof' && (c.rung || c.lad)) { if (c.rung) c.rung = 0; else { c.lad--; c.rung = 1; } return 0; }
    if (c.step === 'blank') c.spent = Date.now() - c.t0;
    const h = trail(c).pop(); if (!h) { view = c.from || 'today'; return c.fromY || 0; }
    if (c.step === 'result') { c.saved = [...new Set([...(c.saved || []), c.n])]; c.ticks = c.res.ticks.slice(); }
    c.step = h.step; c.lad = h.lad || 0; c.rung = h.rung || 0; if (h.n) { c.n = h.n; c.at = h.at; c.res = h.res; } if (h.step === 'blank') c.t0 = Date.now() - (c.spent || 0);
    return h.y || 0;
  }
  if (view === 'play') { acts.leave(); return 0; }
  if (ui.guide || ui.idea) { ui = {}; return up; }
  if (view === 'today') return null; view = 'today'; ui = {}; return 0;
};

// ---------- actions ----------
const acts = {
  go(d) { view = d.v; ui = {}; if (view === 'mock' && st.cur && st.cur.mock) view = 'session'; },
  lang(d) { st.lang = d.v; return true; },
  open(d) { const n = +d.n; st.cur = { n, kind: d.kind, core: !!d.core, from: view, fromY: scrollY }; goStep(d.kind !== 'first' ? 'blank' : S(n).idea ? 'idea' : 'read'); view = 'session'; },
  resume() { view = 'session'; ui = {}; }, quit() { view = 'today'; ui = {}; }, end() { st.cur = null; view = 'today'; ui = {}; },
  guide(d) { ui = { guide: +d.n, y: scrollY }; }, idea(d) { ui = { idea: +d.n, y: scrollY }; }, back() { const y = goBack(); return y === null ? true : [y]; },
  jump(d) { let y = 0; while (st.cur.step !== d.v && st.cur.hist.length) y = goBack(); return [y]; },
  step(d) { goStep(d.v); },
  solo(d) { st.play = newGame(+d.n, subjectIds(+d.n)); view = 'play'; }, mixed() { if (!st.play || st.play.key !== 'mix' || st.play.d !== today() || st.play.over) st.play = newGame('mix', mixIds()); view = 'play'; },
  leave() { const mix = st.play.key === 'mix'; if (st.play.over || !mix) st.play = null; view = mix ? 'today' : 'subjects'; ui = {}; },
  answer(d) { const a = G().at; if (a.ok !== undefined) return true; a.pick = +d.o; settle(a.pick === 0); return true; },
  pair(d) { const a = G().at, s = +d.s, j = +d.j; a.bad = undefined; if (!a.sel || a.sel[0] === s) { a.sel = [s, j]; return true; } const o = a.sel[1]; a.sel = undefined; if (o === j) { a.got.push(j); if (a.got.length === a.perm.length) settle(a.slips === 0); } else { a.slips++; a.bad = s ? [o, j] : [j, o]; } return true; },
  sort(d) { const a = G().at, j = +d.j; if (quizQ(a.id).p[j][1] !== +d.k) { a.slips++; (a.no = a.no || []).push(j); } a.got.push(j); if (a.got.length === a.perm.length) settle(a.slips === 0); return true; },
  check() { const a = G().at, x = quizQ(a.id), v = VIZ.state[x.id + '?']; settle(Object.entries(x.goal).every(([k, w]) => Array.isArray(w) ? v[k] >= w[0] && v[k] <= w[1] : v[k] === w)); if (!a.ok) Object.entries(x.goal).forEach(([k, w]) => { v[k] = Array.isArray(w) ? (w[0] === VIZ.V[x.id].c.find(c => c.k === k).min ? w[0] : w[1]) : w; }); return true; }, // a wrong setting is replaced by the right one
  again() { ui.again = true; return true; }, memo(d) { st.play = newGame('i' + d.n, recallIds(+d.n)); view = 'play'; ui = {}; },
  place(d) { const a = G().at, x = quizQ(a.id), j = +d.j, early = a.perm.some(i => i < j && !a.got.includes(i) && !x.free.some(p => p[0] === i && p[1] === j)); a.bad = undefined; if (early) { a.slips++; a.bad = j; } else { a.got.push(j); if (a.got.length === a.perm.length) settle(a.slips <= 1); } return true; },
  nextq() { ui = {}; const g = G(), id = g.queue.shift(); if (!g.at.ok) g.queue.push(id); if (g.queue.length) g.at = deal(g.queue[0]); else { g.over = true; g.at = null; (st.games[g.key] = st.games[g.key] || []).push({ d: today(), ok: g.all - g.miss.length, of: g.all, run: g.best }); } },
  peek(d) { ui.peek = +d.j; return true; }, ans(d) { ui.ans[ui.peek] = !!d.ok; ui.peek = undefined; return true; },
  redo() { ui = { only: Object.keys(ui.ans).filter(j => ui.ans[j] === false).map(Number) }; return true; },
  rung() { st.cur.rung = 1; ui = {}; }, lad() { st.cur.lad++; st.cur.rung = 0; ui = {}; },
  draw() { const pool = PLAN.flat().filter(n => log(n).length), a = []; while (pool.length && a.length < st.per) a.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); st.cur = { mock: a, at: 0, kind: 'mock', r: [] }; goStep('blank'); view = 'session'; },
  mark() { if (st.cur.mock) st.cur.n = st.cur.mock[st.cur.at]; const m = Math.round((Date.now() - st.cur.t0) / 6e4); st.cur.min = m; st.cur.ticks = st.cur.ticks || []; goStep('mark'); },
  save() {
    const c = st.cur, s = S(c.n), has = i => c.ticks.includes(i), pct = a => Math.round(100 * a.filter(has).length / a.length), idx = s.check.map((_, i) => i);
    const res = { core: pct(idx.filter(i => s.check[i].core)), all: pct(idx), ticks: c.ticks.slice() };
    const l = st.subj[c.n] = log(c.n); c.saved = c.saved || []; if (c.saved.includes(c.n)) l.pop(); else c.saved.push(c.n); // marked again after Back: replaces the first result
    l.push({ d: today(), kind: c.kind, core: res.core, all: res.all, min: c.min });
    goStep('result'); c.res = res;
    if (c.mock) { c.r[c.at] = { n: c.n, core: res.core, all: res.all }; if (c.r.length === c.mock.length) { if (c.logged) st.mocks.pop(); st.mocks.push({ d: today(), r: c.r }); c.logged = true; } }
  },
  nextmock() { const c = st.cur; goStep('mark'); c.at++; c.n = c.mock[c.at]; },
  flip() { ui.shown = true; return true; },
  card(d) { st.cards[ui.card.id] = { d: today(), ok: !!d.ok }; ui = { lastCard: ui.card.id }; },
  export() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: 'application/json' })); a.download = `som-trainer-${today()}.json`; a.click(); },
  reset() { if (confirm(T().resetQ)) { const l = st.lang; st = blank(); st.lang = l; view = 'today'; } },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const a = where(), keep = acts[b.dataset.act](b.dataset), y = Array.isArray(keep) ? keep[0] : 0; save(); render(keep === true, y); if (!['back', 'jump'].includes(b.dataset.act) && where() !== a) try { history.pushState({ k: ++depth }, ''); } catch (e) { /* not from this file */ } });
// the back button of the browser or the phone also goes one step back in the trainer, and leaves it only from the first screen
const where = () => JSON.stringify([view, ui.guide, ui.idea, view === 'session' && st.cur ? [st.cur.step, st.cur.lad, st.cur.rung, st.cur.at] : 0]); let depth = (history.state && history.state.k) || 0; history.scrollRestoration = 'manual';
addEventListener('popstate', e => { const k = (e.state && e.state.k) || 0, on = k > depth; depth = k; if (on) return; const y = goBack(); if (y === null) { history.go(-k - 1); return; } save(); render(false, y); });
document.addEventListener('change', e => {
  const x = e.target;
  if (x.dataset.tick) { const i = +x.dataset.tick, k = st.cur.ticks; x.checked ? k.push(i) : k.splice(k.indexOf(i), 1); save(); }
  if (x.dataset.set && x.value) { const k = x.dataset.set, v = x.type === 'number' ? Math.min(+x.max, Math.max(+x.min, +x.value)) : x.value; st[k] = v; if (diff(st.start, st.exam) < 1) st.exam = plus(st.start, 1); save(); render(true); }
  if ('import' in x.dataset && x.files[0]) x.files[0].text().then(s => { const d = JSON.parse(s); if (d.v !== 1 || !d.subj) throw 0; st = Object.assign(blank(), d); save(); render(); }).catch(() => alert(T().badFile));
});
document.addEventListener('keydown', e => { if (e.target.matches('input,button') || e.ctrlKey || e.metaKey) return; const o = $(`[data-key="${e.key.replace(/\W/g, '')}"]`); if (o) { o.click(); return; } const b = e.key === ' ' || e.key === 'Enter' ? $('.acts .main') : null; if (b && (view === 'cards' || view === 'play' || (view === 'session' && ['proof', 'game', 'recall'].includes(st.cur.step)))) { e.preventDefault(); b.click(); } });
render();
