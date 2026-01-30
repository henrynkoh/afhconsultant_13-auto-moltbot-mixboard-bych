export default function QARulebookPage() {
  const rules = [
    {
      title: "1. Bedrooms",
      items: [
        "All bedrooms labeled A–F",
        "Each bedroom location clearly shown on plan",
      ],
    },
    {
      title: "2. Exiting",
      items: [
        "All exit doors shown",
        "Stairs / ramps / platforms clearly labeled",
        "Exit path continuous (no breaks)",
      ],
    },
    {
      title: "3. Format",
      items: [
        "8.5\" × 11\" sheet size",
        "North or reference direction shown",
        "Separate sheet per floor",
      ],
    },
    {
      title: "4. Ramp",
      items: [
        "Height change shown",
        "Length and 1:12 slope (unless specified) noted",
      ],
    },
    {
      title: "5. Consistency",
      items: [
        "Drawing, checklist, and specs use same terms",
        "Bedroom A is Bedroom A in all documents",
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          Drawing QA Rulebook
        </h1>
        <p className="mt-1 text-slate-600">
          Inspector-view checklist → drawing rules. Any missing item increases
          risk of rejection on first inspection (DSHS 15-604, WABO).
        </p>
      </div>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          Drawing QA RULEBOOK – AFH Permit
        </h2>
        <ul className="mt-4 space-y-4">
          {rules.map((rule) => (
            <li key={rule.title} className="border-b border-slate-100 pb-4 last:border-0">
              <h3 className="font-medium text-afh-navy">{rule.title}</h3>
              <ul className="mt-2 list-inside list-disc text-slate-600">
                {rule.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-amber-700">
          Any single missing item above → high risk of plan review rejection.
        </p>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">References</h2>
        <ul className="mt-2 list-inside list-disc text-slate-600">
          <li>DSHS AFH Building Inspection Checklist (15-604)</li>
          <li>WAC 51-51-0330 (R330 – Adult Family Home)</li>
          <li>WABO AFH Building Inspection Checklist (April 2024)</li>
        </ul>
      </section>
      </div>
    </div>
  );
}
