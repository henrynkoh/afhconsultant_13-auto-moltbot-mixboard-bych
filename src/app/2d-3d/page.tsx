export default function TwoDThreeDPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          2D → 3D / DIY Permit Prep
        </h1>
        <p className="mt-1 text-slate-600">
          Use AI tools (e.g. Nano Banana / Google AI) to turn 2D floor plan
          data into 3D for validation. DIY path without a third-party architect
          or designer, for city permit prep (Centralia, Chehalis, Lacey, Tumwater,
          Olympia).
        </p>
      </div>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">Purpose</h2>
        <ul className="mt-2 list-inside list-disc text-slate-600">
          <li>
            City submittal is typically <strong>2D</strong> (8.5×11 floor plans,
            DSHS 15-604).
          </li>
          <li>
            <strong>3D</strong> is for: space conflicts (doors, corridors,
            stairs), circulation, furniture, and accessibility checks—not
            required for permit, but useful for verification and client
            presentation.
          </li>
          <li>
            Nano Banana / similar tools: image generation/editing; use 3D as
            “verification and communication” rather than “official submittal
            format.”
          </li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">Workflow</h2>
        <ol className="mt-2 list-inside list-decimal space-y-2 text-slate-600">
          <li>Fill <a href="/entry" className="text-afh-accent underline">Entry Mode form</a> (property, dimensions, rooms, exits).</li>
          <li>Generate 2D floor plan (Design Agent + Moltbot) per QA Rulebook.</li>
          <li>Optional: feed 2D plan + dimensions into Nano Banana / Google AI (or other AI-powered 2D→3D) to get a 3D view.</li>
          <li>Use 3D to check clearances, egress path, and accessibility; fix 2D if needed.</li>
          <li>Submit 2D set + specs + application to city (per Permit Checklist).</li>
        </ol>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">Entry mode</h2>
        <p className="mt-2 text-slate-600">
          When the Entry Mode form is filled (basic floor plan data, property
          dimensions), the app supports generating a permit-ready 2D set. Use
          that same data as input to external 2D→3D tools for DIY permit
          preparation without hiring an architect or designer.
        </p>
      </section>
      </div>
    </div>
  );
}
