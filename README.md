# PraxisForge — Virtual Apprenticeship Academy

**Learn. Practice. Prove.**

An English-language educational workspace for realistic professional practice. Eight active internship tracks contain 128 existing missions: 26 decision cases (52 assessed decisions), 42 guided simulations and 60 structured deliverables, including 52 typed workbenches. Eight additional applied projects run in the Project Studio. All evidence is synthetic. No submitted code or real system commands run.

## Try locally

Install Python 3 and run `python -m http.server 8765 --bind 127.0.0.1` in the repository. Open http://127.0.0.1:8765 . A secure context (HTTPS or localhost) is required for service workers. The cached learning shell works after successful installation; browser storage can be cleared by the user or browser. Back up progress regularly.

## Deployment

Static site: upload index.html, style.css, sw.js, manifest.webmanifest, assets/ and src/ to a static HTTPS host. For GitHub Pages select Settings → Pages → Source: GitHub Actions, then run PraxisForge release validation on main. Its publish job runs only after verification passes. If Pages activation is not permitted to the workflow token, enable Pages in repository settings.

## What works

- Searchable mission lab, English-language content, mobile-responsive dark/light UI.
- Stateful simulations: actions have prerequisites; a blocked action reduces score, and recovery remains possible. No operating-system access.
- Objective decision scores and simulated goal outcomes, with self-authored handoff notes explicitly ungraded.
- Local skill passport, JSON backup and restoration, text portfolio. The 12 starter mission IDs, answer indexes and schema 1 format are preserved; older records can be imported and rescored. Content wording is revised and skills regrouped.
- Local browser storage and offline caching; no external learner data processing, analytics or payment.

## Verification

`node --test tests/engine.test.cjs`

Install Playwright 1.51.0 and Chromium, then `python tests/browser.py`. CI uploads real browser screenshots, synthetic practice exports and a deployable site ZIP when successful. See [validation and release scope](VALIDATION.md).

## Limits

The academy is a bounded educational simulation, not a real remote desktop or employer-certified assessment. Local evidence can be edited by its owner; imported objective scores are recomputed, not independently authenticated. No server accounts, AI mentor, institutional portal, employer endorsements, live terminal, billing, or commercial valuation are implemented. All eight tracks contain introductory practice cases and projects; these are not employment, accredited internships or complete career qualifications. See [product roadmap](PRODUCT-BRIEF.md) and [security policy](SECURITY.md).

## Practical work submissions
Each department now has an independent structured deliverable. Numeric calculations require actual input; choice fields require evidence-based selection. Scores are recalculated from stored field values, including on import. No free-form writing is automatically graded. Previous 36 missions retain their scoring and IDs.

## Fieldwork Journal interface
A light-first ivory, plum and terracotta visual identity with eight department accent colors, original SVG illustration, dark aubergine alternative, progress-status filter, track context, keyboard-operable restore control and printable skill passport. Existing theme preferences and learner progress are preserved. The site uses only local assets. GitHub Pages deployment requires the owner to enable Settings → Pages → Source: GitHub Actions once; the workflow token cannot create a Pages site (previous publish attempts returned 403). The application is tested at /PraxisForge/ rather than only the web root.

## Apprenticeship curriculum
Eight original English-language field guides with three learning objectives per track, worked examples, professional work products, and direct links to the ordered decision, simulation and deliverable paths. These are eight teaching guides, not eight additional scored missions. Existing mission identifiers and progress remain intact. The knowledge library contains 40 English-language field notes. Older internal translation fields remain for data compatibility; the learner interface is English-only.
