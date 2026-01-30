# AFH Permit Consultant

Next.js app for **AFH (Adult Family Home) permit automation** and **consultant curriculum** in Washington State. Uses Design Agent + Moltbot concepts to go from one-drawing proposal to full permit packet and to train consultants on AFH Initial Inspection Preparation (WABO, DSHS, WAC).

## Purpose

- **~70%**: Design agent + Moltbot for permit-ready drawings (floor plans, specs, forms) meeting local building inspector / WABO requirements.
- **~30%**: Initial Inspection paperwork automation (DSHS 10-695, WAC, best practices).
- **Baseline city**: Centralia, WA (expand to Chehalis, Lacey, Tumwater, Olympia).
- **Code references**: WAC 51-51-0330 (R330), DSHS AFH Building Inspection Checklist (15-604), DSHS Initial Inspection (10-695).

## Features

- **Entry Mode form**: Single form (property, bedrooms A–F, bathrooms, exits, ramps, stairs, fire/safety) as the only input for permit packet automation.
- **Standard folder & template**: 01_Intake … 07_Revisions structure for Moltbot/Design Agent.
- **Drawing QA Rulebook**: Inspector checklist → drawing rules (first-pass approval).
- **Centralia permit checklist**: Submittal checklist (drawings, specs, application, copies, PDF).
- **Cities (WA)**: Centralia, Chehalis, Lacey, Tumwater, Olympia with notes.
- **8-week curriculum**: Permit weeks 1–6, Initial Inspection 7–8, capstone.
- **Moltbot / Design Agent**: Top 10 CLI commands + consultant prompts.
- **2D→3D / DIY**: Guidance for using AI tools (e.g. Nano Banana) for 2D→3D verification (DIY, no architect).
- **Top 100 AFH questions**: Permit/WABO (1–50), Initial Inspection (51–100), with answers and references.

## How to run

```bash
# Install dependencies
npm install

# Development (with Turbopack)
npm run dev

# Build
npm run build

# Start production
npm start
```

Open [http://localhost:3000](http://localhost:3000).

The **home page** is a landing page with:
- **Left sidebar** (scrollable): section nav (Overview, Entry Mode, Folder & Template, QA Rulebook, Permit Checklist, Cities, Curriculum, Moltbot, 2D→3D, Top 100 Questions, Features, References). Click to smooth-scroll.
- **Main content**: all sections visible; each section links to the full page.
- **Bottom right**: **View on GitHub** link. Set your repo URL in `src/components/GitHubFloatingLink.tsx` (`GITHUB_REPO_URL`).

## Documentation

- **[Quick Start](docs/QUICKSTARTER.md)** — Get running and create your first checklist in 5 minutes.
- **[User Manual](docs/MANUAL.md)** — Full guide to every feature (Entry form, folder template, QA rulebook, checklist, cities, curriculum, Moltbot, 2D→3D, Top 100 questions).
- **[Tutorial](docs/TUTORIAL.md)** — Step-by-step: your first AFH permit packet in ~30 minutes (Centralia, WA).

## Project layout

- `src/app/` – App Router pages (entry, folder-template, qa-rulebook, permit-checklist, cities, curriculum, moltbot, 2d-3d, questions).
- `src/components/` – Nav and shared UI.
- `src/data/` – AFH questions (Top 100).
- `tasks/todo.md` – Plan and review.

## References

- [WABO](https://www.wabo.org) – Washington Association of Building Officials.
- DSHS AFH Building Inspections – [DSHS AFH Building Inspections](https://www.dshs.wa.gov/altsa/residential-care-services/afh-building-inspections).
- WAC 51-51-0330 (R330) – Adult Family Home.
- DSHS 15-604 – AFH Building Inspection Checklist.
- DSHS 10-695 – Initial Inspection Preparation Checklist.

## Moltbot / Clawdbot

Moltbot (clawdbot) is used conceptually for agent/gateway automation. Install: `npm install -g moltbot@latest`. See the **Moltbot / Design Agent** page in the app for Top 10 commands and consultant prompts.
