# Security policy

Report potential vulnerabilities privately through the repository's GitHub security advisory interface when private reporting is enabled. Otherwise contact the maintainer privately before disclosing sensitive information. Do not post secrets, personal data or undisclosed vulnerabilities in public issues. Provide affected commit, impact and safe local reproduction. No paid bounty or guaranteed response time.

This is a static learning application. Do not enter real employee information or passwords in practice notes. Optional account authentication and explicitly requested cloud progress snapshots use Supabase; real command execution is not implemented. Local records are not tamper-proof credentials. The current maintained branch is supported on a best-effort basis.

## Threat model and release controls
- Public GitHub Pages serves source and answer keys to every browser. Client-side scoring, clipboard restrictions and session labels are not trusted boundaries. Do not claim exam security, anti-photography, DRM or independent credential verification.
- The assessment UI rejects ordinary paste and drop events in typed answers and reports by default. Per-field accessibility accommodation is explicit. Keyboard navigation, screen readers, ordinary text selection, approved evidence exports and certificate printing remain available. No invasive monitoring, camera permissions, clipboard reading, device fingerprinting or external telemetry.
- A random ephemeral session label is visible in each assessment. It is not an identity, does not track users and cannot prevent capture. Never treat it as proof of wrongdoing.
- CSP restricts scripts to same origin and network connections to same origin plus the configured Supabase endpoint; embedded frames, media, objects and form submissions are restricted. Referrer policy is no-referrer. GitHub Pages does not offer arbitrary security response headers; enforce frame-ancestors, HSTS, Permissions-Policy and related headers at a controlled hosting layer where supported.
- Review input bounds, encoding and DOM insertion; use textContent for untrusted text, no eval or arbitrary command execution. Keep browser local data free of real credentials and confidential information.
- CI must pass engine, syntax and real browser tests before publication. Review dependencies, GitHub Actions permissions, branch protections and third-party actions; pin verified commit SHAs and rotate secrets where relevant. Never bypass failed validation.
- Future high-stakes certification requires authenticated server-side assessments, protected question storage, per-attempt variation, signed credentials, rate limiting, access controls and independent review. No client-only method guarantees originality or prevents screenshots or external cameras.

## Local award integrity
Award eligibility recomputes scores from submitted evidence at issuance. The record includes assignment scores and an unsigned SHA-256-derived reference; this is not a signature, authentication or proof of issuer identity. Retention preserves best attempts. Local records and all answer keys remain editable/accessible to the browser owner. A real issuer must hold signing keys and grading logic exclusively on a trusted server. Never put private keys or service-role secrets in GitHub Pages.

## Site-wide content deterrence
Ordinary non-editable content selection, copy/cut, dragging and context menus are restricted. Explicit learner exports and editable inputs remain usable. These controls are not DRM and can be bypassed by browsers or other devices. They do not prevent screenshots, photography, developer tools or access to public source. Do not treat them as a security boundary. No claim of penetration-test certification is made.
