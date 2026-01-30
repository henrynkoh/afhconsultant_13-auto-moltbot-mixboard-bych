# AFH Permit Consultant — Quick Start (5 min)

Get the app running and create your first permit checklist in under 5 minutes.

## 1. Install & run

```bash
cd "/path/to/AFHconsultant_13(auto moltbot mixboard)byCh"
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

## 2. First steps in the app

| Step | Where to go | What to do |
|------|-------------|------------|
| 1 | **Home** | Read baseline (Centralia, WAC R330, DSHS 15-604). |
| 2 | **Entry Mode Form** | Fill property address, city (e.g. Centralia), bedrooms A–F, exits, ramp/stairs. |
| 3 | **Permit Checklist** | Use the checklist to see what you need for submittal (drawings, specs, application, PDF). |
| 4 | **Drawing QA Rulebook** | Review rules so your floor plan passes first inspection (bedrooms A–F, exits, 8.5×11). |

## 3. Optional: Moltbot

To use Moltbot/Clawdbot for automation:

```bash
npm install -g moltbot@latest
moltbot onboard --install-daemon
moltbot gateway --port 18789 --verbose
```

Then use the **Moltbot / Design Agent** page in the app for Top 10 commands and consultant prompts.

## 4. Next

- **Manual**: `docs/MANUAL.md` — full feature guide  
- **Tutorial**: `docs/TUTORIAL.md` — first permit packet in ~30 min  
- **README**: `README.md` — project overview and run commands  
