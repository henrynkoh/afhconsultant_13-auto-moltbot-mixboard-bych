const CITIES = [
  {
    name: "Centralia",
    role: "Baseline",
    notes:
      "Building Permit Application and checklist publicly available. AFH conversion cases exist. Lewis County + City rules are standard; easy to extend to other cities.",
    code: "WAC 51-51-0330 (R330), DSHS 15-604",
  },
  {
    name: "Chehalis",
    role: "Lewis County",
    notes:
      "Same county as Centralia; confirm city-specific cover sheet and copy count with Building Department.",
    code: "Same as Centralia; verify local checklist.",
  },
  {
    name: "Lacey",
    role: "Thurston County",
    notes:
      "Thurston County jurisdiction. Check Lacey permit portal for AFH/residential alteration requirements and submittal format.",
    code: "WAC R330; city checklist may differ.",
  },
  {
    name: "Tumwater",
    role: "Thurston County",
    notes:
      "Thurston County. Confirm AFH conversion submittal package (drawings, copies, site plan) with Tumwater Building.",
    code: "WAC R330; verify local forms.",
  },
  {
    name: "Olympia",
    role: "Thurston County",
    notes:
      "Thurston County. Olympia may have specific cover sheet or checklist; confirm with Building Department.",
    code: "WAC R330; verify local requirements.",
  },
];

export default function CitiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          Cities (WA) – Permit Targets
        </h1>
        <p className="mt-1 text-slate-600">
          Centralia is the baseline. Use a single core packet and city-specific
          cover sheet/checklist for Chehalis, Lacey, Tumwater, Olympia.
        </p>
      </div>

      <section className="space-y-4">
        {CITIES.map((city) => (
          <div key={city.name} className="card">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-afh-navy">
                {city.name}, WA
              </h2>
              <span className="rounded bg-afh-accent/15 px-2 py-0.5 text-sm font-medium text-afh-accent">
                {city.role}
              </span>
            </div>
            <p className="mt-2 text-slate-600">{city.notes}</p>
            <p className="mt-2 text-sm text-slate-500">
              <strong>Code:</strong> {city.code}
            </p>
          </div>
        ))}
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          Core packet vs city overlay
        </h2>
        <p className="mt-2 text-slate-600">
          Keep one core set: floor plans (A–F), exit/egress, scope of work, WAC
          R330/DSHS 15-604. For each city, add: that city’s application form,
          cover sheet, and any local checklist. Use Entry Mode form once; switch
          city in the form to generate the right overlay.
        </p>
      </section>
      </div>
    </div>
  );
}
