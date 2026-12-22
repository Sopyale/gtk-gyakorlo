# Tasks

Every change the owner asks for is added here as a new task before work starts, and ticked off when it ships
(see [RULES.md](RULES.md)). Newest at the bottom.

## Done before 1.0.0

- [x] Stage 1: analysis, coverage plan, spec
- [x] Stage 2: design (direction A "Aurora" + live hero curve), skeleton, four practice modes, PWA, Pages deploy
- [x] Stage 3: 294 questions, 74 glossary terms, 23 SVG figures, `check-data`
- [x] Stage 4: interaction layer on every panel and button, Lighthouse ≥ 90, README
- [x] Animate the hero diagram (dot drops onto the optimum); pages float in on navigation
- [x] Make new deploys show up without a manual cache clear; show the version in the footer
- [x] Always animate, ignoring the reduced-motion setting
- [x] Ütemterv (study plan) for the ZH
- [x] Accounts: Neptun code + password + own non-ELTE e-mail, or Google sign-in; one e-mail per Neptun code;
      self-service password reset; progress sync; privacy notice
- [x] Admin tab, visible to admins only, listing every account

## 1.0.0

- [x] Save the current site as version 1.0.0 (git tag and GitHub release)
- [x] Add `log/LOG.md` with every change, and version every future change
- [x] Write the project rules to `docs/RULES.md` (English `.md` files, tasks first, keep SPEC/README/log current)
- [x] Bring SPEC.md and README.md up to date (accounts, admin, Ütemterv); README in English

## 1.1.0

- [x] Ask signed-out visitors to sign in on every visit (pop-up): progress is saved on every device, and Drive access
      must be requested with the e-mail used to register
- [x] "Bejelentkezve maradok" (stay signed in) checkbox at sign-in and sign-up
- [x] Add the rule to always use the installed plugins (agent-skills, frontend-design, webapp-testing, ponytail,
      graphify) to RULES.md

## 1.2.0

- [x] Build a graphify knowledge graph of the code (`graphify-out/`)
- [x] Short changelog page for students (Újdonságok, `#/ujdonsagok`)
- [x] Ticket tab (Kérdés, `#/kerdes`): signed-in students send a question, request or bug report; only the admin sees
      them, in the Admin page, and can mark them done

## 1.2.1

- [x] Redraw the 1. ZH card's diagram properly (axes, budget line, tangent indifference curve, optimum)
- [x] Label the ticket button "Segítség kérése" instead of an icon only

## 1.3.0

- [x] Ticket replies: the admin answers a ticket and the student can answer back (`supabase/ticket-replies.sql`)
- [x] Shorten the Újdonságok page to the notable changes only

## 1.4.0

- [x] "Hibás kérdés" button after every answer: sends a bug-report ticket with the question id and an optional comment
- [x] Countdown to the ZH on the home page and the 1. ZH card
- [x] Weak spots: error rate per chapter on the subject page, with a button to practise that chapter

## 1.5.0

- [x] Ismétlés (spaced repetition): missed questions come back after 1, 3 and 7 days; synced across devices
- [x] Párosító (timed matching game): match about 6 terms to their definitions from the glossary, best time saved

## 1.5.1

- [x] Clear, understandable explanations for every question: rewrite short or vague explanations using only the note
      and the textbook

## 1.5.2

- [x] Check every explanation one by one against the note and the textbook; rewrite only the ones that are wrong
      or clearly odd

## 1.6.0

- [x] ZH-style questions: add harder questions modelled on the practice ZH and the lecturer's ZH description (true/false
      traps, 4-option multiple choice, 1–2 word technical-term answers, many figure questions on the book summary's
      figures, case examples), only from the note and the textbook
- [x] "ZH-szint" filter on the ZH page, and the mock ZH prefers ZH-level questions

## 1.7.0

- [x] Keep only questions that resemble the real ZH questions (true/false, 4-option multiple choice, 1–2 word
      technical terms, figure questions); remove the rest, including the matching-type questions

## 1.8.0

- [x] Write the ZH question-bank workflow into RULES.md so it is applied to every subject automatically
- [x] Accept right short answers written in other words: endings, word order and small typos, plus a
      "Más szavakkal, de ugyanezt írtam" button in practice

## 1.9.0

