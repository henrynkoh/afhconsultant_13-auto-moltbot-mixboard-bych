"use client";

import Link from "next/link";
import { LandingSidebar } from "@/components/LandingSidebar";
import { GitHubFloatingLink } from "@/components/GitHubFloatingLink";

const SECTION_STYLE =
  "scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-afh-accent/5">
      <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 md:grid-cols-[220px_1fr] lg:grid-cols-[240px_1fr]">
        <LandingSidebar />
        <article className="px-4 py-8 lg:pl-8 lg:pr-12">
          {/* Hero */}
          <header
            id="overview"
            className="mb-16 rounded-2xl bg-gradient-to-r from-afh-navy via-afh-slate to-afh-navy px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16"
          >
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              AFH Permit Consultant
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-200 sm:text-xl">
              Design Agent + Moltbot automation for WA Adult Family Home permits.
              One form → full permit packet. Consultant curriculum for AFH
              Initial Inspection (WABO, DSHS, WAC).
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/entry"
                className="inline-flex items-center gap-2 rounded-xl bg-afh-accent px-5 py-3 font-medium text-white transition hover:bg-afh-accent/90"
              >
                Start Entry Form
              </Link>
              <Link
                href="/permit-checklist"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 font-medium text-white backdrop-blur transition hover:bg-white/20"
              >
                Permit Checklist
              </Link>
            </div>
          </header>

          <div className="space-y-16">
            {/* Entry Mode */}
            <section id="entry-mode" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  📋
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  Entry Mode Form
                </h2>
              </div>
              <p className="text-slate-600">
                The single form that drives permit packet automation: property
                address, city, bedrooms A–F (floor, size, window, closet),
                bathrooms, common areas, primary/secondary exits, hallway width,
                stairs, ramps, fire/safety. One submit → checklist, QA rules,
                city notes.
              </p>
              <Link
                href="/entry"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                Open Entry Mode Form →
              </Link>
            </section>

            {/* Folder & Template */}
            <section id="folder-template" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  📁
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  Folder & Template
                </h2>
              </div>
              <p className="text-slate-600">
                Standard project structure: 01_Intake → 07_Revisions (Entry
                form, code refs, drawings, specs, permit forms, submittal,
                revisions). Moltbot can auto-generate this skeleton from one
                agent command.
              </p>
              <Link
                href="/folder-template"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                View folder structure →
              </Link>
            </section>

            {/* QA Rulebook */}
            <section id="qa-rulebook" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  ✓
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  Drawing QA Rulebook
                </h2>
              </div>
              <p className="text-slate-600">
                Inspector-view checklist turned into drawing rules: bedrooms
                A–F, exiting (doors, stairs, ramps), format (8.5×11, north,
                per floor), ramp dimensions, consistency across documents. Any
                missing item → high rejection risk.
              </p>
              <Link
                href="/qa-rulebook"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                Open QA Rulebook →
              </Link>
            </section>

            {/* Permit Checklist */}
            <section id="permit-checklist" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                  📑
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  Permit Checklist
                </h2>
              </div>
              <p className="text-slate-600">
                Centralia AFH permit submittal checklist: Application,
                Drawings, Specifications, Regulatory (DSHS 15-604, WAC R330),
                Submission (copies, PDF, index). Final check before you submit.
              </p>
              <Link
                href="/permit-checklist"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                Open Permit Checklist →
              </Link>
            </section>

            {/* Cities */}
            <section id="cities" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                  🏙
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  Cities (WA)
                </h2>
              </div>
              <p className="text-slate-600">
                Centralia (baseline), Chehalis, Lacey, Tumwater, Olympia — role,
                code, and submittal notes. One core packet + city-specific
                cover sheet and checklist.
              </p>
              <Link
                href="/cities"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                View cities →
              </Link>
            </section>

            {/* Curriculum */}
            <section id="curriculum" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  📚
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  8-Week Curriculum
                </h2>
              </div>
              <p className="text-slate-600">
                Consultant training: weeks 1–6 permit automation (setup,
                DSHS/WABO→drawings, Entry→2D, specs+Centralia, city variants,
                plan review); weeks 7–8 Initial Inspection prep; capstone
                Centralia submittal + revision.
              </p>
              <Link
                href="/curriculum"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                Open curriculum →
              </Link>
            </section>

            {/* Moltbot */}
            <section id="moltbot" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                  🤖
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  Moltbot / Design Agent
                </h2>
              </div>
              <p className="text-slate-600">
                Top 10 Moltbot/Clawdbot CLI commands (onboard, gateway, channels,
                agent, status, doctor, logs, config) and 10 consultant prompts
                for permit checklist, floor plan spec, scope of work, plan
                review response, and more.
              </p>
              <Link
                href="/moltbot"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                Open Moltbot guide →
              </Link>
            </section>

            {/* 2D→3D */}
            <section id="2d-3d" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                  📐
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  2D→3D / DIY
                </h2>
              </div>
              <p className="text-slate-600">
                Use AI tools (e.g. Nano Banana, Google AI) to turn 2D floor
                plan data into 3D for verification — not for city submittal
                (cities want 2D), but for conflict/circulation/accessibility
                checks and DIY prep without an architect.
              </p>
              <Link
                href="/2d-3d"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                Open 2D→3D guide →
              </Link>
            </section>

            {/* Top 100 */}
            <section id="top-100" className={SECTION_STYLE}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  ❓
                </span>
                <h2 className="text-2xl font-bold text-afh-navy">
                  Top 100 AFH Questions
                </h2>
              </div>
              <p className="text-slate-600">
                AFH admin training: Permit/WABO (1–50), Initial Inspection
                (51–100). Multiple choice with show-answer and reference (WAC,
                DSHS, best practices). Filter by category.
              </p>
              <Link
                href="/questions"
                className="mt-4 inline-flex items-center gap-1 text-afh-accent font-medium hover:underline"
              >
                Open Top 100 Questions →
              </Link>
            </section>

            {/* Features */}
            <section id="features" className={SECTION_STYLE}>
              <h2 className="mb-6 text-2xl font-bold text-afh-navy">
                Features & Functions
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {[
                  "Entry Mode form → permit packet automation",
                  "Standard folder 01_Intake … 07_Revisions",
                  "Drawing QA Rulebook (first-pass approval)",
                  "Centralia permit checklist + city notes",
                  "8-week consultant curriculum",
                  "Moltbot Top 10 commands + consultant prompts",
                  "2D→3D / DIY guidance (no architect)",
                  "Top 100 AFH questions (WAC/DSHS)",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-slate-700"
                  >
                    <span className="text-afh-accent">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* References */}
            <section id="references" className={SECTION_STYLE}>
              <h2 className="mb-4 text-2xl font-bold text-afh-navy">
                References
              </h2>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <a
                    href="https://www.wabo.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-afh-accent hover:underline"
                  >
                    WABO — Washington Association of Building Officials
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.dshs.wa.gov/altsa/residential-care-services/afh-building-inspections"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-afh-accent hover:underline"
                  >
                    DSHS AFH Building Inspections
                  </a>
                </li>
                <li>WAC 51-51-0330 (R330) — Adult Family Home</li>
                <li>DSHS 15-604 — AFH Building Inspection Checklist</li>
                <li>DSHS 10-695 — Initial Inspection Preparation Checklist</li>
              </ul>
            </section>
          </div>
        </article>
      </div>
      <GitHubFloatingLink />
    </div>
  );
}
