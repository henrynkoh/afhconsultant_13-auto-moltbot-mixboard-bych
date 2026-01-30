export default function PermitChecklistPage() {
  const sections = [
    {
      title: "Application",
      items: [
        "Centralia Building Permit Application",
        "Owner / Agent information correct",
      ],
    },
    {
      title: "Drawings",
      items: [
        "Floor plan(s) – bedrooms A–F",
        "Exit / egress shown",
        "Ramp / stair shown",
        "8.5×11 format",
      ],
    },
    {
      title: "Specifications",
      items: [
        "AFH Scope of Work included",
        "Accessibility / safety items stated",
      ],
    },
    {
      title: "Regulatory",
      items: [
        "DSHS 15-604 Checklist attached",
        "WAC 51-51-0330 compliance stated",
      ],
    },
    {
      title: "Submission",
      items: [
        "Paper copies (required quantity)",
        "PDF electronic file",
        "Index / Cover sheet",
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          Centralia AFH Permit Submittal Checklist
        </h1>
        <p className="mt-1 text-slate-600">
          Final check before submittal. Baseline city: Centralia, WA. Use for
          other WA cities with city-specific adjustments (see Cities page).
        </p>
      </div>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          Centralia AFH Permit Submittal Checklist
        </h2>
        <ul className="mt-4 space-y-4">
          {sections.map((section) => (
            <li
              key={section.title}
              className="border-b border-slate-100 pb-4 last:border-0"
            >
              <h3 className="font-medium text-afh-navy">{section.title}</h3>
              <ul className="mt-2 space-y-1">
                {section.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="rounded border-slate-300 text-afh-accent"
                    />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">Notes</h2>
        <p className="mt-2 text-slate-600">
          Generally: 2 paper copies + 1 PDF. Confirm exact requirements with
          Centralia Building Department before submittal. See{" "}
          <a href="/cities" className="text-afh-accent underline">
            Cities (WA)
          </a>{" "}
          for Chehalis, Lacey, Tumwater, Olympia variations.
        </p>
      </section>
    </div>
    </div>
  );
}
