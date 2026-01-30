const WEEKS = [
  {
    week: 1,
    title: "System setup & project rail",
    focus: "Moltbot install/onboard/gateway/channel. Standard folder + templates (drawings, specs, checklist).",
    assignment: "Generate Centralia baseline folder + template (empty packet).",
  },
  {
    week: 2,
    title: "DSHS/WABO checklist → drawing requirements",
    focus: "DSHS 15-604 floor plan requirements (bedrooms A–F, exit components, 8.5×11). WAC 51-51-0330 (R330) as check rules.",
    assignment: "Drawing QA rulebook (checklist → drawing item mapping).",
  },
  {
    week: 3,
    title: "Entry Mode (dimensions) → 2D floor plan",
    focus: "Dimension table (room size, corridor width, door locations). Design Agent 2D → checklist cross-check → auto-fix loop.",
    assignment: "8.5×11 2D floor plan (per floor) first draft.",
  },
  {
    week: 4,
    title: "Specs/scope auto-generation + Centralia submittal",
    focus: "Centralia Building Permit Application / Residential Checklist. Copies, PDF, key plan.",
    assignment: "Drawing + specs + application first packet.",
  },
  {
    week: 5,
    title: "City variations (Chehalis, Lacey, Tumwater, Olympia)",
    focus: "Core packet vs city overlay (cover sheet, checklist, forms).",
    assignment: "Pick 2 cities; table of submittal differences + auto-convert packet.",
  },
  {
    week: 6,
    title: "Plan review response (comments → revisions)",
    focus: "Comments → categorize (drawing/structure/fire/access/admin) → revise → response letter.",
    assignment: "Handle 15 sample comments (revision log included).",
  },
  {
    week: 7,
    title: "Initial Inspection paperwork automation",
    focus: "DSHS 10-695. Auto-generate policies, logs, checklist, proof folders.",
    assignment: "Initial Inspection prep packet (policies, logs, checklist).",
  },
  {
    week: 8,
    title: "Field simulation (consultant role-play)",
    focus: "Client interview (needs, budget, scope) → packet → submittal → corrections.",
    assignment: "Capstone: Centralia final submittal + one revision round.",
  },
];

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          8-Week Consultant Curriculum
        </h1>
        <p className="mt-1 text-slate-600">
          ~70% permit automation (weeks 1–6), ~30% Initial Inspection prep
          (weeks 7–8). Capstone: Centralia submittal + revision round.
        </p>
      </div>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          Week-by-week outline
        </h2>
        <ul className="mt-4 space-y-6">
          {WEEKS.map((w) => (
            <li
              key={w.week}
              className="border-b border-slate-100 pb-6 last:border-0"
            >
              <div className="flex items-baseline gap-2">
                <span className="rounded bg-afh-accent/15 px-2 py-0.5 font-mono text-sm font-medium text-afh-accent">
                  Week {w.week}
                </span>
                <h3 className="font-semibold text-afh-navy">{w.title}</h3>
              </div>
              <p className="mt-2 text-slate-600">{w.focus}</p>
              <p className="mt-2 text-sm text-slate-500">
                <strong>Assignment:</strong> {w.assignment}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          Pass criteria (ready for field)
        </h2>
        <ul className="mt-2 list-inside list-disc text-slate-600">
          <li>
            Permit packet: DSHS 15-604 + WAC R330 aligned; Centralia submittal
            format (copies + PDF) met.
          </li>
          <li>
            Initial Inspection: DSHS 10-695 items mapped to proof folders +
            documents; presentable on request.
          </li>
          <li>
            Fix one city as “baseline” (Centralia); confirm Entry Mode form
            (dimensions, rooms, exits, ramps) first, then extend to other
            cities.
          </li>
        </ul>
      </section>
    </div>
    </div>
  );
}
