# Current Execution Plan v4 — «Основание»

**Status:** active source of truth for execution order
**Updated:** 2026-10-03
**Baseline HEAD:** `51a33b7071a3773897401777b6572bfb9f40b585`


> **Сверка статуса 04.12.2026 (документационная пометка; не переписывает исторический baseline).** Коммерческие цели и уточнённый операционный запуск находятся в [едином плане v4.5](osnovanie-unified-business-marketing-delivery-v4-2026-11-12.md), особенно 0.5–0.7 и 14.7–14.9. Разделы 19–23 сохраняют аудит страниц, сверку приложений и материалов курса. Это спецификация следующих ограниченных TASK, а не готовые интеграции и не изменение технической очереди. Проверенный main после объединения PR #31 — `b30810ed1ccddbdec71a7b6b17abcc2f834cb83c`. План v4.5 сохранён. Исходные Baseline/NEXT ниже сохраняют историю 03.10.2026.

### Execution reconciliation 2026-11-12

- PR #32 / Issue #29: merged to main as `67af9d6d1d273fdf14803f49cd619269311de408`. Production at `https://real-estate-decision-service.vercel.app` fails closed: intake pages have no form, and synthetic write requests return `503 PUBLIC_DATA_WRITE_DISABLED` without echoing the submitted text. This is not a privacy or residency approval. The source branch remains until dependent PRs no longer need it.
- PR #35: merged to main as `7ad194528b26e5d7b620b3bf3e8b7db6f2c10c04`. Next.js 16.5.0 and the audited transitive patches are on main; `npm audit` and `npm audit --omit=dev` reported 0 vulnerabilities on that lockfile. The public write guard was not relaxed.
- TASK-028 remains **ACTIVE / NOT COMPLETED**. Draft PR #33 is retargeted to current main and adds `evidence:storage-smoke` only. It does not create a bucket, configure real credentials or prove deployed RU storage. Do not implement the same smoke command again.
- PR #28 / Issue #27: data-flow/residency documentation and unresolved operator evidence; not a processing approval. The actual Production DB provider/region remains unverified. Known Neon staging metadata reports PostgreSQL 18 in `aws-eu-west-2`; CI's PostgreSQL 16 job is not target-provider proof.
- Yandex Cloud Managed PostgreSQL and Object Storage are the owner's accepted **target direction** from 2026-11-11. A paid resource, final application server, domain, budget, cutover and migration are not thereby approved or completed. The infrastructure packages INF-01–INF-08 in the unified plan supply the missing operational dependencies for TASK-028 and OPS.
- The owner explicitly requested **live collection enabled** on 2026-11-11. Cian/Avito conditional adapters already exist in main. This is an uncompleted operational objective, not a removed product source or a completed live test. Existing policy, actual source access, runtime configuration, permanent request-state storage and real-card evidence must be resolved per source; do not fabricate either approvals or a blanket cancellation from an older document.
- Marketplace facts and client-submitted data are separate flows. PR #32 changes the latter; it does not delete source adapters. Persistent catalogue and semantic identity still follow TASK-029/029B; do not bypass them by writing raw collection output directly into canonical data.
- Before moving runtime away from Vercel, explicitly resolve two code dependencies: `trusted_pilot` currently relies on Vercel Preview/SSO, and `scripts/vercel-prebuild.ts` applies migrations only in its Vercel production context. A new server needs verified access protection and a controlled migration job; do not fake Vercel environment variables.
- 12.12.2026, TASK-MKT-11C: the header menus close on a choice, outside click, Escape and a route change. «Сложные сделки» is in the desktop menu between mortgage and investments, and is its own mobile row. `/mortgage#programs` shows the checked Crimea Sber card and can prefill the existing calculator for at most 15 years at 8%. Three service photographs no longer use a man as the expert. The note is in `docs/09-site/mkt-11c/report.md`.
- 12.12.2026, TASK-MKT-11B: thematic photographs are no longer shared across commercial pages. Homepage, services and property-check cards have their own scenes. Section pages keep their existing photographs. Portraits, the logo and the two complex-deal scenes stay. The investments page is not rewritten. The contact sheet is in `docs/09-site/mkt-11b/contact-sheet.md`.
- 12.12.2026, TASK-MKT-11A: the two large scenes on `/expert-review` are unique files in `public/brand/deals/`. The legal portrait stays. Other commercial pages are unchanged. The repeat audit is in `docs/09-site/mkt-11a/image-audit.md`.
- 12.12.2026, TASK-MKT-11: `/expert-review` is the complex-deal page. It uses the legal portrait and keeps the existing route. It explains deal circumstances, documents and the order of actions. It does not repeat the property inspection, name a tariff, promise a result or add a form. Indexing stays off. The mortgage analyst stays paused. The note is in `docs/09-site/mkt-11/report.md`.
- 12.12.2026, owner decision: development of the mortgage analyst is paused. The implemented code, bank observations, OpenClaw skill, documentation and check results stay. No cloud server is purchased and regular bank monitoring is not started. The analyst resumes after the commercial site pages are finished.
- 12.12.2026, TASK-MKT-10: `/property-check` is rewritten in the commercial visual system. It uses the property-inspection portrait and states remote and on-site checks, eight client situations, six object types, the report contents and Tula as the visit area. It does not name a tariff, publish a sample report or add a form. Indexing stays off. The note is in `docs/09-site/mkt-10/report.md`.
- Preserve expert practice plus the independent digital product. Main VK/TG branding is completed according to the owner; continue the existing community connection and content execution rather than restarting channel packaging. Static commercial work remains a bounded parallel track without new input/indexing permissions.
- 12.12.2026, TASK-MKT-09G host: the successful Gateway run stays the baseline and does not supply rates for the other eight banks. The host that can run with the Mac off is a Timeweb Cloud server from the OpenClaw marketplace image. The image is free; backups are 6 ₽ per GB of disk and the calculator lists a public IP at 200 ₽. The server rental and the model price were not printed on the pages read on 12.12.2026, so they are not invented. Nothing was purchased. Unconfirmed cards stay out of the public site. The note is in `docs/09-site/mkt-09g/report.md`.
- 12.12.2026, OpenClaw follow-up after TASK-MKT-09G: the owner required the DOM.RF page reading to go through OpenClaw. Agent `mortgage-collector` completed one sandboxed turn on `openai/gpt-5.5` with host browser control off. It returned `unknown` for all four program rates and named the calculator figures only to exclude them. The gateway reported 6709 input, 647 output and 241 reasoning tokens and no ruble amount. Nothing from that reply was published or written into the store. The automatic pass still does not call a model while the monthly budget is unset. The note is in `docs/09-site/mkt-09g/report.md`.
- 12.12.2026, TASK-MKT-09G: eight official program pages for VTB and DOM.RF Bank were read by the existing isolated collector. Labeled VTB rates were stored unconfirmed, including the family table by region and child count. Calculator figures, the 0.4% salary discount and the combo amount were not copied onto a program. DOM.RF Bank's rate block did not expose a number, so those rates stayed unknown. OpenClaw was not called: the installed models are paid and no budget is set. `openclaw cron` is the scheduler in version 2026.7.1-2 and has zero jobs. No cloud machine was bought. The public snapshot stays empty. The note is in `docs/09-site/mkt-09g/report.md`.
- 12.12.2026, TASK-MKT-09F: the mortgage pass runs from a script, not from Cursor, through the isolated Yandex adapter. OpenClaw is not given a browser and was not called. Four bank pages were stored as unconfirmed observations; Sber, Alfa and Gazprombank refused automation. The public snapshot stays empty and the schedule is not installed. The note is in `docs/09-site/mkt-09f/report.md`.
- 12.12.2026, TASK-MKT-09E: mortgage pages are read by a tested in-repo executor with an isolated browser profile, a realpath check, and a technical URL allowlist. OpenClaw is not required for a standard check. The ten-bank source map is ready for approval; Domclick stays out of it. Sber, Alfa, Gazprombank and Ak Bars blocked or replaced the automated robots read, so those runs stay unapproved. The 08:00 Moscow schedule stays off. The note is in `docs/09-site/mkt-09e/report.md`.
- 12.12.2026, TASK-MKT-09D.2: the mortgage-collector browser profile is pinned to its own Yandex user-data directory and port. Readiness follows a page that opens with TLS checks on, not a system keychain entry. One VTB index page was stored as unconfirmed observations; the public snapshot stays empty. Domclick is outside the mandatory ten-bank sequence. The schedule stays off. The note is in `docs/09-site/mkt-09d/vtb-one-time.md`.
- 12.12.2026, TASK-MKT-09D.1: an isolated Yandex Browser profile can open the three pilot bank pages without the personal profile and without changing system certificate trust. The mortgage collector is registered in the local Gateway with browser host control off, so it cannot reach that profile or a personal session. Existing agents were not changed. Collection and the schedule stay off. The note is in `docs/09-site/mkt-09d/report.md`.
- 12.12.2026, TASK-MKT-09D: the mortgage collector skill is prepared in the repository and is not registered in the running OpenClaw gateway. The local gateway and its browser are installed, but Sberbank, VTB and DOM.RF Bank do not open while the Russian Trusted Root CA is untrusted. TLS checks stay on. Network collection and the scheduler stay off. The pilot file now rejects a stale overwrite, keeps a backup and checks its checksum. No bank rate was published. The note is in `docs/09-site/mkt-09d/report.md`.
- 11.12.2026, TASK-MKT-09C: the mortgage monitor can persist pilot observations in a gitignored local file, reject a forged reviewer and keep unconfirmed bank facts off `/mortgage`. VTB pages were read on 11.12.2026; Sberbank and DOM.RF Bank were not reachable from this environment, so their rates were not invented. The scheduler and OpenClaw stay off. The change is on the unmerged draft PR #38.
- 11.12.2026, TASK-MKT-09B: `mortgage-intelligence` is an internal monitor for bank programs. Sources stay manual and are not approved for network collection. The scheduler is off, OpenClaw is not called, and no bank catalogue or test rate is published on `/mortgage`. Catalogue tables stay out of PostgreSQL. The change is on the unmerged draft PR #38.
- 11.12.2026, TASK-MKT-09A: `/mortgage` includes a local preliminary annuity calculator and a two-scenario comparison. The starting figures are an example, not a bank offer. Inputs stay in the browser: no request, storage, analytics or bank API. The rate catalogue is still unpublished. The change is on the unmerged draft PR #38.
- 11.12.2026, TASK-MKT-09: `/mortgage` is an expert page for understanding lending and the payment burden. It uses the mortgage portrait and the document illustration. It does not publish rates, a calculator, a bank catalogue or an application form. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 11.12.2026, TASK-MKT-08: `/land` is an expert page for choosing and checking a plot. It uses the approved portrait and the land illustration. It does not publish a land catalogue, a tariff, a map of a specific plot or a new route. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 11.12.2026, TASK-MKT-07: `/houses` is an expert page for choosing, checking and building a country house. It uses the approved portrait and the two house illustrations. It does not publish a house catalogue, a rate, a calculator or a new route. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 10.12.2026, TASK-MKT-06B: GitHub Pages follows `codex/site-concept-home` through the existing disposable static export. The checked-in Next.js config stays dynamic for Vercel. `main` no longer triggers that workflow, so the 6 December snapshot cannot replace the current commercial pages. The branch is still one ordinary merge behind `main` (`2a7e9ce`, early `/property-check`); it was not force-merged. Preview protection, indexing and forms stay unchanged. The note is in `docs/09-site/mkt-06a/publication-audit.md`.
- 10.12.2026, TASK-MKT-06A: the review address for `codex/site-concept-home` is `https://real-estate-decision-service-git-codex-si-579e4e-eubocharowa-wq.vercel.app`. It follows the latest successful Vercel Preview of that branch and stays behind Vercel SSO. GitHub Pages and `https://real-estate-decision-service.vercel.app` still serve `main` at `2a7e9cef07e50633e83e7dd4451c930d619f0a0a`. Do not retarget or disable Pages, and do not remove Preview protection, without a separate decision. The note is in `docs/09-site/mkt-06a/publication-audit.md`.
- 10.12.2026, TASK-MKT-06: `/secondary` is an expert page for buying and selling an existing apartment. It uses the approved portrait, the interior illustration, and on-page task links. It does not publish a listing catalogue, a price, a sale deadline, or a new complex-deal route. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 09.12.2026, TASK-MKT-05.1: the accepted `/new-buildings` structure stays. The courtyard illustration loads with the page, the seventh check spans the grid, and the life, investment and Tula sections use the agreed client copy. The public catalogue stays unpublished. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 09.12.2026, TASK-MKT-05: `/new-buildings` is an expert page in the services visual language. It does not publish a residential-complex catalogue, prices or filters. ЕИСЖС stays an operator data-entry path, not a public listing. Tula is the first coverage region, not a geography limit. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 09.12.2026, TASK-MKT-04: `/services` now opens with the accepted portrait composition and the heading «Недвижимость. Ипотека. Сделки.». Situation cards link to blocks on the same page. Property and professional cards state the client result and keep the visit, legal, mortgage and investment limits. A reusable community subscribe block uses `publicProfile` and also appears in the footer. Personal Telegram stays separate from the channel. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 09.12.2026, TASK-MKT-03: the live homepage follows the prototype composition. The first screen is text left and `elena-portrait.webp` right. Direction cards on `/` no longer repeat Elena's portraits; those portraits stay on their own pages. Thematic illustrations for houses, land, secondary housing, house construction and a commercial scene are in `public/brand/property/`. They are illustrations, not listings. `about-candidate.webp` is not used. `home-cover.webp` and the logo stay in the brand folder. Forms, POST and indexing stay off. The change is on the unmerged draft PR #38.
- 08.12.2026: approved portraits of Elena are in `public/brand/experts/` and appear on the matching public pages. They are one expert, not additional staff. Object photos, the logo and the homepage prototype stay as they were. The change is local until review; it is not pushed from this step by itself.
- 07.12.2026, TASK-MKT-01B: the confirmed entrepreneur details (ИП Бочарова Елена Юрьевна, ИНН 711804138503, ОГРНИП 324710000082672) are the single public source in `src/site-content/public-profile.ts`. `/privacy` and `/terms` stay drafts. Reading the policy is not consent. The homepage prototype in `docs/09-site/mkt-01/home-prototype.html` was revised and is still not applied to `/`. Correspondence address, processing bases, retention, recipients, localisation and cross-border transfer remain unapproved. Forms, POST and indexing stay off.
- 07.12.2026, later the same day: TASK-MKT-01 critical content fixes are on the unmerged PR #38 branch. `/privacy` and `/terms` are drafts, not an approved policy or offer. The old «Центр Бизнес-Инвестиций» name, the `@CENTR_BIZNES_INVEST` public contact and the service placeholders are removed from those pages. The new homepage is a prototype in `docs/09-site/mkt-01/` and is not applied to `/` until visual acceptance. Forms, POST and indexing stay off.
- 07.12.2026: the owner approved a new public homepage, then rejected the light visual treatment. Commercial pages, the header and the footer use navy `#102337`, deep navy `#0A1929`, gold `#D4B576` and white text. The H1 remains «Помогаем выбрать недвижимость и разобраться в условиях покупки». The same day the owner split the menu into ten real sections: новостройки, вторичное жильё, дома, земельные участки, ипотека, инвестиции, услуги, полезные материалы, об эксперте, контакты. Secondary housing, houses and land are separate pages. Mortgage and services are their own pages, not homepage anchors. Mortgage programs, family mortgage, refinancing and calculators are not published yet. Services are a property check, an onsite visual visit, document accompaniment that is not a legal opinion, and help with a complex deal. Brand banners have no automatic illustration caption; a caption stays only on pictures that can be read as one specific object or skyline. Calls into the closed digital selection are removed from the public chrome. Forms, POST and indexing stay off. The change does not by itself merge to main.

