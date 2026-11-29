# Academy engineering requirements audit — 2026-11-29

Scope: existing PraxisForge and TOHKHHUI repositories; the 23-section master specification. This is a staged engineering increment, not a valuation, accreditation, or final production-readiness statement.

| Requirement | Current staged status | Remaining acceptance work |
|---|---|---|
| 1. Preservation and audit | Existing mission IDs, scoring engine, certificate artwork and account code preserved; prior repository inspected | Full dependency, data migration and asset integrity audit |
| 2. Premium design | Scoped library and institutional page design, responsive controls; existing themes retained | Site-wide design system and device visual review |
| 3. Dual experience | Institutional about page, academy, reciprocal Hub domain links | Dedicated catalogue pages, partnership information and complete institutional navigation |
| 4. Knowledge library | 40 distinct original bilingual notes, 5 per active domain; search/filter, examples, supplemental references, downloadable reading notes | Larger library, granular references and independent editorial review |
| 5. Apprenticeship ecosystem | Eight established active fields preserved | Additional distinct tracks with full curricula; no empty placeholder tracks |
| 6. Curriculum depth | Existing eight guides and 128 mission inventory retained | 50 substantial activities per fully developed domain, advanced pathways and capstones |
| 7. Assessment engine | Existing decision/simulation/deliverable engine; stable metadata and 52 authored secondary hints | More item types, formal rubrics, timed exams and assessment review |
| 8. Accuracy | Structural checks for options, answers, IDs, bilingual hints and notes; prior legacy answer indices retained | Independent subject-matter validation and distractor review |
| 9. Progressive hints | Three levels, all 52 second hints individually authored, explicit practice-mode policy | Original first hints for some expanded questions remain generic; distractor-specific rationale |
| 10. Simulations | Existing 42 simulations preserved according to inventory test | Additional original branching workplace scenarios |
| 11. Exam UX | Existing practice assessment submission and result feedback preserved | Formal review flags, timed workflow, interrupted sessions and exam accessibility |
| 12. Certificates | Existing exact artwork and registry code preserved; no new bypasses | Final latest-build visual, download and QR tests; backend review |
| 13. Temporary assessment | Existing technical assessment retained | Verify real authorized test pass/fail and registry issuance; production QA review |
| 14. Learner experience | Library-to-practice navigation, existing local study records preserved | Evaluate and remove unnecessary progression restrictions without altering legitimate credential criteria |
| 15. Deployment | GitHub Pages branch and release gate; static assets and existing optional backend | Final CI, live deployment, Netlify and Cloudflare package tests; full offline PWA currently retired by existing worker |
| 16. Security | Existing security controls retained; no secrets or backend privilege changes | Complete independent security and backend review |
| 17. Accessibility | Semantic labels, status feedback and responsive library layouts | WCAG 2.2 AA audit, keyboard and screen reader tests |
| 18. SEO | Main canonical and social metadata; institutional page description | Sitemap, robots, structured data, individual domain pages |
| 19. Commercial | Free access and existing policy preserved | Institutional business model validated by real users; no payment activation |
| 20. Intellectual property | Original bilingual notes and authored hints; external reading links only | Licensing inventory and expert editorial process |
| 21. QA gate | Earlier staged commit fecdf68eb9b53d0874892bac21a7d8c99b9f082e passed CI. Run 46283424926 passed 33 unit tests but failed browser line 44 on hardcoded release expectation | Update browser assertion to current asset revision and library counts (40 total, 5 per track); retest full suite, then publish |
| 22. Deliverables | Source and tests committed, PRs open | Validated ZIPs, final security/accessibility report and deployment verification |
| 23. Final execution | Code implemented in both existing repos, not a proposal alone | Release remains gated; no full completion claim |

## Source and content scope

The library links to supplemental materials from Microsoft Learn, NIST, GAO, UK Government, ISTQB, AHRQ, OpenStax and CDC. References are domain-level learning resources, not independent verification of each authored note. No third-party resource text was copied into the library. All authored hints and notes need independent domain-expert review before high-stakes use.

## Validation evidence

- Earlier staged successful run: https://github.com/Tahdaikhhui/PraxisForge/actions/runs/46282851436
- 33 passing unit tests, browser gate failure: https://github.com/Tahdaikhhui/PraxisForge/actions/runs/46283424926
- Staged PR: https://github.com/Tahdaikhhui/PraxisForge/pull/1
- Companion PR: https://github.com/Tahdaikhhui/Tohkkhui-Learning-Hub/pull/1

The editing interface rejected the browser test-file update. Existing test expectations still include release 57 and the old 16-note library count. Do not disable tests or merge an unvalidated build. Correct test expectations to the actual 58 release, 40 total notes, 5 per domain, and actual filtered foundation counts, then rerun all tests. The foundation count varies by domain; analytics currently contains 2 foundation notes. Add filtered text export and external source-link checks. No production release has been made from this branch.
