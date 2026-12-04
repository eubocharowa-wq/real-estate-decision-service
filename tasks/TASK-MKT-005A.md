# TASK-MKT-005A — Эксперт и прямая связь

## Scope and authorization

Bounded static slice of MKT-05 in the approved unified plan v4.5,
`docs/08-roadmap/osnovanie-unified-business-marketing-delivery-v4-2026-11-12.md`,
sections 5.4 and 19. The plan itself stays unchanged: this slice does not
start autopublishing, MKT-01 or the technical sequence.
Owner instruction on 2026-11-13: recheck the plan and return to implementation
of the website and social promotion.

Current base: main after PR #31, `b30810ed1ccddbdec71a7b6b17abcc2f834cb83c`.
The original implementation was prepared on PR #32,
`3eddfd3c79b66350ba5b40e798d1d381dd3661a2`.
TASK-028 stays ACTIVE / NOT COMPLETED; TASK-029 has not started.

## Acceptance criteria

- `/about` identifies Елена Бочарова and the current brand, with the owner's
  stated 15 years in real estate and higher legal education. No invented
  credentials, career dates, verified diploma, cases or guarantees.
- Home includes a compact expert block while preserving the digital product.
- A visible contact link in desktop/mobile navigation and footer reaches
  `/about#contacts` without a request, journey, account or form submission.
- Telephone, direct expert Telegram, VK community `231315767`, and the primary
  Telegram channel use shared, confirmed public configuration. Personal
  contact and community links have distinct labels.
- No new email, office address, opening hours or portrait is invented.
- Existing legal contact text remains outside this slice: the email spellings
  in old materials conflict, and legal/operator documents need separate review.
- No API, database, intake guard, source policy, release gate or indexing
  change. About stays noindex and outside the sitemap; Pages stays no-submit.
- Two separate reviewable social drafts use the same expert facts and direct
  contact. They are not sent, scheduled or described as published.
- Check navigation, anchor, profile facts, absence of forms and static export;
  run format, typecheck, lint, tests, build, link check and visual review.

## Deliberate limits / dependencies

This is not all of MKT-05: dedicated `/contacts`, approved portrait, complete
public visual refresh, expert service/pricing pages, legal/operator packet,
production domain, analytics and verified publisher remain separate work.
No infrastructure is provisioned and no production data is touched.

## Verification checkpoint — 2026-11-13

- Focused public UI / intake privacy: 57 passed.
- Full suite: 1086 passed, 44 skipped (database-dependent tests need PostgreSQL).
- Format, typecheck, lint, normal Next build and diff check: passed.
- Disposable Pages export: 21 HTML pages, every internal link resolves.
- Preview review at 1363 CSS px: home expert block, direct contact transition,
  profile, community targets and absence of a main form checked. Two visual
  defects found and corrected: orphan header CTA and contact kicker overlap.
- Responsive review of the corrected Preview at 1363, 779 and 340 CSS px:
  no horizontal overflow; narrow navigation reveals Contacts; its link reaches
  the contact section; contact actions fit; home expert block uses one column
  at 340 px. Narrow widths used normal Chrome zoom, not a cropped screenshot
  or a physical-phone test. Browser zoom was restored after review.
- Reviewed code commit: `bbcf357ca8983c40479953dca342e4492b8b4492`;
  Vercel Preview READY; GitHub CI #211 success. Later report-only edits do not
  change that runtime tree. PR #34 remains Draft for owner review.
- Social content remains two unsent drafts. No publisher capability was added.