This reconciliation adds no migration, provider configuration, data write, source collection, production deployment or release-gate waiver. Issue #29 is a previously documented narrow priority exception. Any new coding-order conflict still requires an explicit TASK/curator resolution under AGENTS.md; operational preparation for the active TASK-028 is not permission to skip later catalogue/dedup tasks.

This document does not replace `PROJECT.md`, `AGENTS.md`, domain contracts,
source policies, or historical task specifications. It defines the current
implementation sequence from the repository baseline above to a controlled
real-buyer pilot and public beta.

If an active `TASK-XXX.md` conflicts with this document, report and resolve the
conflict explicitly. Do not silently change product semantics or rewrite task
history.

---

## 1. Product destination

«Основание» is not a listings portal and does not merely “help choose.” The
service forms an evidence-backed real-estate decision: it structures the
request, compares relevant options, identifies trade-offs and risks, separates
known facts from claims and unknowns, and states what still requires
verification.

Target journey:

```text
Life task / natural-language request
↓
Structured understanding and confirmation
↓
Relevant shortlist
↓
Personal Match Score + Data Confidence
↓
Reasons, compromises, unknowns and conflicts
↓
Property detail and comparison
↓
User-supplied property / URL when needed
↓
Targeted refresh or expert verification when needed
↓
Evidence-backed result
↓
Decision recomputation
↓
Clear conclusion and next action
```

