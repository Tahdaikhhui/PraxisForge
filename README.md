# PraxisForge — Virtual Apprenticeship Academy

**Learn. Practice. Prove.**

An offline-first, bilingual educational workspace for realistic professional practice. The initial IT support department contains 12 original two-decision cases (24 assessed decisions) and 3 stateful four-goal simulations (12 objective goals). All evidence is synthetic. No submitted code or real system commands run.

## Try locally

Install Python 3 and run `python -m http.server 8765 --bind 127.0.0.1` in the repository. Open http://127.0.0.1:8765 . A secure context (HTTPS or localhost) is required for service workers. The cached learning shell works after successful installation; browser storage can be cleared by the user or browser. Back up progress regularly.

## Deployment

Static site: upload index.html, style.css, sw.js, manifest.webmanifest, assets/ and src/ to a static HTTPS host. For GitHub Pages select Settings → Pages → Source: GitHub Actions, then run the Pages workflow. Public deployment has not been assumed or enabled by this commit.

## What works

- Searchable mission lab, English and Bangla content, mobile-responsive dark/light UI.
- Stateful simulations: actions have prerequisites; a blocked action reduces score, and recovery remains possible. No operating-system access.
- Objective decision scores and simulated goal outcomes, with self-authored handoff notes explicitly ungraded.
- Local skill passport, JSON backup and restoration, text portfolio. The 12 starter mission IDs, answer indexes and schema 1 format are preserved; older records can be imported and rescored. Content wording is revised and skills regrouped.
- Local browser storage and offline caching; no external learner data processing, analytics or payment.

## Verification

`node --test tests/engine.test.cjs`

Install Playwright 1.51.0 and Chromium, then `python tests/browser.py`. CI uploads real browser screenshots, synthetic practice exports and a deployable site ZIP when successful. See [validation and release scope](VALIDATION.md).

## Limits

The first IT support lab is a bounded educational simulation, not a real remote desktop or employer-certified assessment. Local evidence can be edited by its owner; imported objective scores are recomputed, not independently authenticated. No server accounts, AI mentor, institutional portal, employer endorsements, live terminal, billing, or commercial valuation are implemented. The other seven departments are explicitly roadmap-only. See [product roadmap](PRODUCT-BRIEF.md) and [security policy](SECURITY.md).
