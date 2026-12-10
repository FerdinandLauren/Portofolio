# Publication Approval Package

Date: 10 December 2026

Status: APPROVED FOR PUBLICATION

This file records the exact changes prepared after the audit. The final execution brief supplies the confirmed dates and facts and explicitly approves the portfolio, LinkedIn and GitHub publication scope.

## Approved and published

- LinkedIn Contact info now includes https://ferdinandlauren.vercel.app/ as a Portfolio website.
- GitHub public website is https://ferdinandlauren.vercel.app/.
- GitHub public email remains empty.
- MarketPulse remains in the proposed six-repository pin set.
- The live portfolio now uses the portfolio URL as its public contact channel. Commit `86ef6a6` removed the email and old LinkedIn URL without publishing the broader positioning changes.

## Portfolio

Status: IMPLEMENTED locally and VERIFIED locally. Approved for commit, push and deployment.

The complete content change is described in [2026-12-10-personal-brand-audit.md](./2026-12-10-personal-brand-audit.md).

The production build replaces the personal email with the portfolio URL across:

- Hero and contact section
- Footer and masthead
- Explore sheet
- 3D desk contact card
- Person structured data
- Canonical and Open Graph metadata
- `llms.txt`

Verification:

- `npm test`: 15 of 15 tests passed.
- `npm run build`: 3 static pages built.
- Playwright routes: 12 checks passed at 1440, 768, 390 and 360 px.
- Playwright interactions: 13 checks passed.
- No horizontal overflow, broken same-page anchors, empty links, console errors or page errors.
- No Gmail address or `mailto:` link exists in the generated output.

Deployment note: the contact-only commit is deployed and verified on Vercel. The live site now has no Gmail address, no `mailto:` link and no obsolete LinkedIn URL. The broader positioning, project and metadata changes in the local working tree are approved for publication.

## LinkedIn

Status: APPROVED for publication. The contact website is already published.

### Headline

AI Solutions & Business Systems Analyst | Applied AI, LLM Workflows & Process Automation | Computer Science Graduate

### About

I am a Computer Science graduate from Universitas Lampung working where applied AI meets business systems. My focus is practical: understand how a process actually runs, separate evidence from assumptions, define what the system must do, and check whether it works.

My working approach is Observe, Define, Design, Verify. I observe the operation and its handoffs, turn friction into scoped requirements, design the behaviour before the interface, and check the result with tests or acceptance scenarios. This approach connects my systems analysis foundation with applied AI projects such as PromptScope, The LKY Perspective and MarketPulse.

During my internship as an Intern at AirNav Indonesia, I worked on information management, requirements documentation, application design support and SOP development. I have also supported Information Systems Analysis and Design and Multimedia coursework as a teaching assistant and contributed to university media production.

Independent projects include PromptScope, a guided prompt-engineering and evaluation studio; The LKY Perspective, an evidence-grounded RAG chatbot that verifies quotations against stored sources; MarketPulse, a property-news and content workflow with source checks and human approval; GYM-QR, a requirements-led attendance and locker system concept; and a BI decision-support dashboard where every figure is computed from the dataset.

I work in English and Indonesian. My TOEFL Unila score is 527. I am looking for entry-level opportunities in AI solutions, AI automation, business systems analysis, IT business analysis and technology implementation.

Portfolio: https://ferdinandlauren.vercel.app/

### Experience entries

The full proposed descriptions are in [linkedin-profile-copy.md](./linkedin-profile-copy.md).

- AirNav Indonesia: `Intern`, 16 June 2025 to 11 August 2025.
- Teaching Assistant, Information Systems Analysis and Design: February 2025 to June 2025.
- Teaching Assistant, Multimedia: August 2024 to December 2024.
- Speaker, Visual Editing Training: 10 May 2025.
- Member, Media and Information, Himakom FMIPA Universitas Lampung: February 2024 to December 2024.

### Education

- Institution: Universitas Lampung
- Degree: Bachelor's degree (S1)
- Field: Computer Science
- End date: November 2026

### Skills

AI and automation: AI Solutions, Prompt Engineering, LLM Integration, Business Process Automation, AI Workflow Design, Retrieval-Augmented Generation.

Analysis and delivery: Business Systems Analysis, Requirements Analysis, System Analysis, Process Mapping, Acceptance Testing, User Acceptance Testing, Stakeholder Communication.

Technical: Python, TypeScript, Next.js, SQL, Laravel, API Integration, Git and GitHub, Data Analysis.