The first production milestone is not nationwide or full-market coverage. It
is a small, trustworthy, end-to-end decision service with real data, durable
state, evidence provenance, controlled expert workflows, observable failures,
measured source coverage, and a reproducible release gate.

---

## 2. Product and data invariants

These rules are non-negotiable unless the curator explicitly changes product
architecture:

- `Property != Offer`;
- one Property may have multiple Offers;
- do not construct a Frankenstein Offer from incompatible facts across offers;
- `unknown != false` and `unknown != true`;
- `claimed != confirmed`;
- Match Score and Data Confidence remain separate;
- hard criteria remain gates and cannot be compensated by soft criteria;
- AI is not a factual source;
- critical facts require provenance and evidence;
- OpenClaw may collect/extract but cannot rank, confirm facts, decide legal
  cleanliness, or write directly to canonical data;
- source access, automation, storage, display, refresh, attribution, and
  retention permissions remain independent of technical accessibility;
- market source != verification source;
- an official or verification source does not replace marketplace discovery;
- a marketplace listing does not automatically confirm its claims;
- source product priority and source technical-access status are separate
  concepts;
- lack of an open API must not silently remove a mandatory product source;
- the architecture remains geography-neutral even when a pilot dataset is
  local;
- a capability is not implemented “along the way” unless required by the
  active task.

