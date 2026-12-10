# Ferdinand Lauren, The Systems Workbench

A static portfolio for entry-level AI solutions, business systems analysis, automation and technology
implementation roles. Built around two deep case studies (PromptScope and GYM-QR), five supporting AI
and business-system builds, a four-stage working approach, and an interactive Decision Lab.

Stack: Astro 5, static output, no UI framework, no CSS framework. Three routes.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve dist/
npm test         # Decision Lab rule tests (node --test)
```

Node 22+ (built and tested on Node 24.13.1).

## Structure

```
src/
  data/site.json                 # name, positioning, contact, the 4-stage working approach
  data/projects/gym-qr.json      # the GYM-QR case study (all copy + evidence + metrics)
  data/projects/prompt-scope.json # the PromptScope case study (problem, constraints, design, verification)
  data/projects/supporting.json  # the "also in the drawer" list, one entry per project
  data/work.json                 # curated index: featured entry + six selected projects
  docs/audits/                   # LinkedIn and GitHub audit reports plus ready-to-use copy
  lib/promptscope-lab.mjs        # decision rules used by the Lab, plus the 4 PromptScope scenarios
  components/Approach.astro      # selectable observe → define → design → verify panels
  components/CaseFileTeaser.astro# the featured case file band on the home page
  components/CaseStudy.astro     # the GYM-QR document at /work/<slug>/
  components/PromptCaseStudy.astro # the PromptScope document at /work/<slug>/
  components/DecisionLab.astro   # scenario switcher + decision traces
  components/SelectedWork.astro  # editorial rows for the remaining projects
  layouts/Base.astro             # masthead, footer, metadata, progressive chrome
  pages/index.astro              # desk, approach, case file, lab, AI, work, about, contact
  pages/work/[slug].astro        # /work/<slug> for every project JSON except supporting.json
  styles/global.css              # tokens, chrome, case-study document, Decision Lab
  styles/opening.css             # home-page sections
tests/decision-lab.test.mjs      # asserts the Lab's rules against the PromptScope behaviour
tests/lab-navigation.test.mjs    # deep link, keyboard, announcements and browser Back
public/fonts/                    # self-hosted Schibsted Grotesk, Instrument Serif, Red Hat Mono
```

Adding a project: drop a JSON file in `src/data/projects/` following the shape of `gym-qr.json`.
It gets a `/work/<slug>` page automatically. Adding a coursework item: one entry in
`supporting.json`. No design file needs touching.

## Design system

- **Concept:** a workbench where observations become requirements, requirements become system
  behaviour, and behaviour is examined through verification.
- **Colour:** warm paper (`#f3f0e7`), deep forest (`#173a2b`), ink (`#191913`), muted grey, and
  acid-lime (`#d8f26a`) reserved for active states and evidence markers.
- **Type:** Instrument Serif for statements, Schibsted Grotesk for body and UI, Red Hat Mono for
  labels, IDs and annotations. All three are self-hosted in `public/fonts/`.
- **Layout:** an editorial twelve-column feel built with CSS grid, hairline rules, asymmetric
  sections and generous whitespace. No cards grid, no gradients, no 3D.
- **Motion:** only two small state transitions (scenario/stage switching) plus a scroll progress
  line. `prefers-reduced-motion` removes them.

## Decision Lab

`src/lib/promptscope-lab.mjs` re-implements four documented PromptScope rules: Demo Mode when no
provider key is usable, provider fallback and labelled local drafts, unknown interview answers
recorded as assumptions, and the server-computed overall score. The Lab applies those rules in the
browser and labels each case as verified in code + test. It does not run the Next.js application or
call a provider, and says so on the page. Without JavaScript, all four cases remain readable and the
scenario buttons are hidden.

## Deploy (Vercel)

The production site is `https://ferdinandlauren.vercel.app/`. Vercel builds the static Astro output
with `npm run build` and publishes `dist/`. The canonical Astro site URL is set in `astro.config.mjs`.

## Evidence rules this site follows

