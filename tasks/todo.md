# AFH Permit Automation & Consultant Curriculum – Task Plan

## Goal
Next.js app that (1) automates AFH permit packets (drawings, specs, forms) for WA cities using Design Agent + Moltbot, and (2) teaches prospective AFH consultants via a single curriculum aligned with AFH Initial Inspection Preparation Checklist and WAC/DSHS.

## Baseline
- **City:** Centralia, WA (expand to Chehalis, Lacey, Tumwater, Olympia)
- **Code:** WAC 51-51-0330 (R330), DSHS AFH Building Inspection Checklist (15-604), DSHS Initial Inspection (10-695)
- **~70%** app content: design agent + moltbot for permit-ready drawings; **~30%**: Initial Inspection paperwork automation

---

## Phase 1: Plan & Scaffold
- [x] Write plan to tasks/todo.md
- [x] Create Next.js project (app router)
- [x] Add dependencies (forms, PDF export, UI)

## Phase 2: Entry Mode & Permit Automation
- [x] Entry Mode input form (property, bedrooms A–F, bathrooms, exits, ramps, stairs, fire/safety)
- [x] Generate standard folder structure (01_Intake … 07_Revisions)
- [x] Drawing QA Rulebook page (inspector checklist → drawing rules)
- [x] Centralia permit packet checklist (submittal checklist)
- [x] City selector (Centralia, Chehalis, Lacey, Tumwater, Olympia) with city-specific notes

## Phase 3: Curriculum & Moltbot Integration
- [x] 8-week curriculum outline (permit weeks 1–6, Initial Inspection 7–8, capstone)
- [x] Moltbot top 10 commands reference + “consultant prompts” (design agent / permit)
- [x] 2D→3D / DIY permit prep section (Nano Banana / AI tools placeholder)

## Phase 4: AFH Admin Training (Top 100)
- [x] Top 100 AFH admin questions (permit/floor plan/WABO 1–50, Initial Inspection 51–100)
- [x] Multiple choice + correct answer + WAC/DSHS/checklist reference

## Phase 5: Review & Docs
- [x] Review section in todo.md with summary of changes
- [x] README with run instructions and project purpose

---

## Review
- **Summary of changes:** Next.js app (App Router, TypeScript, Tailwind) created. Entry Mode form is the single input for permit packet automation. Standard folder/template (01_Intake … 07_Revisions), Drawing QA Rulebook, Centralia permit checklist, and Cities (WA) pages added. 8-week curriculum, Moltbot/Design Agent (Top 10 commands + consultant prompts), 2D→3D/DIY section, and Top 100 AFH questions (permit 1–50, Initial Inspection 51–100) with show-answer and filter by category.
- **Files added/updated:** package.json, tsconfig.json, next.config.ts, tailwind.config.ts, postcss.config.mjs, next-env.d.ts; src/app/layout.tsx, page.tsx, globals.css; src/app/entry/page.tsx, folder-template/page.tsx, qa-rulebook/page.tsx, permit-checklist/page.tsx, cities/page.tsx, curriculum/page.tsx, moltbot/page.tsx, 2d-3d/page.tsx, questions/page.tsx; src/components/Nav.tsx; src/data/afh-questions.ts; README.md; tasks/todo.md.
- **How to run:** `npm install` then `npm run dev`. Open http://localhost:3000.