---

## 3. Baseline status

### 3.1 Completed execution stages

The following stages are complete at this document baseline:

- `TASK-023` — unified expert runtime and durable persistence;
- `TASK-024` — deployment/security/documentation hygiene;
- `TASK-024B` — honest GitHub Pages preview;
- `TASK-025` — dynamic staging readiness;
- `TASK-025A` — persisted expert workbench and decision recompute;
- `TASK-025B` — managed staging and external golden flow;
- `TASK-026` — deployed browser golden journey, 9/9 passing at 360, 768,
  and 1280 widths;
- `TASK-027` — operational pilot release gate with verifiable external
  evidence, revision binding, safe subprocess handling, and a deterministic
  machine-readable artifact;
- security hotfix — Next.js and `eslint-config-next` upgraded to `16.3.8`;
  production dependency audit is green at the baseline.

### 3.2 Confirmed repository capabilities

- Next.js + React + TypeScript application with CI;
- deterministic matching with separate Match Score and Data Confidence;
- buyer journey, shortlist, property detail, comparison, expert request,
  workbench/result, and affected-only recomputation;
- PostgreSQL-backed durable application state;
- protected dynamic staging with readiness and browser evidence;
- source-policy and source-readiness boundaries;
- versioned real pilot dataset validation with manually curated real records;
- guarded OpenClaw gateway integration that remains disabled for live
  collection until a source/use case is separately approved and pilot-ready;
