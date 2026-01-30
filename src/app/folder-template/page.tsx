export default function FolderTemplatePage() {
  const structure = [
    { name: "01_Intake", items: ["Entry_Mode_Input_Form.docx", "Property_Basic_Info.pdf"] },
    {
      name: "02_Code_Reference",
      items: [
        "WAC_51-51-0330_R330.pdf",
        "DSHS_15-604_AFH_Building_Inspection.pdf",
        "City_Centralia_Permit_Checklist.pdf",
      ],
    },
    {
      name: "03_Drawings",
      items: [
        "Floor_Plan_Level_1.pdf",
        "Floor_Plan_Level_2.pdf",
        "Exit_Egress_Plan.pdf",
        "Revision_Log.xlsx",
      ],
    },
    { name: "04_Specifications", items: ["AFH_Remodel_Scope_of_Work.docx"] },
    {
      name: "05_Permit_Forms",
      items: [
        "Centralia_Building_Permit_Application.pdf",
        "Owner_Authorization.docx",
      ],
    },
    { name: "06_Submittal", items: ["Permit_Packet_Index.pdf", "Final_Submittal.pdf"] },
    {
      name: "07_Revisions",
      items: ["Plan_Review_Comments.pdf", "Response_Letter.docx"],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          Standard Folder & Template Structure
        </h1>
        <p className="mt-1 text-slate-600">
          Moltbot auto-generates this project skeleton. Baseline: Centralia,
          WA. Use for permit packet automation.
        </p>
      </div>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          AFH_Permit_Centralia/
        </h2>
        <ul className="mt-4 font-mono text-sm">
          {structure.map((folder) => (
            <li key={folder.name} className="mb-4">
              <span className="font-semibold text-afh-accent">
                {folder.name}/
              </span>
              <ul className="ml-4 mt-1 list-inside list-disc text-slate-600">
                {folder.items.map((file) => (
                  <li key={file}>{file}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">Usage</h2>
        <p className="mt-2 text-slate-600">
          Run Moltbot agent: &quot;Create permit packet skeleton for [address]&quot; to
          generate this folder structure. Then fill Entry Mode form and run
          Design Agent to produce 03_Drawings and 04_Specifications. See{" "}
          <a href="/moltbot" className="text-afh-accent underline">
            Moltbot / Design Agent
          </a>{" "}
          for commands.
        </p>
      </section>
    </div>
    </div>
  );
}
