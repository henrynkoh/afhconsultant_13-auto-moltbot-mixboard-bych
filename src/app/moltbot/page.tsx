const COMMANDS = [
  {
    cmd: "moltbot onboard --install-daemon",
    what: "Initial setup + install daemon (Gateway service).",
  },
  {
    cmd: "moltbot gateway --port 18789 --verbose",
    what: "Run Gateway (WebSocket control plane).",
  },
  {
    cmd: "moltbot channels login",
    what: "Pair channel adapters (e.g. WhatsApp QR).",
  },
  {
    cmd: "moltbot message send --to +15555550123 --message \"permit packet test\"",
    what: "Send test message (verify outbound).",
  },
  {
    cmd: "moltbot agent --message \"Create Centralia permit packet skeleton for 123 Main St\" --thinking high",
    what: "Send task to agent (Design Agent / permit automation).",
  },
  {
    cmd: "moltbot status --all",
    what: "Gateway and agent health snapshot.",
  },
  {
    cmd: "moltbot models status",
    what: "Model/provider auth and availability.",
  },
  {
    cmd: "moltbot doctor --repair --deep",
    what: "Diagnostics and fix common issues.",
  },
  {
    cmd: "moltbot logs --follow",
    what: "Tail logs for debugging.",
  },
  {
    cmd: "moltbot config",
    what: "View/edit config (~/.clawdbot/moltbot.json); wizard if no subcommand.",
  },
];

const PROMPTS = [
  "Create a permit submittal checklist for converting a single-family home to an Adult Family Home in Centralia, WA. Use DSHS AFH Local Building Inspection Checklist (15-604) + WAC 51-51-0330 R330. Output: required drawings, forms, and a folder structure.",
  "Generate a floor plan spec: label bedrooms A–F, mark all exit components (stairs, ramps, platforms), and ensure the plan fits 8.5×11 as required by DSHS 15-604.",
  "Using Centralia Building Permit Application requirements, produce a submittal package checklist: number of copies, PDF format, site plan needs, and key plan requirements for interior remodel.",
  "Cross-check the drawing set against the AFH Local Building Inspection Checklist and list missing items as 'Must Fix before submittal'.",
  "Write a scope of work/specifications for AFH conversion: accessibility, safety upgrades, egress, bedroom designation, and any structural notes.",
  "Given these plan review comments, propose plan revisions, updated notes, and a response letter. Keep it inspector-friendly.",
  "Convert this 2D plan into a simplified 3D layout for collision and circulation checks; report door clearance and corridor bottlenecks.",
  "Act as a WABO-recommended building official reviewing an AFH conversion plan. Identify top 20 rejection risks.",
  "Create a single PDF table of contents with bookmarks for: application, checklist, floor plans, specs, calculations, and response letters.",
  "Draft a concise email to the Building Department requesting pre-submittal guidance and confirming AFH conversion documentation expectations.",
];

export default function MoltbotPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          Moltbot / Clawdbot & Design Agent
        </h1>
        <p className="mt-1 text-slate-600">
          Top 10 CLI commands and consultant prompts for permit automation.
          Use Design Agent + Moltbot to drive permit packet generation from
          Entry Mode form.
        </p>
      </div>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          Top 10 Moltbot / Clawdbot commands
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Prerequisite: Node ≥ 22. Install:{" "}
          <code className="rounded bg-slate-100 px-1">
            npm install -g moltbot@latest
          </code>{" "}
          or{" "}
          <code className="rounded bg-slate-100 px-1">
            pnpm add -g moltbot@latest
          </code>
          . <code>clawdbot</code> is a compatibility alias.
        </p>
        <ul className="mt-4 space-y-3">
          {COMMANDS.map((c) => (
            <li key={c.cmd} className="rounded border border-slate-200 p-3">
              <code className="block break-all font-mono text-sm text-afh-accent">
                {c.cmd}
              </code>
              <span className="mt-1 block text-sm text-slate-600">{c.what}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-afh-navy">
          Consultant prompts (Design Agent / permit)
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Copy into Moltbot agent for permit packet automation.
        </p>
        <ol className="mt-4 list-inside list-decimal space-y-3 text-slate-700">
          {PROMPTS.map((p, i) => (
            <li key={i} className="rounded border border-slate-100 p-2 text-sm">
              &quot;{p}&quot;
            </li>
          ))}
        </ol>
      </section>
    </div>
    </div>
  );
}