- feature flags, kill switches, offline regressions, and operational release
  gate;
- public informational surface and an explicitly demo-only GitHub Pages
  preview.

### 3.3 Current release-gate state

`TASK-027` is complete as infrastructure, but the gate is expected to return
`ready=false` until later roadmap evidence exists. In particular, completion
evidence remains required for the production Evidence Artifact lifecycle,
canonical catalogue, semantic dedup, public/legal readiness, and operational
backup/monitoring/restore.

This is a correct fail-closed state. It is not permission to synthesize PASS
evidence or to begin `TASK-020`.

---

## 4. Source architecture v4

### 4.1 Source roles

Source roles are complementary. They do not imply equal authority and do not
allow facts to be promoted without field-level evidence.

#### MARKET / DISCOVERY

- ЦИАН;
- Авито;
- Домклик;
- Яндекс Недвижимость as an additional channel;
- developer sites;
- contractor/construction-organization sites.

#### NEWBUILD

- ЕИСЖС / наш.дом.рф;
- developer sites;
- ЕРЗ as analytics/reference, not as authoritative Property-fact evidence.

#### IJS

- строим.дом.рф / ДОМ.РФ ИЖС;
- Домклик «Строительство домов»;
- construction-organization and contractor sites.

#### VERIFY

- Росреестр / НСПД;
- ФИАС / ГАР;
- ГИС ЖКХ;
- ФНС;
- НОСТРОЙ where applicable;
- Федресурс / ЕФРСБ;
- КАД Арбитр.

#### FINANCE

- ДОМ.РФ;
- official bank sources.

#### GEO

- Яндекс Карты API or another provider only after licensing and storage review.

### 4.2 Mandatory market core

ЦИАН, Авито, and Домклик are mandatory target market sources for the product.
They cannot be moved to optional/secondary status, removed merely because a
general public search API is unavailable, or replaced by ЕИСЖС or developer
sites.

Each mandatory source requires its own supported-access workstream:

1. official partner/API access;
2. approved source-specific channel;
3. supported user-URL path;
4. operator/manual fallback for a controlled pilot.

A fallback is not equivalent to automated market-search coverage. No source is
described as connected until its supported mode is proven, and no full-market
coverage claim is permitted until coverage is measured.

### 4.3 Source authority and coverage rules

- market sources provide discovery and offer evidence but do not automatically
  confirm Property facts;
- verification sources may confirm specific facts but do not replace the
  marketplace inventory needed to discover Offers;
- registry presence is metadata, not proof of integration;
- a credential reference is not proof that an API works;
- a technically reachable page is not permission to automate, store, display,
  or refresh its content;
- supported access may differ by environment, URL/path scope, entity type, and
  operation;
- source-only share, overlap, duplicates, conflicts, freshness, and segment
  coverage must be measured before making coverage claims.

---

## 5. First-class ИЖС scenarios and future domain boundary

The roadmap includes a first-class scenario:

> «У меня есть участок → хочу построить дом».

A later scenario is:

> «Хочу участок + строительство дома».

The ИЖС extension must introduce explicit domain concepts rather than forcing
construction into ready-property entities:

- `Contractor`;
- `HouseProject`;
- `ConstructionOffer`;
- `ConstructionPackage`;
- `ConstructionScope`;
- `ConstructionTechnology`;
- `ConstructionTimeline`;
- `EscrowEligibility`;
- `ContractorEvidence`;
- `BuildScenario`.

A ready house and a `ConstructionOffer` are not the same product. A project
price is comparable only together with its package/completeness and
`ConstructionScope`; headline prices without scope must not be treated as
equivalent exact prices.

These concepts are planned, not implemented at this baseline.

---

## 6. Authoritative execution order

### DONE

```text
TASK-023
TASK-024
TASK-024B
TASK-025
TASK-025A
TASK-025B
TASK-026
TASK-027
Next.js security hotfix 16.3.8
```

### NEXT

```text
TASK-028
TASK-029
TASK-029B
TASK-029C
TASK-029D
TASK-029E
TASK-029F
TASK-030A
TASK-030A1
TASK-030
TASK-030B
TASK-030C
TASK-030D
TASK-030E
TASK-030F
TASK-030G
TASK-030H
TASK-030I
TASK-031
TASK-031A
TASK-031B
TASK-031C
TASK-031D
OPS-01 through OPS-08
TASK-020
Public beta
```

Business-access work for `TASK-030A` (ЦИАН / Авито / Домклик) may begin in
parallel earlier because partner lead times are external. The coding sequence
does not skip `TASK-028`, `TASK-029`, or `TASK-029B`.

---

## 7. Planned task contracts

### TASK-028 — Production Evidence Artifact lifecycle

Make evidence a durable first-class production asset outside Git.

Minimum boundary:

- object/blob storage;
- immutable artifact identity;
- source URL/reference and source ID;
- collection timestamp and MIME/type metadata;
- checksum such as SHA-256;
- lifecycle state such as `quarantine`, `staged`, `approved`;
- private-by-default access for user documents;
- retention policy;
- linkage from `FieldEvidence` / source snapshots;
- no public document URL by default;
- no direct canonical write from raw collection output.

Exit: an artifact can be stored, validated, referenced, audited, retained, and
access-controlled without committing raw evidence to Git.

### TASK-029 — Canonical catalogue transition

Move real pilot Property/Offer/Source/Evidence data into durable canonical
storage while preserving curated import as a controlled ingestion path.

Required: explicit Property and Offer persistence, source/evidence links,
versioned import, provenance preservation, and no merging of commercial Offer
differences into Property.

### TASK-029B — Semantic dedup / identity resolution

Detect the same physical Property under different identifiers while preserving
distinct Offers. Cover different sources and IDs, multiple prices, same-layout
different-unit protection, user-URL duplicates, false-merge protection, and
reviewable ambiguous conflicts.

Large dataset expansion cannot precede this exit criterion.

### TASK-029C — API / credential inventory

Record credential references and integration status without storing secret
values in this roadmap or repository.

Minimum inventory:

- `OPENAI_API_KEY`;
- OpenClaw model-provider credential;
- `REDS_OPENCLAW_GATEWAY_TOKEN`;
- CIAN access credential;
- Avito partner credential;
- Domclick credential;
- Yandex Maps API key;
- other actually purchased/available credentials.

Allowed statuses:

- `ACTIVE_AND_USED`;
- `AVAILABLE_NOT_INTEGRATED`;
- `PENDING_PARTNER_ACCESS`;
- `UNUSED_REVOKE`.

An available key remains not integrated until an allowed runtime path and
provider smoke test prove its use.

### TASK-029D — Parser quality benchmark / OpenAI decision

Benchmark 30–50 real, anonymized requests. Measure:

- must/exclude accuracy;
- missed hard criteria;
- false hard criteria;
- unknown preservation;
- contradiction detection;
- fuzzy Russian handling;
- ИЖС requests.

Add an OpenAI/LLM parser only if the benchmark demonstrates a material need.
If added, require a schema-constrained adapter, deterministic validation,
fallback behavior, and a cost cap. The model does not become a factual source.

### TASK-029E — ИЖС domain extension

Introduce the domain concepts listed in section 5. Keep ready homes,
`HouseProject`, and `ConstructionOffer` distinct. Model packages and scope so
prices are not compared independently of completeness.

### TASK-029F — Source Registry v2

For each source store at least:

- source ID;
- role/category;
- supported entity/property types;
- domains;
- access method;
- automation rights;
- storage rights;
- display rights;
- refresh rights;
- attribution;
- retention;
- `credential_ref`;
- environment;
- URL/path scope;
- rate limits;
- freshness policy;
- evidence contract;
- `reviewed_at`;
- production approval.

Unknown or missing policy fields remain fail-closed.

### TASK-030A — Core Market Access Program

ЦИАН, Авито, and Домклик are all mandatory. Create a separate access dossier
for each:

```text
docs/06-data-collection/access-dossiers/<source>.md
```

Each dossier covers:

- official API/partner channel;
- market-search scope;
- credential process;
- pricing/limits;
- storage/display/refresh rights;
- attribution;
- permitted property types;
- commercial-use status;
- sandbox/test availability;
- partner response;
- final integration decision.

Absence of partner access may produce a blocker or an approved bounded
fallback; it does not make the source optional and does not permit broad
crawling.

### TASK-030A1 — Mandatory Source Coverage Gate

A mandatory source is not connected merely because it appears in the registry.

For each mandatory source prove:

- registered;
- policy reviewed;
- supported mode exists;
- credential/config status known;
- adapter or manual path proven;
- freshness mode known;
- evidence/provenance produced;
- health/smoke status known.

Minimum coverage gate:

- ЦИАН;
- Авито;
- Домклик;
- ЕИСЖС;
- at least one developer source;
- at least one ИЖС source.

OpenClaw readiness is a separate block:

- gateway configured;
- collector skill available;
- model provider configured;
- credential present;
- approved source/use case exists;
- live smoke passed.

API readiness is also separate:

- `credential_ref` exists;
- runtime secret configured;
- provider reachable;
- scope valid;
- billing/limits known;
- integration smoke passed.

Registry-only status must never satisfy this gate.

### TASK-030 — Real pilot dataset expansion

Begin only after canonical storage and semantic dedup.

Targets:

1. first 20–30 real Properties;
2. then 30–50 physical Properties / approximately 40–70 Offers where evidence
   permits.

Include newbuild, secondary, ready houses, multiple Offers, market-core
examples, unknown/conflict/stale cases, financing, duplicate identity, hard
fail, and critical unknown cases.

### TASK-030B — Multi-source coverage proof

Measure rather than assume:

