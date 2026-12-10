# Personal Brand Audit

Audit date: 10 December 2026

## Executive summary

The three public profiles now have enough evidence to support one coherent identity:

AI Solutions and Business Systems Analyst, early career, with practical work across applied AI, prompt engineering, requirements, process automation, system analysis and implementation.

The main inconsistency was structural rather than technical. LinkedIn had the right broad headline but no Experience section, an incomplete education label, four skills and no Featured work. GitHub had almost no profile-level positioning. The portfolio still described an undergraduate with no industry experience and used outdated GYM-QR test figures.

The local portfolio has been updated. The approved portfolio contact website has been added to LinkedIn Contact info and the GitHub website field. Other LinkedIn and GitHub changes remain PROPOSED until explicitly approved.

## LinkedIn audit

Status: VERIFIED current state. Proposed copy is PROPOSED and not saved.

Full copy and recommendations are in [linkedin-profile-copy.md](./linkedin-profile-copy.md).

Verified findings:

- Canonical URL: https://www.linkedin.com/in/ferdinand-lauren/
- The older URL ending in `3853b5375` is not the current public profile slug shown by LinkedIn.
- Current headline: Computer Science Graduate | Applied AI & Prompt Engineering | Business Process & Systems Analysis | Workflow Automation
- Current About: credible direction, but limited evidence and no explicit working method.
- Location: Tanjungkarang-Telukbetung, Lampung, Indonesia.
- A private contact email is present in LinkedIn contact information. It must not be displayed publicly under the approved contact decision.
- Contact website: https://ferdinandlauren.vercel.app/ (Portfolio), APPROVED and PUBLISHED.
- Profile photo: present.
- Background banner: absent.
- Experience: empty.
- Education: Universitas Lampung, Undergraduate, Computer Science, 2022 to 2026.
- Skills: four skills, mostly design and data terms.
- Featured, Projects, Licenses and certifications, and Recommendations: empty.
- Open to work: recruiters only, with on-site, hybrid and remote selected.

Recommended identity:

AI Solutions & Business Systems Analyst | Applied AI, LLM Workflows & Process Automation | Computer Science Graduate

Critical updates:

1. Add the internship and teaching experience.
2. Change the education degree type to Bachelor's degree, then show completion only after confirming the end date.
3. Add AI, requirements, systems and automation skills.
4. Populate Featured with the portfolio and strongest projects.
5. Keep the AirNav title neutral until the official designation is verified.

## GitHub audit

Status: VERIFIED current public state. The approved contact website is PUBLISHED. Other profile and repository changes are PROPOSED and not applied.

Full recommendations and ready-to-use profile README are in [github-profile-audit.md](./github-profile-audit.md) and [github-profile-README.md](./github-profile-README.md).

Verified profile state:

- Account: FerdinandLauren
- Display name, bio, company and location: empty
- Website: https://ferdinandlauren.vercel.app/ (APPROVED and PUBLISHED)
- Public email: empty
- Public repositories: 22
- Followers: 4

Recommended profile:

- Display name: Ferdinand Lauren
- Bio: Computer Science graduate building practical AI and business systems. Prompt engineering, LLM workflows, requirements analysis and process automation.
- Location: Bandar Lampung, Indonesia
- Website: https://ferdinandlauren.vercel.app/
- Public email: empty. APPROVED. The portfolio website is the only public contact channel.

Recommended pins:

1. Prompt-Scope
2. LKY-chatbot
3. GYM-QR
4. Market-Pulse
5. Business-Intelligence-Decision-Support-Dashboard
6. business-analyst-workbench

MarketPulse inclusion is APPROVED by the profile owner. The full pin order remains PROPOSED.

## Portfolio audit

Status: IMPLEMENTED and VERIFIED locally. Not deployed.

### Positioning

The hero and About now describe an early-career AI and business-systems professional instead of an undergraduate targeting ERP roles only. The Observe, Define, Design, Verify sequence remains the differentiator.

### Education and experience

- Removed "Computer Science undergraduate".
- Removed "2022 cohort" from rendered content.
- Removed "I have no industry experience yet".
- Changed education to completed status.
- Added TOEFL Unila score 527 to the About facts.
- Changed AirNav's role to the neutral title Internship and stated that the official designation is pending.
- Expanded the experience copy around information management, requirements documentation, application design support, SOP development, teaching assistance and media work.

### Projects

- Kept PromptScope as the featured case study.
- Corrected GYM-QR from the stale 130 tests and one PHPStan error claim to the current repository status: 118 documented tests, PHPStan clean, Pint clean and a passing build at the last recorded check.
- Added The LKY Perspective as an evidence-grounded AI project.
- Added MarketPulse as an independent AI content workflow.
- Preserved Business Analyst Workbench, Arunika Flow and the BI Decision Support Dashboard.

### Metadata and machine-readable copy

