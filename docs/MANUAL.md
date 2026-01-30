# AFH Permit Consultant — User Manual

Complete guide to every feature of the AFH Permit Consultant app.

---

## 1. Overview

The app helps you:

- Prepare **AFH (Adult Family Home) permit packets** for WA cities (Centralia, Chehalis, Lacey, Tumwater, Olympia) using one **Entry Mode form**.
- Align with **WABO/DSHS** requirements (WAC 51-51-0330, DSHS 15-604, DSHS 10-695).
- Train as a **consultant** with the 8-week curriculum and Top 100 AFH questions.
- Use **Moltbot/Design Agent** commands and prompts for automation.

**Baseline city:** Centralia, WA. ~70% of the app is permit/drawing automation; ~30% is Initial Inspection paperwork.

---

## 2. Home Page

- **Purpose:** Short intro and baseline (city, code refs, 70/30 split).
- **Quick links:** Entry Mode Form, Permit Checklist, Drawing QA Rulebook, 8-Week Curriculum.
- **Use:** Starting point; use the top navigation to move to any section.

---

## 3. Entry Mode Form

**Path:** Top nav → **Entry Mode Form**

**What it is:** The single form that drives permit packet automation. Everything the Design Agent/Moltbot needs starts here.

**Sections:**

| Section | What to enter |
|--------|----------------|
| **A. Basic info** | Property address, city (Centralia / Chehalis / Lacey / Tumwater / Olympia), parcel number, total living area (sq ft), existing use (e.g. single family), target use (AFH), total floors (1 / 2 / basement). |
| **B. Bedrooms** | Total bedrooms (2–6). For each bedroom A–F: floor, approximate size (L×W), window yes/no, closet yes/no. Bedrooms must be labeled A–F per DSHS 15-604. |
| **C. Bathroom & common areas** | Bathroom(s): floor, full/half, shower/tub, ADA planned. Common areas: living room, dining, kitchen, laundry, staff area/office. |
| **D. Exiting & circulation** | Primary entrance location and door width (in); secondary exit location and width; hallway minimum width; stairs (none / interior, width, handrail); ramp (no / yes, height change, length, slope 1:12). |
| **E. Fire / safety** | Smoke detectors (existing / to be added), emergency lighting, special notes for inspector. |

**Buttons:**

- **Generate Permit Packet:** Intended to trigger Design Agent + Moltbot (wire to your backend or Moltbot when ready).
- **Export Form (PDF):** Intended to export the form as PDF (implement with your PDF library).

**Best practice:** Fill this form first; then use Folder & Template, QA Rulebook, and Permit Checklist to build and verify your packet.

---

## 4. Folder & Template

**Path:** Top nav → **Folder & Template**

**What it is:** Standard project folder structure (01_Intake … 07_Revisions) that Moltbot can auto-generate.

**Folders:**

- **01_Intake** — Entry form, property info  
- **02_Code_Reference** — WAC R330, DSHS 15-604, city checklist  
- **03_Drawings** — Floor plans, exit/egress, revision log  
- **04_Specifications** — AFH scope of work  
- **05_Permit_Forms** — Building permit application, owner authorization  
- **06_Submittal** — Packet index, final submittal  
- **07_Revisions** — Plan review comments, response letter  

**Use:** Create this structure on your machine or have Moltbot create it (e.g. `moltbot agent --message "Create permit packet skeleton for [address]"`).

---

## 5. Drawing QA Rulebook

**Path:** Top nav → **Drawing QA Rulebook**

**What it is:** Inspector-view checklist turned into drawing rules. If any rule is missing, rejection risk is high.

**Rules:**

1. **Bedrooms** — All labeled A–F; each location clear on plan.  
2. **Exiting** — All exit doors; stairs/ramps/platforms labeled; exit path continuous.  
3. **Format** — 8.5"×11"; north or reference direction; one sheet per floor.  
4. **Ramp** — Height change and length; 1:12 slope unless specified.  
5. **Consistency** — Same terms in drawings, checklist, and specs (e.g. Bedroom A everywhere).