- unique eligible Offers by source;
- overlap;
- source-only share;
- duplicate rate;
- price conflicts;
- freshness;
- segment coverage.

Do not publish an unverified percentage of market coverage.

### TASK-030C — OpenClaw LIVE vertical slice

Required flow:

```text
approved source
→ Collection Plan
→ OpenClaw Gateway
→ real-estate-collector
→ staged result
→ Evidence policy
→ validation
→ normalization
→ identity/dedup
→ canonical
→ matching
```

Rules:

- exact target URLs only;
- no arbitrary crawling;
- no CAPTCHA/auth bypass;
- no direct canonical write;
- no ranking or verification promotion by OpenClaw;
- bounded timeout/output/cost;
- no secrets in logs.

At this baseline OpenClaw is not live. This task cannot begin without the
approved source/use-case and readiness evidence in `TASK-030A1`.

### TASK-030D — Real source-discovery agent

Use for discovery of regional sources, new developers, and ИЖС contractors.

```text
discovery
→ candidate dossier
→ human review
→ Source Policy
→ registry
→ collector approval
```

Discovery must never auto-promote a source to production.

### TASK-030E — Live user URL ingestion

Provide real supported paths for ЦИАН, Авито, Домклик, and developer URLs,
plus an unsupported-source fallback.

Required safety: SSRF protection, redirect limits, private-IP block,
size/type limit, timeout, provenance, and dedup against canonical data.

### TASK-030F — Targeted refresh runtime

Minimum scope:

- price;
- availability;
- permitted promotions;
- financing where policy allows;
- stale detection;
- bounded queue and controlled retries;
- source health;
- evidence;
- affected-only recomputation;
- kill switch.

### TASK-030G — ИЖС contractor/project search proof

Prove the end-to-end scenario:

> «Есть участок, хочу дом 120 м², 3 спальни, до X млн, въехать до Y».

Compare permitted data from строим.дом.рф, Домклик contractor/project paths,
approved contractor sites, and ready houses as an alternative scenario.

### TASK-030H — Verification vertical slice

For a market Offer:

```text
Market Offer
→ Property identity
→ FIAS
→ NSPD/Rosreestr
→ project/building source
→ FNS
→ finance source
→ evidence
→ Data Confidence
```

For a Contractor, use FNS, НОСТРОЙ where applicable, Федресурс, КАД Арбитр,
and platform evidence. Each verification result remains field-scoped and does
not silently overwrite conflicts.

### TASK-030I — Durable pilot telemetry

In-memory telemetry is insufficient. Add persistent, privacy-safe telemetry
for funnel, shortlist, comparison, URL ingestion, expert flow, recompute, and
recoverable errors.

Do not store raw user-request text, documents, contact data, or secrets in
telemetry.

### TASK-031 — Complete public product surface

The public product must include:

- «Опишите задачу»;
- «У меня уже есть варианты»;
- ready-house scenario;
- ИЖС scenario only after `TASK-030G` is ready;
- source-coverage disclosure;
- methodology;
- FAQ;
- clearly labelled demo cases.

Primary buyer-facing copy should use “формируем решение,” “проводим проверку,”
“сопоставляем варианты,” “выявляем риски,” and “формируем вывод,” rather than
“помогаем” as the main product formula.

### TASK-031A — Expert operator access + notifications

Add trusted operator authentication/authorization and bounded notifications
around the existing expert workflow. Operator identity configuration is not a
substitute for HTTP authentication.

### TASK-031B — Privacy/legal/metadata

Complete privacy treatment for buyer/journey/expert data, consent boundaries,
operator/legal details, contact channels, canonical production URL, sitemap,
robots, and indexation rules. No placeholder legal/service copy may be indexed
in public production.

### TASK-031C — Abuse/rate-limit/public API hardening

Define and enforce public API abuse controls, rate limits, payload limits,
safe diagnostics, and operational response procedures without weakening
owner/access boundaries.

### TASK-031D — Paid expert-service commerce

Only after service scope, pricing, SLA, legal terms, access control, and result
boundaries are approved, implement the paid-service boundary. Do not infer
commercial terms or launch paid requests earlier.

---

## 8. Operational readiness gates

Operational readiness is explicit release evidence, not an assumption derived
from successful hosting.

### OPS-01 — Production environment

Managed production runtime, database/pooling, environment separation, and
readiness proof.

### OPS-02 — Secrets

Secret inventory, least privilege, rotation/revocation, no client/log/artifact
leakage, and validated runtime references.

### OPS-03 — Backup/restore

Backup policies for PostgreSQL and evidence storage plus an actual restore
drill with recorded evidence.

### OPS-04 — Monitoring

Privacy-safe structured errors, health/readiness, source health, queue health,
alerts, and ownership/runbooks.

### OPS-05 — Deploy/rollback/kill-switch drill

Prove deploy, rollback, feature-disable, source-disable, and incident-stop
paths rather than relying only on documentation.

### OPS-06 — GitHub governance / branch protection

`main` must have required CI and PR governance before public beta. Direct
unreviewed changes must not bypass the release process.