- Updated page title, description and Person structured data.
- Added `knowsAbout` topics for AI solutions, prompt engineering, LLM integration, business systems analysis, requirements, automation and system analysis.
- Updated the desk contact card, `llms.txt` and the canonical LinkedIn URL.
- Replaced the public email with the portfolio URL in the contact section, footer, desk contact card, metadata, structured data and `llms.txt`.
- Added canonical and Open Graph URLs for the Vercel production site.

### Modified files

- `src/data/site.json`
- `src/data/journey.json`
- `src/data/work.json`
- `src/data/projects/gym-qr.json`
- `src/data/projects/prompt-scope.json`
- `src/pages/index.astro`
- `src/layouts/Base.astro`
- `src/lib/desk/scene.js`
- `src/lib/promptscope-lab.mjs`
- `src/styles/desk.css`
- `src/components/CaseStudy.astro`
- `src/components/CaseFileTeaser.astro`
- `astro.config.mjs`
- `.gitignore`
- `public/llms.txt`
- `README.md`
- `PRODUCT.md`
- `docs/audits/linkedin-profile-copy.md`
- `docs/audits/github-profile-audit.md`
- `docs/audits/github-profile-README.md`
- `docs/audits/2026-12-10-personal-brand-audit.md`

## Project ownership verification

| Project | Status | Evidence |
|---|---|---|
| Prompt-Scope | VERIFIED | Public repository owned by FerdinandLauren; commits use the GitHub-linked identity; 329 tests passed in the December 2026 rerun |
| GYM-QR | VERIFIED | Public repository owned by FerdinandLauren; commits use the linked email; detailed PRD and acceptance scenarios present |
| LKY-chatbot | VERIFIED | Public repository owned by FerdinandLauren; commits use the GitHub noreply identity; screenshot and tests present |
| business-analyst-workbench | VERIFIED | Public repository owned by FerdinandLauren; commits use the linked email; tests present |
| Business-Intelligence-Decision-Support-Dashboard | VERIFIED | Public repository owned by FerdinandLauren; commit author identity is local but repository and documentation are present |
| Market-Pulse | VERIFIED at repository level | Public repository owned by FerdinandLauren and authenticated account has admin access; commits use `MarketPulse Dev <dev@marketpulse.local>`, which is not linked to the GitHub account |

MarketPulse may be described as an independent project owned by the account, but individual line authorship should not be claimed until the commit identity is linked or another contribution record is supplied.

## Test and QA results

### Portfolio

- `npm test`: PASS, 15 tests.
- `npm run build`: PASS, 3 static pages.
- Public email scan in the production output: PASS, no Gmail address or `mailto:` link.
- Initial build attempt: environment failure because esbuild could not remove a Windows temp file.
- Build retry with a workspace-local temporary directory: PASS.
- Playwright route audit: PASS, 12 route and viewport checks across 1440, 768, 390 and 360 px.
- Playwright route audit result: all responses 200, no horizontal overflow, no broken same-page anchors, no empty links, no console errors and no page errors.
- Playwright interaction audit: PASS, 13 checks covering Decision Lab keyboard selection, scene navigation, experience selector, Classic and Interactive 3D switching, Explore dialog, Change experience dialog and all supporting project entries.
- Contact-only deployment: commit `86ef6a6` was pushed to `main` and deployed to Vercel under the approved public contact decision.
- Deployed portfolio check: PASS. The live site has no Gmail address, no `mailto:` link, no obsolete LinkedIn URL, and links to the portfolio as the public contact channel.
- The broader positioning, project and metadata changes remain local and PENDING APPROVAL.

### Skill evidence

- Anti-Slop: complete `SKILL.md` inspected. Session mode is `after`. Public copy and metadata were reviewed for vague claims, artificial language, typography violations and fabricated evidence. The contact copy and metadata were corrected, then the scoped delivery checks were rerun.
- Unslop: complete `SKILL.md` inspected. The rendered portfolio was reviewed as light-slop polish only. The existing forest, paper and lime visual system, typography, section order and interaction model were preserved. No redesign or new asset was introduced.

### Repository evidence

- GYM-QR: PHP and Composer were unavailable, so the PHP suite was not rerun. The current repository status document reports 118 tests, PHPStan clean, Pint clean and a passing build.
- Prompt-Scope: `npm test` passed 329 Vitest tests in the December 2026 verification run after clearing provider credentials from the test process. The repository also documents typecheck, lint, accessibility and responsive checks.
- LKY-chatbot, business-analyst-workbench, the BI dashboard and MarketPulse were inspected from cloned source and README evidence. Their own test suites were not rerun in this audit.

## Remaining factual questions

1. What was the official AirNav Indonesia internship title?
2. What were the verified AirNav internship start and end dates?
3. What is the confirmed graduation date or end date for the degree?
4. What were the verified Teaching Assistant start and end dates?

## Changes awaiting approval

- Saving any LinkedIn profile edits.
- Creating LinkedIn Experience, Project or Featured entries.
- Uploading a LinkedIn banner.
- Updating GitHub profile fields.
- Publishing the GitHub profile README.
- Editing repository descriptions or topics.
- Changing pinned repositories.
- Committing and pushing portfolio changes.
- Deploying the updated portfolio.
