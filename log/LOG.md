# Change log

Newest first. Every shipped change gets an entry and a version (see [docs/RULES.md](../docs/RULES.md)).
Each version is tagged `vX.Y.Z` in git and published as a GitHub release.

## 2.4.3 – 2026-12-23

Közösség és egyén whole exam ("Vizsga"; the similarity check of the source file found 0 open hits).

- **Question bank:** 464 new own questions (331 feleletvalasztos, 65 relacio, 51 rovid-valasz, 17 kifejtos) and 174 glossary
  terms. Site chapter 1 stays the nonverbal chapter of the 2. ZH (plus 2 new kifejtos, `ke2-1-053`/`054`); note chapters 1–6
  are site chapters 2–7 (`ke-2-…` to `ke-7-…`), note chapters 8–12 keep their numbers (`ke2-8-…` to `ke2-12-…`).
- **Exam:** "Vizsga", 12 chapters, mock 50 min / 100 p: 32 feleletvalasztos, 8 relacio, 1 kifejtos (points and type split
  are estimates). No date yet.
- **Code:** an exam with `renumber: true` numbers chapters and sections in its own order, so they match its note.

## 2.4.2 – 2026-12-08

Marketing 3. ZH (practice set for the ZH of 2026-12-09; the similarity check of the source file found no open hits, there is no original ZH item).