Only add skills that can be discussed in an interview.

### Featured

1. Portfolio: https://ferdinandlauren.vercel.app/
2. PromptScope: https://github.com/FerdinandLauren/Prompt-Scope
3. The LKY Perspective: https://github.com/FerdinandLauren/LKY-chatbot
4. GYM-QR: https://github.com/FerdinandLauren/GYM-QR
5. MarketPulse: https://github.com/FerdinandLauren/Market-Pulse

### Banner

Status: APPROVED. Asset to be generated and published.

Direction: forest, paper and lime from the portfolio; quiet editorial composition; name or initials on one side; the approved positioning line on the other; open space around the profile photo; no logo wall.

## GitHub

Status: APPROVED for profile identity, profile README, repository descriptions, topics and pin order.

### Profile fields

- Display name: Ferdinand Lauren
- Bio: Computer Science graduate building practical AI and business systems. Prompt engineering, LLM workflows, requirements analysis and process automation.
- Location: Bandar Lampung, Indonesia
- Website: https://ferdinandlauren.vercel.app/ (PUBLISHED)
- Public email: empty (PUBLISHED)
- Company: empty

### Profile README

The profile currently has no `FerdinandLauren/FerdinandLauren` repository. Publishing the prepared README requires creating that public repository.

Exact README: [github-profile-README.md](./github-profile-README.md)

### Repository descriptions

| Repository | Proposed description |
|---|---|
| Prompt-Scope | A guided prompt-engineering and AI-agent instruction studio. Turn a rough idea into a structured prompt, evaluate it across eight dimensions and compare revisions. Demo Mode works without an API key. |
| GYM-QR | A requirements-led gym attendance and locker management concept. Laravel backend, 1,166-line PRD, state machines and 15 acceptance scenarios. Member, cashier and admin interfaces remain provisional. |
| LKY-chatbot | Keep the current evidence-grounded RAG description. |
| Market-Pulse | An independent property-news intelligence and Instagram content workbench. Source-grounded AI generation, editorial scoring and human approval. Not affiliated with Rumah123. |
| business-analyst-workbench | Turn business notes into draft requirements, a BRD, process gaps and UAT scenarios. Rule-based by default and bilingual in English and Indonesian. |
| Business-Intelligence-Decision-Support-Dashboard | A business intelligence and decision-support workspace for a fictional Indonesian distributor. Next.js, TypeScript, Prisma, SQLite, deterministic insights and CSV import and export. |

### Repository README work

- GYM-QR: replace the outdated milestone-only README with the prepared overview in `C:\Users\ASUS\Documents\Codex\2026-12-10\new-chat\work\github-readmes\GYM-QR.md`.
- MarketPulse: publish the detailed local README, with "AI-powered" removed from the opening line. The repository currently has no remote README even though a detailed local draft exists.
- PromptScope and The LKY Perspective already have substantial READMEs. Do not rewrite them just to change their style.

### Topics

- Prompt-Scope: prompt-engineering, ai-agents, llm, nextjs, typescript, evaluation
- GYM-QR: laravel, system-analysis, requirements-engineering, php, business-process, portfolio-project
- LKY-chatbot: keep current topics and add evidence-grounding, portfolio-project
- Market-Pulse: ai, n8n, content-automation, news-intelligence, nextjs, typescript, portfolio-project
- business-analyst-workbench: keep current topics and add workflow-automation, portfolio-project
- Business-Intelligence-Decision-Support-Dashboard: keep current topics and add portfolio-project

### Pinned repositories

1. Prompt-Scope
2. LKY-chatbot
3. GYM-QR
4. Market-Pulse (APPROVED)
5. Business-Intelligence-Decision-Support-Dashboard
6. business-analyst-workbench

## Confirmed factual inputs

- AirNav Indonesia title: `Intern`.
- AirNav Indonesia dates: 16 June 2025 to 11 August 2025.
- Graduation: 21 November 2026. Use November 2026 in LinkedIn's month and year field.
- Teaching Assistant, Multimedia: August 2024 to December 2024.
- Teaching Assistant, Information Systems Analysis and Design: February 2025 to June 2025.
- Himakom FMIPA Universitas Lampung: February 2024 to December 2024.
- Visual Editing Training: 10 May 2025.

## Approval status

The final execution brief approves the portfolio commit, push and deployment; LinkedIn profile edits; GitHub profile identity, profile README, repository metadata and pin order.