- [x] Check typed definitions in other words: a key-concept list per glossary term (wordings that count) plus an
      optional in-browser Hungarian-capable language model that scores the meaning; new "Leírom a definíciót" mode
      on the flashcards
- [x] Write `ideas.md`: server-based AI on our own machine, hardware for 200 simultaneous checks within 1 second,
      and a store of already judged answers

## 1.10.0

- [x] Open the Matematika tab for the 2. ZH: the 40 practice tasks of `gyakorlo_feladatok.md` (8 task types × 5) as
      Moodle-style calculation cards (point value in the header, grey number fields, green tick / red cross, no partial
      credit), practice by task type and a mock ZH that draws one task per type (56 points)
- [x] Write the Matematika task-type rules into RULES.md
- [x] ~~Upload the Matematika 2. ZH exam note to the Google Drive study-materials folder~~ (dropped by the owner)

## 1.11.0

- [x] A step-by-step derivation ("Levezetés") for every Matematika task, as simple as possible and using only the
      note's methods; write the rule into RULES.md and into the owner's exam-note prompt (`vizsgajegyzet-prompt-altalanos.md`)

## 1.12.0

- [x] New question types for the other subjects' ZHs: többszörös választás (`tobbszoros`, scored per statement in the
      mock ZH), relációanalízis (`relacio`, fixed A–E), kifejtős (`kifejtos`, write then tick the model answer's points);
      text fields in calculation tasks (`accept: "text"`, Számvitel account names); a per-exam mock mix (`mock.mix`)
- [x] A filter change in the URL starts a fresh round (no stale answered card)
- [x] The laptop copy becomes a git clone; RULES.md updated

## 1.13.0

- [x] Take the Közgazdaságtan 1. ZH off the site (written on 2026-10-21) and remove the Moodle practice questions that
      were on the site word for word (`official: true`); new rule in RULES.md: no Moodle item word for word

## 2.0.0

- [x] Version 2.0.0: the site is fed by the daily automation; one short Hungarian line on the Újdonságok page
- [x] Remove the word-for-word Moodle questions from the repository history (history replaced by one commit at 2.0.0,
      old tags and releases deleted)
- [x] Record the 2.1.0 redesign plan in ideas.md; from now on every idea of the owner goes into ideas.md

## 2.0.1

- [x] Hide a ZH that was already written (inactive with a past `date`) from the subject page instead of showing
      "Hamarosan. Az anyaga később kerül fel." (Közgazdaságtan 1. ZH)

## 2.0.2

- [x] Every upcoming ZH's date (from the owner's Google Calendar, checked against `zh-anyagok.md`) on its exam in
      `subjects.json`, for every subject; a countdown on the "Hamarosan" cards too
- [x] Ütemterv: ZH date prefilled from `subjects.json`, the student picks the day they start studying

## 2.0.3