### OPS-07 — Domain

Production domain, DNS, TLS, canonical URL behavior, and metadata validation.

### OPS-08 — Cost guardrails

Budgets and limits for hosting, database, storage, maps/APIs, model providers,
OpenClaw execution, notifications, and expert operations.

All OPS items become verifiable release-gate evidence. Operational
backup/monitoring/restore remains a hard blocker until proven.

---

## 9. TASK-020 — Controlled Real Buyer Pilot

`TASK-020` remains the authoritative pilot-execution specification and stays
last before public beta.

Pilot begins only after the operational release gate reports `ready=true`,
except for the already documented curator override if it is deliberately used
for its existing smaller internal/friendly cohort. This plan does not broaden
or reinterpret that override.

Recommended waves:

```text
Wave 1: 3–5 users
↓
review evidence and critical issues
↓
Wave 2: 5–10 users
↓
review again
↓
expand only by explicit decision
```

Stop expansion for any critical issue, including a hard criterion violation,
inconsistent Match Score, claimed-as-confirmed presentation, source-policy
bypass, private-data leakage, incorrect Property/Offer merge, or unauditable
expert overwrite.

Public beta follows only after pilot evidence is reviewed and the release gate
is rerun for material changes.

---

## 10. Go / no-go rules

### GO

- continue the current architecture and close gaps in place;
- keep Property, Offer, Evidence, matching, and confidence semantics separate;
- build Evidence Artifact storage before canonical scale-up;
- establish canonical storage and semantic dedup before large dataset growth;
- pursue mandatory-source access dossiers in parallel where external lead time
  requires it;
- measure multi-source coverage before making coverage claims;
- add APIs, OpenClaw, discovery, URL ingestion, refresh, and verification only
  through their explicit policy/readiness gates;
- begin `TASK-020` only through the operational release gate or the existing
  explicitly documented curator override.

### NO-GO

- no registry-only claim that a source is connected;
- no market-wide coverage claim without measurement;
- no silent removal or demotion of ЦИАН, Авито, or Домклик because access is
  difficult;
- no replacement of mandatory marketplace sources by one official source or
  developer sites;
- no OpenClaw live collection without an approved source/use case;
- no API key considered integrated until a runtime smoke test passes;
- no broad crawling to compensate for missing partner access;
- no CAPTCHA/auth bypass;
- no large dataset before canonical storage and semantic dedup;
- no raw evidence repository in Git as the production evidence store;
- no LLM promotion of facts or direct canonical writes;
- no ИЖС feature claim before its domain and vertical slice are implemented;
- no real-buyer pilot while hard blockers remain;
- no public beta without required CI/PR governance, privacy/legal readiness,
  and operational evidence.

---

## 11. Decisions and external dependencies still requiring evidence

Do not silently invent decisions about:

- partner/API access for ЦИАН, Авито, and Домклик;
- commercial terms, pricing, quotas, storage/display/refresh rights;
- approved ИЖС sources and contractor-verification scope;
- geo-provider licensing and storage rights;
- actual API/model/OpenClaw credential availability and use;
- evidence/object-storage provider and region;
- production hosting/database regions;
- expert scope, pricing, turnaround/SLA, notifications, and commerce;
- privacy/legal wording, operator details, contact channels, and final domain;
- pilot expansion and public-beta timing.

Record unknowns as blockers or open decisions. Do not describe credentials,
source access, OpenClaw live execution, ИЖС capability, or market coverage as
working before their task-specific evidence exists.

---

## 12. How to use this plan

Before starting the next implementation task:

1. check actual `main` HEAD and working tree;
2. review prior task evidence and release-gate state;
3. select the first incomplete task in section 6;
4. create one atomic task specification for that gap;
5. do not implement later phases “while here”;
6. run the task-required checks and build;
7. report exact evidence, limitations, and the next dependency;
8. review the diff before commit/push;
9. update this plan only when completion, order, or an explicit curator decision
   changes the source of truth.

At this baseline the next coding task is **TASK-028 — Production Evidence
Artifact lifecycle**. `SYNC-ROADMAP-v4` changes documentation only and does not
start that task.

## Static parallel slice — 2026-11-13

[TASK-MKT-005A](../../tasks/TASK-MKT-005A.md) implements only the expert profile
and direct public contacts from the approved
[unified plan v4.5](osnovanie-unified-business-marketing-delivery-v4-2026-11-12.md).
It does not replace that plan or its order: MKT-05A, then autopublishing, then
MKT-01. [PR #34](https://github.com/eubocharowa-wq/real-estate-decision-service/pull/34)
now contains main `b30810ed1ccddbdec71a7b6b17abcc2f834cb83c`. The earlier review
was made on the PR #32 base. Two social posts remain unsent drafts.
It does not change intake, indexing, production or the technical sequence:
TASK-028 remains ACTIVE / NOT COMPLETED; TASK-029 has not started.
This records the bounded parallel work, not a release waiver or completion
of the full expert, legal, infrastructure or social-publishing packages.
