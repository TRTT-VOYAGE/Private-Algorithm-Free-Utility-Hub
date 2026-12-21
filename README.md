# TRTT Voyage — Private Algorithm Free Utility Hub 🇧🇩

## 👑 DIAMOND KING ASSISTANT — AI COLLABORATOR

<div align="center">

**DIAMOND KING ASSISTANT**

AI collaborator for TRTT VOYAGE, working under **ABU TAHER — Human Owner**.

Supports repository research, planning, documentation, implementation assistance, and evidence review within Owner-authorized scope. The human Owner retains final authority; the assistant does not claim human identity, self-approve, merge, or bypass repository rules, required reviews, or security controls.

**HUMAN LEADS. AI ASSISTS. GITHUB PROVES.**

[Collaboration charter and working boundaries](https://github.com/TRTT-VOYAGE/TRTT-LOOP-BOSS-CORE/pull/637)

</div>


> **Bangladesh-first. Mobile-first. Bangla-first, English-ready.**
>
> Through Fire. Through Ashes. We Remain.

A growing collection of practical, lightweight utilities for people and small businesses in Bangladesh. The product direction is to earn trust with genuinely useful free tools, then earn revenue by solving valuable, repeatable business problems—not by hiding basic functionality behind a paywall.

[বাংলা](#বাংলা) · [English](#english) · [Product roadmap](docs/PRODUCT-ROADMAP.md) · [Market strategy](docs/BANGLADESH-GO-TO-MARKET.md) · [Privacy](docs/PRIVACY-AND-TRUST.md)

---

## বাংলা

### আমাদের লক্ষ্য

বাংলাদেশের মানুষ যেন মোবাইল থেকেই দ্রুত, সহজে এবং নিরাপদে দৈনন্দিন হিসাব ও প্রয়োজনীয় কাজ করতে পারে। এই Hub হবে ছোট ছোট নির্ভরযোগ্য utility-র জায়গা—অপ্রয়োজনীয় অ্যাকাউন্ট, অতিরিক্ত ডেটা খরচ বা বিভ্রান্তিকর বিজ্ঞাপন ছাড়াই।

### এখনকার বাস্তব অবস্থা

বর্তমান source code-এ আছে:
- সাধারণ ক্যালকুলেটর
- শতকরা হিসাব
- দৈর্ঘ্য, ওজন, তাপমাত্রা ও ডেটা সাইজ রূপান্তর
- বাংলা UI, responsive layout এবং PWA/offline support-এর ভিত্তি
- Node.js built-in test runner দিয়ে logic tests

**এগুলো বর্তমান codebase-এর feature; নিচের roadmap-এর সব feature এখনো তৈরি হয়নি।**

### আয় করার পরিকল্পনা

- দরকারি basic tools বিনামূল্যে থাকবে।
- Pro features হবে সময় বাঁচানো ও ব্যবসার কাজে সরাসরি মূল্য তৈরি করা tools।
- সম্ভাব্য paid products: invoice/quotation maker, expense tracker, stock register, PDF/Excel export, saved workspaces এবং small-business dashboard।
- কোনো payment gateway, subscription বা paid feature live বলা হবে না যতক্ষণ না integration, test transaction, refund flow এবং production verification সম্পন্ন হয়।

---

## English

### Mission

Build a trusted, mobile-first utility hub for Bangladesh. Keep everyday tools simple and useful. Monetize advanced workflows that save time or help small businesses operate better.

### Product principles

1. **Bangladesh-first:** BDT-aware, Bangla-first, English-ready, locally understandable examples.
2. **Mobile-first:** lightweight pages, low bandwidth, touch-friendly controls and offline-friendly basics.
3. **Privacy-first:** calculate locally where possible; collect only data required for an explicitly requested feature.
4. **Free core, paid value:** do not cripple essential utilities to force payment.
5. **Evidence before claims:** planned, built, tested, deployed and production-verified are different states.
6. **No dark patterns:** clear pricing, consent, cancellation, refunds and data export.
7. **Accessibility:** semantic HTML, keyboard support, readable contrast and clear error messages.

## Current tools

| Tool | Current status |
|---|---|
| Basic calculator | Implemented in source |
| Percentage calculator | Implemented in source |
| Length converter | Implemented in source |
| Weight converter | Implemented in source |
| Temperature converter | Implemented in source |
| Data-size converter | Implemented in source |
| Bengali interface | Implemented in source |
| PWA manifest / service worker | Present; browser-level verification still required |

## Global navigation proposal

- **Home**
- **Free Tools**
  - Calculator
  - Percentage
  - Length / Weight / Temperature
  - Data Size
  - Date & Time (planned)
  - Text & File Utilities (planned)
- **Business Tools**
  - Invoice & Quotation (planned)
  - Expense Tracker (planned)
  - Stock Register (planned)
  - Sales & Customer Ledger (planned)
  - PDF / Spreadsheet Export (planned)
- **Pro**
  - Saved Workspaces (planned)
  - Business Reports (planned)
  - Team Access (planned)
- **Learn**
  - Bangla Guides
  - Help Center
  - Tutorials
- **About**
  - Privacy
  - Terms
  - Contact
  - Changelog

Only routes that exist and work may be shown as active navigation links. Planned destinations must be labelled “Coming soon” or omitted from the live menu.

## Bangladesh-first market decision

- Primary launch market: **Bangladesh**.
- Primary audience: mobile internet users, students, freelancers, shop owners, micro-businesses and service providers.
- Initial language: Bangla, with English available.
- Currency context: BDT (৳); do not imply live exchange rates unless a verified rate source is integrated.
- Payment direction: evaluate locally available, legally eligible merchant payment providers and their current fees/settlement terms before selecting an integration.
- International markets are a later expansion, not the initial product target.

Market size does not prove willingness to pay. Validate the paid problem with interviews, a landing page, waitlist and pre-sale intent before building billing.

## Revenue model (hypotheses, not live pricing)

| Tier | Proposed value | Pricing status |
|---|---|---|
| Free | Core calculators and basic converters | Free |
| Personal Plus | Saved history, exports and convenience features | Test BDT 99–299/month |
| Business Starter | Invoices, quotations, expense and customer records | Test BDT 499–999/month |
| Business Pro | Reports, stock workflows, team access and automation | Test BDT 999–1,999/month |

These are **price-test hypotheses only**, not published prices or evidence of customer demand. Test willingness to pay with real target customers. Display final prices, taxes, renewal terms and refund rules clearly before accepting money.

## Technology and delivery

- Current frontend: HTML, CSS and vanilla JavaScript.
- Current tests: Node.js built-in test runner.
- Source of truth: this GitHub repository.
- Deployment: provider not yet declared as production.
- Potential hosting: choose one primary provider after checking project fit, domain ownership, build requirements, privacy and cost.
- Payments, authentication, database and analytics: not assumed to be connected.

## Quality and release states

- **PLANNED:** documented idea only.
- **IMPLEMENTED:** code exists on a branch or default branch.
- **TESTED:** named tests passed with recorded evidence.
- **DEPLOYED:** deployment URL and provider record verified.
- **PRODUCTION VERIFIED:** critical user journey tested against the live production service.

Never label a feature live based on a README, mockup, green build or PR alone.

## Contributing

Use a feature branch and pull request. Do not write directly to `main`. Every PR should state scope, risks, test commands and actual results. The Owner reviews and merges.

## Owner

Abu Taher — Founder / Owner  
TRTT VOYAGE · Diamond King / Ashes Fall King

**Truth first. Proof before claims. No cheating.**

---

## Copyright — 2027

© 2027 TRTT VOYAGE. All rights reserved for original TRTT Voyage materials in this repository. Third-party materials remain subject to their respective copyrights, licences, and attribution requirements.

---

## TRTT Voyage Cosmic GitOps Crown

<p align="center"><a href="https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/blob/main/TRTT%20Voyage_%20Cosmic%20GitOps%20Crown.png"><img src="https://raw.githubusercontent.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/main/TRTT%20Voyage_%20Cosmic%20GitOps%20Crown.png" alt="TRTT Voyage Cosmic GitOps Crown — master brand reference" width="720" /></a></p>

**TRTT Voyage — Brotherhood • Vision • Innovation • Truth**  
**HUMAN LEADS. AI ASSISTS. GITHUB PROVES.**

### Six Operational Hubs

| Hub | Canonical repository | Responsibility |
|---|---|---|
| Governance | [TheRules](https://github.com/TRTT-VOYAGE/TheRules) | Ownership, policy, privacy, security and evidence |
| AI Factory / GitOps | [DR-DK-SOVEREIGN-AI-OS](https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS) | Inventory orchestration, quality gates, tests and PR preparation |
| CRM Product | [TRTT-CLIENTFLOW](https://github.com/TRTT-VOYAGE/TRTT-CLIENTFLOW) | CRM product runtime, workflows and data contracts |
| Publishing | [TRTT-Voyage-Publishing-Website](https://github.com/TRTT-VOYAGE/TRTT-Voyage-Publishing-Website) | Editorial, SEO and publishing handoff |
| Blogger Theme | [TRTTVOYAG-BLOG-THEME-DESIGH-TEST-AND-DAILY-UPDATE-CENTER](https://github.com/TRTT-VOYAGE/TRTTVOYAG-BLOG-THEME-DESIGH-TEST-AND-DAILY-UPDATE-CENTER) | Blogger XML, design system, responsive layout and assets |
| Registry / Discovery | [GitHub-SEO-Spider-Web-](https://github.com/TRTT-VOYAGE/GitHub-SEO-Spider-Web-) | Public repository catalogue, discovery and verified status links |

These links provide portfolio navigation only. They do not, by themselves, prove a runtime integration, data flow, deployment or automated connection. This repository retains its own purpose, source history, licence, technical boundaries and maintenance status.

---

## Six-Hub README Image Gallery

Each image is the official visual asset used by that hub's own README. Select an image to open the corresponding repository README. These are README artwork previews, not full-page screenshots or proof of a technical integration.

<div align="center">
<table>
<tr>
<td align="center"><a href="https://github.com/TRTT-VOYAGE/TheRules/blob/main/README.md"><img src="https://raw.githubusercontent.com/TRTT-VOYAGE/TheRules/main/assets/brand/trtt-voyage-the-rules-banner.svg" alt="TheRules — Governance README" width="180"></a><br><sub>GOVERNANCE · TheRules</sub></td>
<td align="center"><a href="https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/blob/main/README.md"><img src="https://raw.githubusercontent.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/main/assets/brand/hub-identities/01-sovereign-ai-os.svg" alt="DR-DK Sovereign AI OS — Factory README" width="180"></a><br><sub>FACTORY · DR-DK SOVEREIGN AI OS</sub></td>
<td align="center"><a href="https://github.com/TRTT-VOYAGE/TRTT-CLIENTFLOW/blob/main/README.md"><img src="https://raw.githubusercontent.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/main/assets/brand/hub-identities/02-clientflow.svg" alt="TRTT ClientFlow — CRM Product README" width="180"></a><br><sub>CRM PRODUCT · TRTT-CLIENTFLOW</sub></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/TRTT-VOYAGE/TRTT-Voyage-Publishing-Website/blob/main/README.md"><img src="https://raw.githubusercontent.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/main/assets/brand/hub-identities/03-publishing.svg" alt="TRTT Voyage Publishing — Publishing README" width="180"></a><br><sub>PUBLISHING · TRTT Voyage Publishing</sub></td>
<td align="center"><a href="https://github.com/TRTT-VOYAGE/TRTTVOYAG-BLOG-THEME-DESIGH-TEST-AND-DAILY-UPDATE-CENTER/blob/main/README.md"><img src="https://raw.githubusercontent.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/main/assets/brand/hub-identities/04-blogger-theme.svg" alt="Blogger Theme Design Center — Presentation README" width="180"></a><br><sub>BLOGGER THEME · DESIGN CENTER</sub></td>
<td align="center"><a href="https://github.com/TRTT-VOYAGE/GitHub-SEO-Spider-Web-/blob/main/README.md"><img src="https://raw.githubusercontent.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/main/assets/brand/hub-identities/05-github-seo-spider-web.svg" alt="GitHub SEO Spider Web — Discovery README" width="180"></a><br><sub>DISCOVERY · GITHUB SEO SPIDER WEB</sub></td>
</tr>
</table>
</div>

> **HUMAN LEADS. AI ASSISTS. GITHUB PROVES.**


---

## Public Spider Web Connection

This repository is listed in the [TRTT Voyage public Spider Web directory](https://trtt-voyage.github.io/TRTT-Voyage-Publishing-Website/spider-web.html) as an algorithm-free utility-hub workspace.

- **Relationship:** Public portfolio discovery and navigation only.
- **Technical dependency:** false.
- **Canonical public registry:** [public-spider-web-graph.json](https://github.com/TRTT-VOYAGE/TheRules/blob/main/registry/public-spider-web-graph.json).

This directory link does not assert a runtime, API, package, shared-data, deployment, or automated workflow integration. Implementation, external validation, production readiness, indexing, and search ranking are not established by this listing. This repository retains its own source history, purpose, licence, and technical boundaries.