- [x] Mandatory feedback dialog every 3 days from registration (signed out: from the device's first visit), shown when
      the site is opened; the student goes on only after answering; the admin reads them in a "Visszajelzések" tab
      next to "Kérdések" (`supabase/feedback.sql`)
## 2.0.4

- [x] Upload the 2. ZH practice questions of Menedzsment (126), Számvitel (166), Marketing (117), Közösség és egyén (52)
      and the new Matematika task types (chapters 9-23, 75 tasks), with glossaries, exam dates and mock mixes
- [x] Mock ZH of a calculation exam can be limited to some task types (`mock.chapters`); ids may contain a digit in the
      prefix (`ke2-`); typed effects like `Eszk+ Erd-` keep their signs; long field labels get their own row layout

## 2.1.0

- [x] First visit: one-line legal banner with "Részletek"; sign-in prompt only after the first answer
- [x] Home: "Következő ZH" card; "Ma" panel (today's Ütemterv chapters, Ismétlés due, daily streak)
- [x] Menu: only active subjects, the rest in a "Hamarosan" dropdown
- [x] Own colour and line figure per subject (hub hero, ZH card, home hero)
- [x] Subject page: even card grid, every card with a real-data line
- [x] Practice on phones: check/next button stays at the bottom, footer below the screen
- [x] Ütemterv: today open, other days folded, ticked days faded; ticking re-spreads the rest of the material

## 2.2.0 ("Later" ideas without a server)

- [x] ZH result card with "Eredmény megosztása"
- [x] Confetti after 5 right answers in a row; weekly goal ("Heti célod kész")
- [x] Fókusz mód in practice and the mock ZH
- [x] Card: how to install the site and turn on the ZH reminder
- [x] Optional `why` ("Miért rossz?") and `solutions` (other methods) fields with their UI and checks
- [x] Backfill `why` and `solutions` on the existing questions from the notes (2.2.1, 2026-10-31)
- [x] New uploads fill `why` and `solutions` (RULES.md Question bank 6, which the weboldal agent follows; moodle-figyelo.md step 5)

## 2.3.0 (Matematika ZH-type tasks)

- [x] 35 own tasks modelled on last year's real Matematika 2. ZH (7 types × 5, chapters 24–30), from
      `gyakorlo_feladatok_zh.py` in the exam folder; `zhType` field with the "ZH típus" badge; these chapters listed
      first and their tasks first in Gyakorlás (2026-11-01)

- [x] 2.3.1: the 2. ZH mock draws from the ZH-type chapters 24–30 (2026-11-01)

## 2.4.0 (Menedzsment 3. ZH)

- [x] Upload the Menedzsment 3. ZH bank (198 questions, chapters 6-12 "mn-6-…" to "mn-12-…", 82 igaz-hamis, 76
      feleletvalasztos, 15 tobbszoros, 19 parositas, 6 kifejtos) and its glossary; owner approved 2026-12-01
- [x] `parositas` with extra ("bekevert") answers: optional `extra` list shown among the right-hand options, never paired
      (owner approved; the README rule "no matching questions" is replaced: matching is allowed, as in the 2. and 3. ZH)
- [x] Mock scoring: `mock.multiScoring: "deduct"` for tobbszoros (wrong tick or missed true statement loses one unit,
      floor 0, a perfect answer = all points); matching scores per pair; kifejtős uses the "(N p)" weights of the
      model answer; igaz-hamis gets its share of the part's points (`mix` spec `points`)
- [x] Mock draw per type: `mix` values may be `{ n, chapters, boost, pairs, points }` (chapter filter, chapter weight,
      pair count, part points); `mock.ordered` keeps the exam's part order; the draw tops up when a chapter is short
- [x] 3. ZH mock: 25 min, 33 p: igaz-hamis 8 (5 p), feleletvalasztos 9 (9 p), tobbszoros 1 (5 p), parositas 1 (6 p,
      6-pair items), kifejtos 1 (8 p, Deal-Kennedy case)

## 2.4.1 (Közgazdaságtan 2. ZH)

- [x] (live 2026-12-06) Upload the Közgazdaságtan 2. ZH bank (58 questions: 31 igaz-hamis, 7 feleletvalasztos, 8 abra, 12 szamolas;
      note chapters 1-5 are site chapters 7-11, ids `kg2-7-…` to `kg2-11-…`; chapter 11 `zhType`), 7 new SVG figures,
      14 glossary terms, mock 20 min / 50 p; the 2. ZH exam card goes live, the 1. ZH stays hidden. Waiting for the
      owner's "mehet a push" (branch `claude/kozgazdasagtan-2zh`)

## 2.4.2 (Marketing 3. ZH)

- [x] (live 2026-12-08) Upload the Marketing 3. ZH bank (173 questions in chapters 6–12: 63 igaz-hamis, 71 feleletvalasztos with 5
      options, 20 parositas, 19 kifejtos; `mk-10-002` `derivedKey`), 57 glossary terms, the 3. ZH exam card live with a 20 min /
      17 question mock; `check-data` allows 5 options. Owner approved ("mehet", 2026-12-07)

## 2.4.3 (Közösség és egyén vizsga)

- [x] (2026-12-23) Upload the Közösség és egyén whole-exam bank (464 new questions; the 52 `ke2-1` items are also its chapter 7),
      174 glossary terms, the "Vizsga" card (12 chapters, mock 50 min / 100 p). The owner approved the push in advance.

## Open

- [ ] 2.5.0: ranks bronze to diamond, profile card, opt-in leaderboard under a nickname (new non-destructive SQL,
      privacy-notice update)
- [ ] 2.6.0: friends and messages with blocking, reporting and moderation
- [ ] 2.7.0: student "tanár" applications approved by the owner, external video links
- [ ] Background push notification before a ZH (needs a server: VAPID keys, scheduled sender)