**Use:** Before submittal, check every item. Use it as the “rule engine” for Design Agent (auto-detect missing items and fix).

---

## 6. Permit Checklist

**Path:** Top nav → **Permit Checklist**

**What it is:** Centralia AFH permit submittal checklist (final check before you submit).

**Sections:** Application • Drawings • Specifications • Regulatory • Submission (e.g. 2 paper + 1 PDF, index/cover).

**Use:** Tick each item when ready. For other cities, see **Cities (WA)** and adjust per local requirements.

---

## 7. Cities (WA)

**Path:** Top nav → **Cities (WA)**

**What it is:** Short notes for Centralia (baseline), Chehalis, Lacey, Tumwater, Olympia — role (e.g. Lewis/Thurston County), code, and submittal tips.

**Use:** Build one core packet (drawings + specs + WAC/DSHS), then add the right city application, cover sheet, and checklist for your target city.

---

## 8. 8-Week Curriculum

**Path:** Top nav → **8-Week Curriculum**

**What it is:** Consultant training outline: weeks 1–6 permit automation, weeks 7–8 Initial Inspection prep, capstone (Centralia submittal + revision).

**Use:** Follow week-by-week for training; each week has a focus and an assignment (e.g. QA rulebook, first packet, city comparison, plan review response).

---

## 9. Moltbot / Design Agent

**Path:** Top nav → **Moltbot / Design Agent**

**What it is:**  
- **Top 10 Moltbot/Clawdbot commands:** onboard, gateway, channels login, message send, agent, status, models status, doctor, logs, config.  
- **Consultant prompts:** 10 copy-paste prompts for permit checklist, floor plan spec, submittal package, cross-check, scope of work, plan review response, 2D→3D check, inspector QA, PDF index, email to building department.

**Use:** Run Moltbot locally (`npm install -g moltbot@latest`); use the app page as a reference for commands and prompts when automating permit packets.

---

## 10. 2D → 3D / DIY

**Path:** Top nav → **2D→3D / DIY**

**What it is:** Guidance on using AI tools (e.g. Nano Banana, Google AI) to turn 2D floor plan data into 3D for verification — not for city submittal (cities want 2D), but for conflict/circulation/accessibility checks and DIY prep without an architect.

**Use:** After filling Entry Mode and generating 2D, optionally feed 2D + dimensions into your chosen 2D→3D tool; use 3D to validate, then submit 2D + specs + application per Permit Checklist.

---

## 11. Top 100 AFH Questions

**Path:** Top nav → **Top 100 AFH Questions**

**What it is:** AFH admin training question bank: Permit/WABO (1–50), Initial Inspection (51–100). Multiple choice with “Show answer” and reference (WAC, DSHS, best practices).

**Use:** Filter by “All,” “Permit / WABO,” or “Initial Inspection.” Use for self-study or consultant training; select the right answer based on WAC, REC, and best practices.

---

## 12. References (WABO, DSHS, WAC)

- **WABO:** https://www.wabo.org  
- **DSHS AFH Building Inspections:** https://www.dshs.wa.gov/altsa/residential-care-services/afh-building-inspections  
- **WAC 51-51-0330 (R330):** Adult Family Home  
- **DSHS 15-604:** AFH Building Inspection Checklist  
- **DSHS 10-695:** Initial Inspection Preparation Checklist  

---

## 13. Troubleshooting

| Issue | What to try |
|-------|-------------|
| App won’t start | `npm install` then `npm run dev`; check Node ≥ 18. |
| Entry form doesn’t generate packet | “Generate Permit Packet” is a placeholder; wire it to your backend or Moltbot. |
| Export PDF not working | Add a PDF library (e.g. jsPDF or server-side PDF) and hook it to “Export Form (PDF).” |
| Moltbot not found | Install globally: `npm install -g moltbot@latest`; ensure Node ≥ 22 if required by Moltbot. |

For more, see **README.md** (run commands, project layout) and **docs/TUTORIAL.md** (step-by-step first packet).
