# AFH Permit Consultant — Tutorial: Your First Permit Packet (~30 min)

This tutorial walks you through preparing a **first AFH permit packet** for Centralia, WA, using the app and the Entry Mode form.

---

## Before you start

- App running: `npm run dev` → http://localhost:3000  
- Have on hand: property address, number of bedrooms, approximate room sizes, exit locations, and whether you have stairs/ramp.

---

## Step 1 — Open Entry Mode Form (2 min)

1. Go to **Entry Mode Form** from the top nav.  
2. Leave **City** as **Centralia, WA** (baseline).

---

## Step 2 — Fill basic info (3 min)

1. **Property Address:** e.g. `123 Main St`  
2. **Parcel Number:** If you have it, enter it; otherwise leave blank.  
3. **Total Approx. Living Area (sq ft):** e.g. `2400`  
4. **Existing use:** Check “Single Family Residence.”  
5. **Target use:** Check “Adult Family Home (AFH).”  
6. **Total Floors:** Choose 1 story, 2 story, or Basement as applicable.

---

## Step 3 — Bedrooms A–F (5 min)

1. **Total Bedrooms (AFH use):** Select 2–6 (e.g. 4).  
2. For each **Bedroom A, B, C, …** shown:  
   - **Floor:** 1 or 2  
   - **Approx. Size (L×W):** e.g. `12 x 10`  
   - **Window:** Yes/No  
   - **Closet:** Yes/No  

DSHS 15-604 requires bedrooms labeled A–F; the app uses these labels.

---

## Step 4 — Bathroom & common areas (3 min)

1. **Bathroom 1:** Floor, Full/Half, Shower/Tub; check **ADA elements planned?** if applicable.  
2. **Common Areas:** Check Living Room, Dining Area, Kitchen, Laundry, Staff Area/Office as applicable.

---

## Step 5 — Exiting & circulation (5 min)

1. **Primary entrance:** Location (e.g. “Front, main floor”), **Door width (inches)** (e.g. 36).  
2. **Secondary exit:** Location and door width.  
3. **Hallway minimum width (inches):** e.g. 36.  
4. **Stairs:** None or Interior; if interior, width and handrail.  
5. **Ramp:** No or Yes; if yes, height change (in), length (ft); slope 1:12 is assumed unless you specify.

These match WABO/DSHS exiting requirements.

---

## Step 6 — Fire / safety (2 min)

1. **Smoke detectors:** Existing or To be added.  
2. **Emergency lighting:** Yes/No.  
3. **Special notes for inspector:** Any clarifications (e.g. future ADA upgrades).

---

## Step 7 — Use the checklist (5 min)

1. Go to **Permit Checklist** from the top nav.  
2. Read each section: Application, Drawings, Specifications, Regulatory, Submission.  
3. Mentally map your Entry form data to the checklist:  
   - You have bedroom labels (A–F) and exit/egress → **Drawings**  
   - You’ll need a scope of work (use **Moltbot / Design Agent** prompts or write from Entry data) → **Specifications**  
   - DSHS 15-604 + WAC R330 → **Regulatory**  
   - 2 paper + 1 PDF + index → **Submission**

---

## Step 8 — Drawing QA Rulebook (5 min)

1. Go to **Drawing QA Rulebook**.  
2. Check your “paper” plan against each rule:  
   - Bedrooms A–F labeled and shown  
   - Exits, stairs/ramps labeled; path continuous  
   - 8.5×11; north/reference; one sheet per floor  
   - Ramp dimensions/slope if applicable  
   - Same labels in drawings and specs  

If anything is missing, note it before you finalize drawings.

---

## Step 9 — Folder structure (optional, 2 min)

1. Go to **Folder & Template**.  
2. Create the same folders on your computer (01_Intake … 07_Revisions).  
3. Save your filled Entry form (or export when PDF is implemented) in **01_Intake**.  
4. Plan to put: code refs in 02, floor plans in 03, scope of work in 04, permit forms in 05, submittal package in 06, and plan review/response in 07.

---

## Step 10 — Moltbot prompts (optional, 5 min)

1. Go to **Moltbot / Design Agent**.  
2. If you use Moltbot, copy the first prompt (permit submittal checklist for Centralia AFH) and run it with your address.  
3. Use the “floor plan spec” prompt to get bedroom A–F and exit components in 8.5×11 format.  
4. Use the “scope of work” prompt to draft AFH conversion specs from your Entry data.

---

## You’re done

You now have:

- A filled **Entry Mode form** (the single source for permit automation).  
- A **checklist** of what to submit.  
- **QA rules** so drawings pass first inspection.  
- Optional **folder structure** and **Moltbot prompts** for automation.

**Next:** Actually draw the floor plan (by hand, CAD, or Design Agent), write or generate the scope of work, fill the Centralia Building Permit Application, and submit per Permit Checklist. For consultant training, do the **8-Week Curriculum** and **Top 100 AFH Questions**.

---

**See also:**  
- **docs/QUICKSTARTER.md** — 5-minute run and first clicks  
- **docs/MANUAL.md** — Full feature manual  
- **README.md** — Project overview and run commands  
