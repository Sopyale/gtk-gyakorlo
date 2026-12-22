# Graph Report - gtk-gyakorlo  (2026-12-23)

## Corpus Check
- 149 files · ~267,153 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 477 nodes · 1288 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e78e01c2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- charts.jsx
- Home.jsx
- account.js
- quiz.test.mjs
- App.jsx
- href
- package.json
- Tasks
- gtk-gyakorlo – specification
- Coverage plan – Közgazdaságtan (stage 1)
- quiz.js
- Change log
- Project rules

## God Nodes (most connected - your core abstractions)
1. `load()` - 39 edges
2. `href()` - 35 edges
3. `sx()` - 32 edges
4. `sy()` - 32 edges
5. `Tasks` - 32 edges
6. `Change log` - 32 edges
7. `Figure()` - 29 edges
8. `Axes()` - 26 edges
9. `save()` - 25 edges
10. `react` - 21 edges

## Surprising Connections (you probably didn't know these)
- `1.12.0 – 2026-10-28` --references--> `score()`  [INFERRED]
  log/LOG.md → src/lib/quiz.js
- `2.1.0 – 2026-10-31` --references--> `streak()`  [INFERRED]
  log/LOG.md → src/lib/quiz.js
- `4. Pages and modes` --references--> `checkDefinition()`  [INFERRED]
  SPEC.md → src/lib/quiz.js
- `2.2.0 – 2026-10-31` --references--> `weekDays()`  [INFERRED]
  log/LOG.md → src/lib/quiz.js
- `2.2.0 – 2026-10-31` --references--> `streak()`  [INFERRED]
  log/LOG.md → src/lib/quiz.js

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "charts.jsx"
Cohesion: 0.09
Nodes (67): BudgetIncomeShift(), BudgetPriceRotate(), BudgetReadPrice(), C(), ConsumerOptimum(), DdSsBoth(), DemandShift(), Dot() (+59 more)

### Community 1 - "Home.jsx"
Cohesion: 0.08
Nodes (49): 2.2.0 – 2026-10-31, Count(), Countdown(), HeroPlot(), InstallCard(), installed(), remindZh(), ART (+41 more)

### Community 2 - "account.js"
Cohesion: 0.12
Nodes (37): authStorage, completeProfile(), deleteAccount(), ELTE, EMAIL, friendly(), getClient(), listFeedback() (+29 more)

### Community 3 - "quiz.test.mjs"
Cohesion: 0.18
Nodes (7): local, remote, bank, mock, q, term, y

### Community 4 - "App.jsx"
Cohesion: 0.18
Nodes (16): App(), getSubject(), checkDefinition(), definitionVerdict(), shuffle(), parse(), useRoute(), loadModel() (+8 more)

### Community 5 - "href"
Cohesion: 0.12
Nodes (36): lucide-react, react, COLORS, Confetti(), FeedbackPrompt(), RATINGS, Focus(), AccountButton() (+28 more)

### Community 7 - "package.json"
Cohesion: 0.07
Nodes (28): dependencies, @fontsource-variable/bricolage-grotesque, @fontsource-variable/figtree, lucide-react, react, react-dom, @supabase/supabase-js, devDependencies (+20 more)

### Community 8 - "Tasks"
Cohesion: 0.06
Nodes (32): 1.0.0, 1.10.0, 1.11.0, 1.12.0, 1.13.0, 1.1.0, 1.2.0, 1.2.1 (+24 more)

### Community 9 - "gtk-gyakorlo – specification"
Cohesion: 0.12
Nodes (17): 10. Commands, 11. Testing, 12. Boundaries, 13. Success criteria, 1. Objective, 2. Scope, 3. Tech stack, 4. Pages and modes (+9 more)

### Community 10 - "Coverage plan – Közgazdaságtan (stage 1)"
Cohesion: 0.33
Nodes (5): Coverage plan – Közgazdaságtan (stage 1), Figures (inline SVG components), Glossary / flashcards, New questions per chapter and type, New questions per section

### Community 11 - "quiz.js"
Cohesion: 0.08
Nodes (48): ACCEPT, errors, figDir, figures, root, strict, subjects, TYPES (+40 more)

### Community 13 - "Change log"
Cohesion: 0.06
Nodes (31): 1.0.0 – 2026-10-19, 1.10.0 – 2026-10-27, 1.11.0 – 2026-10-27, 1.12.0 – 2026-10-28, 1.13.0 – 2026-10-29, 1.1.0 – 2026-10-19, 1.2.0 – 2026-10-19, 1.2.1 – 2026-10-19 (+23 more)

### Community 14 - "Project rules"
Cohesion: 0.07
Nodes (27): Content and copyright, Design, Language, Matematika: task types (owner's rule), Plugins, Privacy and secrets, Project rules, Question bank for every subject and ZH (owner's rule) (+19 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Change log` connect `Change log` to `Home.jsx`, `Project rules`?**
  _High betweenness centrality (0.284) - this node is a cross-community bridge._
- **Should `charts.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08925673482635509 - nodes in this community are weakly interconnected._
- **Why does `streak()` connect `Home.jsx` to `quiz.js`, `Change log`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `Home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08448540706605223 - nodes in this community are weakly interconnected._
- **Why does `2.2.0 – 2026-10-31` connect `Home.jsx` to `Change log`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `account.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Should `href` be split into smaller, more focused modules?**
  _Cohesion score 0.12156448202959831 - nodes in this community are weakly interconnected._