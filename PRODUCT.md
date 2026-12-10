# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers in AI-enabled product teams, business-technology consultancies, system integrators, enterprise technology groups and digital transformation teams. Their situation: screening early-career candidates quickly, often across mixed technical and business roles. Their job: decide within a few minutes whether this candidate can connect requirements, implementation and verification and is worth an interview.

## Product Purpose

A one-page portfolio that makes Ferdinand Lauren's way of thinking legible to a recruiter: how he observes a real process, derives rules, designs AI or software behavior, and verifies it against evidence. Success = interview invitations for internship, trainee and junior positions in AI solutions, AI automation, business systems analysis, IT business analysis or technology implementation. The site must read as the work of an early-career professional, not a senior engineer or established AI architect.

## Positioning

Early-career AI and business-systems professional who documents the full reasoning chain (observation → requirements → system rules → verification) and can show the artifacts (PRD, state machines, UAT scenarios, tested AI workflows, an interactive decision simulator). The portfolio connects applied AI projects with process analysis rather than presenting technology as a list of tools.

## Operating Context

The site is sent as a link in job applications and on the CV. It must work when skimmed top to bottom in under three minutes, when read deeply, and when printed or read without JavaScript. Content is maintained by editing one JSON file per project in `src/data/projects/`; adding a project must not require design changes.

## Capabilities and Constraints

- Astro 5 static output; no heavy JS dependencies; deploys to Vercel (root base path).
- All site content in English.
- One JSON file per project under `src/data/projects/`; featured project gets a case-study page at `/work/<slug>/`.
- The Decision Lab (4 scenarios) runs client-side from `src/lib/decision-lab.mjs` and degrades to a readable table without JS.
- GYM-QR is an independent, observation-based concept, not client work; this boundary is part of the content and must stay visible.
- No fabricated metrics, clients, or outcomes anywhere on the site.

## Brand Commitments

- Name: Ferdinand Lauren. Location line: "Bandar Lampung, Indonesia".
- Contact: the portfolio URL is the only public contact channel. LinkedIn and GitHub remain profile links. CV link is configurable and hidden while null.
- The user pinned https://andrewreff.com/ as the visual direction reference (editorial confidence, oversized name, concise project index). It is a direction, not a layout to copy.
- Dealbreaker (user's words): anything that looks like a template or AI slop.

## Evidence on Hand

- GYM-QR repository: PRD v1.2 (1,166 lines), UAT with 15 scenarios AT-01..AT-15 (execution evidence column empty, must not be presented as executed), 118 tests, Pint clean, PHPStan clean and a passing build at the last documented check. PHP and Composer were unavailable in the audit environment, so these PHP checks were not rerun for the portfolio update.
- PromptScope repository: 329 Vitest tests passing in the December 2026 verification run, typecheck and lint in the check command, Demo Mode, and documented accessibility and responsive checks. Portfolio claims remain tied to the repository README, testing report and rerun.
- LKY-chatbot repository: evidence-grounded RAG with verbatim quote verification, extractive fallback and documented evaluation limits.
- MarketPulse repository: independent property-news and content workbench. Repository ownership is verified; commit author identity is not linked to the GitHub account, so no individual line-authorship claim is made.
- Business Intelligence Dashboard: documented unit, browser and API tests; no AI service and no claimed business outcome.
- Supporting repos (coursework): Prak_WebLanjut, wuish, UAS-DSP, DSP, BMI_Calculator, pastebin.
- No CV PDF yet. No photography of the subject. No testimonials.

## Product Principles

1. Thinking first: every section serves the narrative observe → analyze → define rules → verify.
2. Honesty as a feature: concept labels, unvalidated assumptions, and limits are stated on the page, not hidden.
3. Content is data: narrative and facts live in JSON; design never hardcodes project claims.
4. Quiet confidence: editorial typography and structure carry the identity; motion supports comprehension, never decorates for its own sake.

## Accessibility & Inclusion

WCAG AA contrast as floor; full keyboard operability including the Decision Lab; `prefers-reduced-motion` respected; readable without JavaScript.