- The GYM-QR project is labelled a self-initiated concept everywhere. It is never described as
  client work, and no business result is claimed.
- The GYM-QR page quotes the repository's current status document: 1,166-line PRD, 15 acceptance
  scenarios, 118 documented tests, Pint clean, PHPStan clean and a passing build at the last recorded
  check. The page states that PHP and Composer were unavailable in the audit environment, so those
  PHP checks were not rerun for this site update.
- MarketPulse ownership is verified at repository level: the public repository belongs to
  FerdinandLauren and the authenticated account has admin access. Its commit author identity is a
  local project identity, not linked to the GitHub profile, so the site does not use it as proof of
  individual line authorship.
- The Decision Lab re-implements the documented rules; it does not run the application or call a
  provider.
- AI is presented as a reviewed drafting tool. No time saving, prompt history or line ratio is
  claimed.
- Nothing is invented to fill a gap. Missing information is marked in the data files, not faked.

## Contact data (centralised in src/data/site.json)

Filled: `website`, `linkedin`, `github`. The portfolio URL is the only public contact channel.
LinkedIn and GitHub remain profile links. The website URL is emitted as Person structured data.

Still optional: `cv`, currently `null`, so no CV link is rendered at all (no dead button). Put the
PDF in `public/` and set `cv` to `"/cv-ferdinand-lauren.pdf"` when it exists.

Also check: `location` ("Bandar Lampung, Indonesia"), `education`, `educationStatus` ("Completed")
and `availability`.

In `src/data/projects/gym-qr.json`: `period` ("2026"), `status`, and the copy under
`observe` / `analyse` / `reflect`, which should sound like you.

## SEO / machine-readable

`public/llms.txt` summarises the site for AI assistants, and every page emits Person JSON-LD plus
Open Graph and Twitter card metadata.

## Mobile experience (`<= 760px`, portrait)

Phones get the same portfolio twice, chosen once per session and switchable from the Explore sheet
or the "Change experience" chip:

- **Interactive 3D (default).** A compact fixed 3D band (46 px top, `clamp(210px, 34svh, 300px)`
  tall) and one floating glass window at a time, overlapping the lower edge of the workspace. The
  window is not a scroller: the page scroll is the only scroll container, and it translates the
  document inside the window, hands the window to the next section at the end of that section's
  range, and moves the camera to the section's object (poses in `src/lib/desk/scene.js`). Every
  window keeps a discreet **Back to workspace** rail at its top; scrolling forward or back is
  always enough on its own. Object taps, the Explore sheet, in-page anchors and the HUD all go
  through the same controller in `src/pages/index.astro`.
- **Classic.** The same desk behind the hero as a non-interactive backdrop, held at the overview
  pose and faded out as soon as the hero leaves the screen; the documents are the repository's
  plain paper layouts. Without WebGL the desk never appears and the documents are unchanged.

Desktop and landscape keep the original full-stage cinematic scroll. The colophon is hidden in the
phone 3D experience (its links live in the Contact window and the Explore sheet).

## Verification performed (10 Dec 2026)

- `npm run build`: 3 pages built (`/`, `/work/gym-qr/`, `/work/prompt-scope/`), no errors.
- `npm test`: 15 tests pass (Lab rules, deep link and keyboard states).
- Playwright checked all three routes at 1440, 390 and 360 px: every response was 200,
  `scrollWidth === viewport`, every same-page anchor resolved and there were no console or page
  errors.
- Playwright interaction checks passed for the Decision Lab keyboard selection, scene navigation,
  first-visit experience selector, Classic and Interactive 3D switching, Explore dialog and Change
  experience dialog.
- All five supporting project entries render in the home document.
- The first build attempt hit a Windows temp-file permission error in esbuild. Re-running with a
  workspace-local temporary directory produced a clean build.

Not performed: cross-browser testing beyond Chromium, Lighthouse scoring, screen-reader testing,
and a manual UAT run of the GYM-QR system itself. The GYM-QR PHP suite was not rerun because PHP and
Composer are unavailable in this environment.
