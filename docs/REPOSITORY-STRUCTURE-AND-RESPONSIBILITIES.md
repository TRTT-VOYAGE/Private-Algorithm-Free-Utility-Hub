# Private Algorithm Free Utility Hub — Repository Structure

Status: DOCUMENTATION BLUEPRINT
Current stack: HTML / CSS / Vanilla JavaScript
Tests / CI: NOT AUTHORIZED under current governing scope.
Owner: ABU TAHER
Coordinator: DIAMOND KING ASSISTANT / LOOP BOSS

## Mission
Provide lightweight, mobile-first, Bangla-first everyday utilities and clearly separated optional business tools. Preserve the existing frontend and privacy-first product rules.

## Proposed structure
```text
.
├── README.md
├── index.html
├── app.js
├── styles.css
├── manifest.webmanifest
├── sw.js
├── modules/
│   ├── calculator/
│   ├── converters/
│   ├── business-tools/
│   └── shared/
├── docs/
│   ├── PRODUCT-ROADMAP.md
│   ├── PRIVACY-AND-TRUST.md
│   ├── UTILITY-CATALOG.md
│   ├── MODULE-BOUNDARIES.md
│   └── REPOSITORY-STRUCTURE-AND-RESPONSIBILITIES.md
├── schemas/
│   └── utility-definition.schema.json
└── tests/
    └── app.test.js
```

## Component responsibilities
- Core shell: navigation, accessibility, responsive layout and PWA entry.
- Calculator/converters: local deterministic calculations; no network required for core operations.
- Business tools: future invoice, quotation, expense and stock workflows; mark as planned until implemented.
- Shared: formatting, locale, validation and reusable UI helpers.
- Utility catalog: list each utility with status (PLANNED / IMPLEMENTED / VERIFIED).

## Boundaries
- Keep the existing Vanilla JS stack; no framework migration in this structure change.
- Do not move or duplicate current app.js, styles.css, index.html or tests.
- No hidden fees, dark patterns, unsupported payment claims or unnecessary personal-data collection.
- Do not introduce external API calls into local calculations without explicit Owner approval.

## Dependencies
- CRM: TRTT-CLIENTFLOW may consume future invoice/quotation contracts only after separate integration approval.
- Publishing: may link to public utility pages; content ownership stays with Publishing.
- Governance: TheRules controls permission and policy.
- No live CRM, payment, Telegram, or external-service integration is asserted.

## Readiness
- Structure documented: PASS
- Existing application behavior changed: NO
- Tests / CI: NOT RUN — NOT AUTHORIZED
- New module implementations: NOT IMPLEMENTED