- **Question bank:** 173 own questions in chapters 6–12 (ids `mk-6-…` to `mk-12-…`; the 3. ZH note's chapters 1–7, shifted by
  five so they do not collide with chapters 1–5 of the 2. ZH, so `section` reads 6.x–12.x and `source` keeps the note's own
  numbers): 63 igaz-hamis, 71 feleletvalasztos (5 options, as on the real ZH), 20 parositas, 19 kifejtos (points = the
  estimated scoring guide's sum, 10 each); 57 glossary terms (sections shifted the same way). `mk-10-002` carries
  `derivedKey: true` (its key generalises the note's 3 × 3 figure to m × n); the owner approved the upload.
- **Exam:** the 3. ZH card is active (chapters 6–12, 2026-12-09); mock 20 min, 17 questions: igaz-hamis 8 (5 p, the "8–5 rule"),
  feleletvalasztos 5, parositas 2, kifejtos 2. The point split of the real ZH is unknown, so the mock scoring is an estimate.
- **Checks:** `check-data` now accepts 2–5 options in a multiple-choice question.

## 2.4.1 – 2026-12-06

Közgazdaságtan 2. ZH (practice set for the ZH of 2026-12-07; the similarity check of the source file found 0 open hits).

- **Question bank:** 58 own questions in chapters 7–11 (ids `kg2-7-…` to `kg2-11-…`; the note's chapters 1–5, shifted by
  six so they do not collide with the hidden 1. ZH chapters 1–6, so the `section` field reads 7.x–11.x, the `source`
  text keeps the note's own numbers): 31 igaz-hamis, 7 feleletvalasztos, 8 abra, 12 szamolas (chapter 11, `zhType`,
  6 p each); 14 glossary terms. Typed calculation answers: `round` fields also accept values within 0.001 of the exact one.
- **Figures:** 7 new own SVGs (`src/figures/kg2.jsx`) plus area-fill classes in `styles.css`.
- **Exam:** the 2. ZH card is active (chapters 11, 7–10; 1. ZH stays inactive and hidden); mock 20 min, 50 p: 24
  igaz-hamis (18 p, derived: the lecturer did not state it), 5 feleletvalasztos (10 p), 5 abra (10 p), 2 szamolas (12 p).

## 2.4.0 – 2026-12-01

Menedzsment 3. ZH (owner approved the upload and the three features, 2026-12-01).

- **Question bank:** 198 own questions (chapters 6–12, ids `mn-6-…` to `mn-12-…`): 82 igaz-hamis, 76 feleletvalasztos,
  15 tobbszoros, 19 parositas, 6 kifejtos (Deal–Kennedy cases), plus 58 glossary terms. Similarity check against the
  prep deck, the 2. ZH originals and the Moodle items: no hit in the new section. One question text was reworded so
  `check-data` sees no duplicate (`mn-7-030`).
- **Matching with extra answers:** optional `extra` on `parositas`; the unpaired answers are mixed among the options.
  The README rule "no matching questions" is replaced (matching is allowed where the ZH has it).
- **Mock scoring:** `multiScoring: "deduct"` for többszörös (wrong tick or missed true statement loses one share,
  floor 0); matching scores per pair; kifejtős uses the "(N p)" weights; igaz-hamis gets its share of the part's points.
  The result card and the review show fractional points and points per question.
- **Mock draw:** `mix` entries can filter by chapter, weight chapters, require a pair count and share points;
  `ordered` keeps the exam's parts in order; a short chapter is topped up from the rest. 3. ZH mock: 25 min, 33 p.
- `check-data` validates `extra` and draws every active mock 30 times (count and total points).

## 2.3.1 – 2026-11-01

- Matematika 2. ZH mock (owner's request): draws one task from each ZH-type chapter 24–30 (last year's real ZH,
  7 tasks, 33 points) instead of chapters 1–8 (56 points). 20 minutes (owner: the real ZH is about 20 minutes).

## 2.3.0 – 2026-11-01

Matematika ZH-type tasks (owner's request): he added last year's real 2. ZH (7 tasks, 33 points) as screenshots.

- 35 own tasks, 5 per type, own wording and numbers (the original tasks are not on the site): vectors' linear
  dependence 3 p, digit code with even/odd digits 6 p, smallest eigenvalue 4 p, cost/profit/maximum profit 7 p,
  several dice 5 p, compound interest value and years 4 p, eigenvector for a given eigenvalue 4 p. Chapters 24–30,
  generated and checked by `Subjects\Matematika\Matematika 2.ZH\gyakorlo_feladatok_zh.py`.
- New optional field `zhType: true`: "ZH típus" badge on the task card (`QuestionCard.jsx`), these tasks come first in
  Gyakorlás (`Practice.jsx`, each group shuffled), their chapters are listed first; `check-data` validates the field.
- The 2. ZH mock is unchanged (chapters 1–8; changed in 2.3.1). The planned 2.3.0–2.5.0 features move to 2.4.0–2.6.0.

## 2.2.1 – 2026-10-31

Question-bank backfill (owner's request): the existing questions got the optional 2.2.0 fields, written by the
gyakorlo agent from each subject's note (only what the note supports; no other field changed).

- `why` ("Miért rossz?") on multiple-choice and figure questions: Közgazdaságtan 111 (checked against the note and
  the figures by the course agent; 32 reasons rewritten), Menedzsment 79, Marketing 41, Számvitel 40,
  Közösség és egyén 16.
- `solutions` (other methods) on calculation tasks: Matematika 65 (13 task types; the other 10 types have one method
  in the note), Számvitel 13 (ÁFA, VAT payment by added value, FIFO from the closing stock). Every number was
  recalculated by a script against the answer fields.

## 2.2.0 – 2026-10-31

The first part of the "Later" ideas in `ideas.md` (owner: "Later mehet"), the ones that need no server.

- **ZH result card:** the mock ZH result is a card (subject, date, ring, score) with "Eredmény megosztása": the score
  and per-chapter lines as text through the share sheet, or copied where there is none. No answers, no names.
- **Rewards:** confetti after every 5 right answers in a row (`Confetti.jsx`, CSS only). Weekly goal in the "Ma"
  panel: answers on 5 different days of the week (`weekDays()`, `WEEK_GOAL` in `quiz.js`; the `streak` record keeps
  the last 7 days; test in `quiz.test.mjs`); "Heti célod kész" when reached.
- **Fókusz mód** (`Focus.jsx`): hides the menu, footer and legal banner (`html.focus`), remembered in `focus`; shows
  the time spent in practice. Also in the mock ZH (its countdown stays).
- **Install and ZH reminder card** (`InstallCard.jsx`) on Home: install steps per platform, the browser's install
  prompt where offered, and a notification permission button. With permission, the day before and on the day of the
  next ZH a notification comes when the site is opened. Real background push needs a server (VAPID keys, a scheduled
  sender) and waits for the server ideas.
- **Data fields for the agents:** `why` (per wrong option, "Miért rossz?") and `solutions` (other methods next to
  the easiest `steps`) are optional; `check-data` validates them. The bank does not have them yet: the question
  agents add them from the notes with the next uploads.
- Checked with Playwright at 360 and 1280 px in both themes (with temporary test data for `why` and `solutions`):
  confetti, Fókusz mód, "Miért rossz?", other solutions, share text, weekly goal and install card; no horizontal
  scroll, no page errors.

## 2.1.0 – 2026-10-31

The redesign the owner approved on 2026-10-31 ("Fix first" and "Upgrades" in `ideas.md`).

- **First visit:** the legal banner is one line ("Kizárólag saját felhasználásra – nem terjeszthető.", "Részletek"
  opens the full text, which stays verbatim in every footer). The sign-in dialog no longer opens on arrival, only
  after the first answer of a visit (1.5 s later, so the feedback can be read first).
- **Home:** a "Következő ZH" card (nearest active ZH with questions; the student's Ütemterv date wins) replaces the
  old Közgazdaságtan button, which led to an empty page. New "Ma" panel: today's Ütemterv chapters, Ismétlés due per
  ZH and a daily streak (`streak` in localStorage, set by every answer; device only, not synced). The bento follows
  the next ZH; totals count every active subject.
- **Menu:** only active subjects; inactive ones go into a "Hamarosan" dropdown.
- **Per subject:** own aurora colour (`[data-subject]`, mixed per theme so text tokens stay AA) and own line figure
  (`SubjectArt.jsx`) on the hub hero, the ZH card and the home hero.
- **Subject page:** the modes are an even grid (3 / 2 / 1 columns, the last card fills its row), each with a data
  line: progress bar, wrong count, due today, flashcards known, best Párosító time, days to the ZH.
- **Practice on phones:** the check/next button is sticky at the bottom; in practice views the footer starts below
  the screen.
- **Ütemterv:** days fold (today open), ticked days fade and keep their chapters (`done[date]` is now the list of
  chapters; an old `true` still counts). `schedule()` in `plan.js` spreads the material not yet done from today (or
  tomorrow once today is ticked) to the ZH, so getting ahead or behind re-plans by itself; "Újratervezés mától" is
  gone. Tests in `plan.test.mjs` and `quiz.test.mjs` (streak).
- Checked with Playwright at 360 and 1280 px in both themes: no horizontal scroll, no page errors; ticking a day and
  the sign-in prompt after an answer were clicked through.

## 2.0.4 – 2026-10-31

- **2. ZH question banks:** Menedzsment (126 questions, 32 glossary terms), Számvitel (166; `szv-4-002` is left out, it was a Moodle practice item word for word), Marketing (117, 39 terms),
  Közösség és egyén (52, 14 terms) go live, each subject with a 2. ZH exam card (dates from the owner's calendar:
  Menedzsment 2026-11-11, Számvitel 2026-11-16, Marketing 2026-11-09, Közösség és egyén 2026-11-25) and a mock ZH mix
  (`mock.mix`). Matematika gets 75 more tasks in chapters 9-23 (15 new task types; the first 40 tasks were already
  there), date 2026-11-04; Közgazdaságtan 2. ZH only gets its date (2026-12-07). All questions are our own wording.
- **Code:** `mock.chapters` limits a task-type mock to some chapters (Matematika keeps its 8-task mock);
  `check-data` accepts a digit in the id prefix (`ke2-1-001`); typed text fields keep `+` and `-`, so `Eszk+ Erd-`
  differs from `Eszk- Erd-`; question text keeps its line breaks; calculation fields with long labels (Számvitel
  accounts) show the label above the input.
- **Fix:** a ZH with `mock.mix` no longer shows "típusonként undefined feladat" on the subject page and the exam
  card (`Subject.jsx`, `Hub.jsx` treat only `mock.perChapter` as a calculation mock). SPEC.md and README describe the
  115 Matematika tasks and `mock.chapters`.
- **Not checked in a browser:** the UI at 360 and 1280 px (light and dark) still has to be looked at.
- Merged by hand on 2026-10-31 after the upload stopped on a git conflict with 2.0.2/2.0.3; renumbered from 2.1.0
  to 2.0.4, because 2.1.0 stays the redesign.
## 2.0.3 – 2026-10-30

- **Mandatory feedback (Visszajelzés):** every 3 days counted from registration, the first time the site is opened in
  the new period a dialog asks for a 1–5 rating and a short text ("A válaszadás kötelező"); it cannot be closed until
  it is sent. Signed-out visitors get the same per device, counted from the device's first visit (random device id
  in localStorage). Admins are not asked. A failed send (server problem) offers "tovább", so nobody is locked out.
  New table `feedback` with row-level security in `supabase/feedback.sql` (anyone sends only as themselves, rate
  limited; only the admin reads all). Admin shows them in a "Visszajelzések" tab next to "Kérdések". The privacy
  notice lists the feedback. Requested by the owner. Kept as a patch so 2.1.0 stays the redesign.

## 2.0.2 – 2026-10-29

- **ZH dates:** every upcoming ZH has its `date` in `subjects.json`, taken from the owner's Google Calendar ("ZH – …"
  events) and checked against his ZH list: Matematika 2. ZH 11-04, 3. ZH 11-23; Marketing 11-09, 12-09; Menedzsment
  11-11, 12-02; Számvitel 11-16, 12-14; Közösség és egyén 11-25; Közgazdaságtan 2. ZH 12-07. The calendar has no
  times, so only dates. The not-yet-open subjects get their exams too, so opening one only means `active: true`. The
  "Hamarosan" ZH cards show the countdown.
- **Ütemterv start day:** the ZH date is prefilled from `subjects.json` and the student picks the day they start
  studying ("Ekkor kezdek tanulni", default today); the plan runs from that day to the ZH. Changing the ZH date keeps
  the start day. Requested by the owner. Kept as a patch so 2.1.0 stays the redesign.

## 2.0.1 – 2026-10-29

- **Written ZHs disappear:** the subject page showed the Közgazdaságtan 1. ZH as "Hamarosan. Az anyaga később kerül
  fel." although it was written on 2026-10-21. An inactive exam whose `date` has passed is now hidden; an inactive
  exam without a past date (an upcoming ZH) still shows "Hamarosan". Requested by the owner.

## 2.0.0 – 2026-10-29

- **Version 2:** the site is now fed by the owner's daily automation. New Moodle material goes into the exam notes, the
  practice questions for the current ZH are written from them and land here (and on the ZH's tab) without manual
  work; the notes go to the Drive folder. The automation itself lives outside this repository (`D:\Claude\School`).
  Students only see one short line about it on the Újdonságok page (owner's rule).
- **History rewritten:** the repository's earlier history contained the Moodle practice questions word for word
  (removed in 1.13.0). On the owner's request the history was replaced by a single commit at 2.0.0 and the old version
  tags and releases were deleted, so those questions are no longer in any public version. Earlier changes are still
  described in this log.
- **Next:** 2.1.0 is a full redesign of the site (see `ideas.md`).

## 1.13.0 – 2026-10-29

- **Közgazdaságtan 1. ZH off the site:** the ZH was written on 2026-10-21, so its exam card is inactive
  (`zh1.active: false`); the 2. ZH questions will come with the new material. Requested by the owner.
- **No Moodle items word for word:** the 39 practice-ZH questions copied from Moodle (`official: true`) are removed,
  because the owner could be penalised for publishing them. RULES.md now forbids it; similar questions are written
  from the note instead. The home page shows the number of subjects instead of the official-question count, and the
  exam cards no longer mention it.

## 1.12.0 – 2026-10-28

- **New question types** for the ZHs of Menedzsment, Marketing, Közösség és egyén and Számvitel (the owner asked to
  extend the site before their banks go up): `tobbszoros` (tick every true statement; the mock ZH gives a share of the
  points per statement, as the Menedzsment ZH does), `relacio` (two statements joined by "MERT", fixed answers A–E,
  as the Közösség és egyén practice questions), `kifejtos` (write the answer, then tick which points of the model
  answer it contains; the mock ZH gives the ticked share, rounded down to half points), and `accept: "text"` fields in
  `szamolas` tasks for Számvitel account names (the account number counts too via `alts`). Kakukktojás and
  esettörténet use the existing `feleletvalasztos` and `rovid-valasz` types.
- **Mock ZH mix per exam:** `mock.mix` in `subjects.json` sets the number of questions per type and the minutes;
  the mock ZH scores with the new `score()` (partial points only for többszörös and kifejtős).
- **Fix:** changing the filters in the URL (back/forward between two practice links) now starts a fresh round
  instead of showing the previous answered card.
- `check-data` validates the new types; ids may have two-digit chapter numbers. Self-checks cover every new type.
- **Workflow:** the laptop copy is now a git clone (RULES.md step 5).

## 1.11.0 – 2026-10-27

- **Levezetés for every Matematika task:** each of the 40 tasks now shows a numbered step-by-step derivation in the
  simplest form, with the note's methods (szita formula, tree diagram, compound interest with logarithm, variation)
  and section references; every number was recomputed by a script against the answer key. Where the note doesn't
  cover a topic (vectors, expected value and standard deviation) the method line says so. Shown in practice and in
  the mock ZH review. Requested by the owner so every solution can be understood.
- **Rule:** RULES.md (Matematika) and the owner's exam-note prompt now require a derivation for every practice task.

## 1.10.0 – 2026-10-27

- **Matematika 2. ZH:** the Matematika tab is open. 40 practice tasks from the owner's `gyakorlo_feladatok.md` (8 task
  types of the practice ZH × 5 own variants; the original ZH tasks are not on the site) as a new `szamolas` type:
  Moodle-style cards with points, grey number fields, a tick or cross per field and the solution, no partial credit.
  Decimal comma or point, fractions where allowed, whole numbers exact. Practice by task type, Rontott, Ismétlés,
  Ütemterv, and a 60-minute mock ZH with one task per type (56 points). No flashcards (no glossary). Requested by the
  owner.
- **Rule:** RULES.md has a Matematika section on which task types the bank has and how answers are checked.
- `check-data` accepts any subject id prefix, checks every calculation field against its own answer and only needs a
  glossary when a subject has one.

## 1.9.0 – 2026-10-21

- **Typed definitions:** new "Leírom a definíciót" mode on the flashcards. The student writes the definition in
  their own words; every glossary term now has a key-concept list (`concepts` in `glossary.json`, the interchangeable
  wordings that count), and the check shows which concepts are there and which are missing, plus the note's
  definition. "Okos ellenőrzés" adds a small multilingual sentence model (Hungarian included, ~120 MB, loaded from
  Hugging Face into the browser only when turned on) that scores how close the meaning is. The student still decides
  "Tudtam / Nem tudtam". `check-data` requires concepts and that each term's own definition passes them. Requested
  by the owner so long definitions in other words can be checked.
- **ideas.md:** server-based AI on our own machine, with a hardware estimate for 200 simultaneous checks within 1
  second and a store of already judged answers.

## 1.8.0 – 2026-10-21

- **Other wording accepted:** typed short answers now match with Hungarian endings ("mikroökonómiát"), any word
  order, articles ignored and one typo, but never with a different term ("makroökonómia", "határtermék-bevétel"). If
  the check still says wrong, the student can press "Más szavakkal, de ugyanezt írtam" in practice to count it as
  right. Requested by the owner so right answers in other words count.
- **Rule:** RULES.md now describes the ZH question-bank workflow for every subject (start from the uploaded practice
  ZH, cover the whole material in its style, keep only ZH-like questions), so it is applied without asking.

## 1.7.0 – 2026-10-21

- **Only ZH-like questions:** every question was compared with the practice ZH and the lecturer's ZH description; 54
  that didn't resemble ZH items were removed (all 14 matching questions, source trivia such as author names and
  "a könyv szerint" meta questions, giveaways and near-duplicates). 368 questions remain; no practice-ZH question was
  removed. Note section 1.3 now has no question. Requested by the owner.
- Question-type chips with no questions are hidden on the ZH page.

## 1.6.0 – 2026-10-20

- **ZH-style questions:** 128 new hard questions (`difficulty: 3`), 422 in total, modelled on the practice ZH and the
  lecturer's ZH description: tricky true/false statements, 4-option multiple choice with close distractors, 1–2 word
  technical terms, case examples and numeric comparative-advantage and cost-minimisation questions. 37 are figure
  questions, with 21 new own SVG figures of the book summary's diagrams (`src/figures/zh12.jsx`, `zh34.jsx`,
  `zh56.jsx`). Only from the note and the textbook; footnotes left out. Requested by the owner because the ZH asks for
  precise understanding.
- **Csak ZH-szintű filter** on the 1. ZH page (real practice-ZH questions plus the hard ones).
- **ZH-szimuláció:** draws ZH-level questions only, with 5 figure questions instead of 1 (13 true/false, 4 multiple
  choice, 3 short answer), because the lecturer said there will be many figure questions.
- `check-data` now finds figure ids in every file of `src/figures/`.

## 1.5.2 – 2026-10-19

- **Explanations checked:** all 294 explanations compared one by one with the note and the matching textbook pages
  (owner's request). Six fixed: kg-1-001 (secondary drives do serve the primary ones), kg-2-038 and kg-2-044 (a higher
  indifference curve does not always hold more of both goods), kg-3-009 and kg-4-014 (wording), kg-5-010 (the real
  cost of turning up the heating is what the gas money could buy elsewhere). No answer key conflicts with the sources.

## 1.5.1 – 2026-10-19

- **Explanations:** rewrote 270 of 294 question explanations so they say in plain words why the answer is right (for
  a false statement, what is true instead), define the terms they use, and drop remarks like "A könyv szerint igaz".
  Only from the note and the textbook; answer keys unchanged. Requested by the owner.

## 1.5.0 – 2026-10-19

- **Ismétlés:** new mode on the 1. ZH page. A missed question comes back 1 day later, then after 3 and 7 days if
  answered right on its due day; a miss starts it over. The card shows how many are due today. The schedule is the new
  `review` progress key, synced to the account and cleared by "Haladás törlése".
- **Párosító:** new timed game: 6 glossary terms and their definitions, shuffled; a wrong pair costs 1 second; the best
  time per ZH is kept (`match` key, synced).
- Progress keys now live in one list (`PROGRESS` in `storage.js`) used by sync and by "Haladás törlése".

## 1.4.0 – 2026-10-19

- **Hibás a kérdés?:** after every answer in practice, a button sends a bug-report ticket naming the question (id and
  text) with an optional comment, so wrong questions reach the owner directly. Signed-in students only.
- **ZH countdown:** the home page and the 1. ZH card show the days left until the ZH (2026-10-21, or the student's own
  Ütemterv date). `subjects.json` exams take an optional `date`.
- **Gyenge pontok:** the 1. ZH page lists the chapters by share of right answers, worst first, each with a link to
  practise that chapter. Ideas picked by the owner from the idea list.

## 1.3.0 – 2026-10-19

- **Ticket replies:** under every ticket the admin and the student can write back and forth, on the Admin page and on
  the student's Segítség kérése page. The server records who wrote each reply; a student's reply reopens a ticket
  marked done; at most 20 replies per account per hour. Database: new `supabase/ticket-replies.sql` (run once; it
  never deletes data). Requested by the owner so he can answer students directly.
- **Header:** the signed-in Neptun code shows as an icon below 1360 px, and the current subject link never gets cut
  off, so the header fits with the Admin and Segítség kérése buttons.
- **Újdonságok:** shortened to one short line per version, only the notable changes (owner's request); the rule is in
  RULES.md.

## 1.2.1 – 2026-10-19

- **1. ZH card diagram:** the old decoration (two loose curves, budget line only visible on hover) looked broken.
  It is now a to-scale consumer optimum: axes, budget line, three indifference curves with the middle one tangent
  to the budget line, guide lines and the optimum point.
- **Segítség kérése:** the ticket button in the header now has the text "Segítség kérése" (icon-only below 1240 px,
  in the menu on phones); the page title matches.
- **Header:** the subject menu switches to the hamburger menu below 1120 px, so the header never overflows.

## 1.2.0 – 2026-10-19

- **Újdonságok page** (`#/ujdonsagok`, footer and menu link): a short, Hungarian changelog for students, from
  `src/data/changelog.json`. Requested so students see what's new.
- **Kérdés tab** (`#/kerdes`, header icon, menu link): signed-in students send a question, request or bug report
  (up to 2000 characters, 5 per hour) and see their own tickets' status. Signed-out visitors are sent to sign in.
- **Admin:** new "Kérdések" list with the sender's Neptun code and e-mail, a "Megoldva" toggle, and an open-tickets
  count. Database: new `supabase/tickets.sql` (run once; it never deletes data), with row-level security so students
  only see their own tickets.
- **Header:** Admin and Kérdés are icon buttons; on phones they move into the menu.
- **Privacy notice:** lists the tickets among the stored data.
- **Safety:** `schema.sql` now warns that re-running it deletes all profiles.
- **graphify:** knowledge graph of the code in `graphify-out/` (GRAPH_REPORT.md, graph.html, graph.json).

## 1.1.0 – 2026-10-19

- **Sign-in prompt:** every time a signed-out visitor opens the site, a pop-up asks them to sign in. It says that
  progress is then saved on every device, and that Drive access must be requested with the e-mail they register with.
  It shows once per visit (not on every page change) and not on the account, admin and privacy pages.
  Requested by the owner so more students register before asking for Drive access.
- **Bejelentkezve maradok:** a checkbox (on by default) at sign-in, sign-up and Google sign-in. Checked keeps the
  session on the device; unchecked ends it when the browser closes.
- **Rules:** RULES.md now says to always use the installed plugins (agent-skills, frontend-design, webapp-testing,
  ponytail, graphify).

## 1.0.0 – 2026-10-19

First saved version: everything built so far.

- **Practice:** Közgazdaságtan 1. ZH with 294 questions in five types, 23 own SVG figures and 74 glossary flashcards.
  Modes: Gyakorlás (filter by chapter and type, explanation and source after every answer), Rontott kérdéseim,
  20-minute ZH-szimuláció in the real ZH mix, Flashcardok.
- **Ütemterv:** splits the chapters over the days until the ZH by question count; the last day is review.
- **Accounts (Supabase):** sign-up with Neptun code, password and the student's own non-ELTE e-mail, or Google sign-in.
  One e-mail per Neptun code. Self-service password reset. Progress syncs across devices.
  The Drive link asks for sign-in first, so the owner can match Drive access requests to Neptun codes.
- **Admin tab:** only for admins; lists every account's Neptun code, e-mail, sign-in method, activity,
  Drive clicks and progress.
- **Privacy notice** (#/adatkezeles) explaining why the data is collected and how to delete an account.
- **Design:** "Aurora" look with the live optimum curve in the hero; pointer light, tilt and ripple on every panel and
  button; pages float in on navigation; animations always on.
- **Platform:** installable PWA that works offline and reloads itself after a deploy; light and dark theme;
  footer shows the live version.

Development history before 1.0.0 (commits on `main`):

| Commit | Change |
|---|---|
| adb5b78 | Admin tab in the header for admins only |
| 36f2797 | Accounts on; real non-ELTE e-mail per Neptun code, self-service password reset |
| f760e44 | Accounts: Neptun or Google sign-in, progress sync, admin view |
| 68edb59 | Study plan (Ütemterv) per ZH |
| 489bc94 | Animate regardless of the reduced-motion setting |
| 49bb699 | Deployed version in the footer |
| 2e2d130 | Auto-reload when a new deploy's service worker takes over |
| 638f052 | Animated hero diagram, pages float in on navigation |
| 6e454b0 | Stage 4: interaction layer, animated counters, README |
| 2f24d7c | Stage 3: question bank, glossary and figures |
| 60e69e8 | Közgazdaságtan practice grouped under a 1. ZH card |
| 0026598 | Stage 2: app skeleton, four practice modes, PWA, Pages deploy |
| 0115f93 | Stage 1: spec, coverage plan and task plan |
