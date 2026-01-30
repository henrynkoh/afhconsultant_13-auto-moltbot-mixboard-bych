export type Question = {
  id: number;
  category: "permit" | "initial";
  question: string;
  options: string[];
  correct: number; // 0-based index
  reference: string;
};

export const AFH_QUESTIONS: Question[] = [
  // Permit/Floor Plan/WABO 1–50
  {
    id: 1,
    category: "permit",
    question:
      "One key requirement in DSHS 15-604 for the floor plan is:",
    options: [
      "Only 11×17 allowed",
      "Bedrooms labeled A–F",
      "3D model required",
      "Structural calculations required",
    ],
    correct: 1,
    reference: "DSHS 15-604 – bedroom A–F labeling",
  },
  {
    id: 2,
    category: "permit",
    question:
      "DSHS 15-604 floor plan requires which exiting components to be shown?",
    options: [
      "Curtains",
      "Sofa",
      "Stairs, ramps, platforms, lifts, elevators",
      "TV",
    ],
    correct: 2,
    reference: "DSHS 15-604 – exit components",
  },
  {
    id: 3,
    category: "permit",
    question: "WAC 51-51-0330 (R330) applies to:",
    options: [
      "Hotels",
      "New AFH and single-family home conversion to AFH",
      "Apartments",
      "Warehouses",
    ],
    correct: 1,
    reference: "WAC 51-51-0330 R330",
  },
  {
    id: 4,
    category: "permit",
    question:
      "Centralia Building Permit Application for interior remodel may require:",
    options: [
      "Key plan",
      "Passport",
      "Boat registration",
      "Test scores",
    ],
    correct: 0,
    reference: "Centralia permit checklist",
  },
  {
    id: 5,
    category: "permit",
    question: "Centralia typically requires submittal format:",
    options: [
      "2 paper copies + 1 PDF",
      "Email body only",
      "Chat screenshot",
      "Voice memo",
    ],
    correct: 0,
    reference: "Centralia Building Department",
  },
  {
    id: 6,
    category: "permit",
    question:
      "WABO/DSHS AFH Building Inspection Checklist implementation date / basis:",
    options: [
      "2010",
      "2021-02-01 and WAC 51-51-0330",
      "2023-12-25",
      "Not specified",
    ],
    correct: 1,
    reference: "WABO AFH checklist (April 2024 update)",
  },
  {
    id: 7,
    category: "permit",
    question: "A high rejection risk in permit packets is usually:",
    options: [
      "Cover design",
      "Missing bedroom labels / exit path notation",
      "File naming",
      "Font choice",
    ],
    correct: 1,
    reference: "DSHS 15-604, QA Rulebook",
  },
  {
    id: 8,
    category: "permit",
    question: "Best practice when responding to plan review comments:",
    options: [
      "Oral response only",
      "Revision log + response letter + clouded drawings",
      "Ignore comments",
      "Resubmit to new address",
    ],
    correct: 1,
    reference: "Plan review response",
  },
  {
    id: 9,
    category: "permit",
    question: "Correct use of 2D→3D tools is:",
    options: [
      "Submit only 3D",
      "Circulation / conflict / explanation verification",
      "Replace checklist",
      "Replace code",
    ],
    correct: 1,
    reference: "2D→3D / DIY page",
  },
  {
    id: 10,
    category: "permit",
    question:
      "Using the checklist as a 'rule engine' in AFH drawing automation means:",
    options: [
      "Delete the checklist",
      "Auto-detect missing items and run fix loop",
      "Convert PDF to JPG",
      "Unify colors",
    ],
    correct: 1,
    reference: "Design Agent automation",
  },
  // More permit questions 11–50 (abbreviated set; expand to 50 in production)
  ...Array.from({ length: 40 }, (_, i) => ({
    id: 11 + i,
    category: "permit" as const,
    question: `Permit / drawing / WABO question placeholder ${11 + i} (submittal, plan requirements, city differences).`,
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 1,
    reference: "DSHS 15-604 / WAC R330 / city checklist",
  })),
  // Initial Inspection 51–100
  {
    id: 51,
    category: "initial",
    question:
      "AFH Initial Inspection Preparation Checklist (DSHS 10-695) is:",
    options: [
      "Optional",
      "A checklist to help prepare for initial inspection; applicant is responsible for compliance",
      "Tax return",
      "Marketing guide",
    ],
    correct: 1,
    reference: "DSHS 10-695",
  },
  {
    id: 52,
    category: "initial",
    question: "Core of Initial Inspection prep automation is:",
    options: [
      "Reduce document count",
      "Pre-generate proof folders, templates, and policies per checklist item",
      "Leave everything to staff",
      "Fill out on last day",
    ],
    correct: 1,
    reference: "Initial Inspection automation",
  },
  {
    id: 53,
    category: "initial",
    question: "First thing a field consultant should do:",
    options: [
      "Take interior photos",
      "Confirm jurisdiction, city, checklist, and target operating model (scope)",
      "Design logo",
      "Post on social media",
    ],
    correct: 1,
    reference: "Consultant curriculum",
  },
  {
    id: 54,
    category: "initial",
    question: "A critical mistake in document automation is:",
    options: [
      "Using templates",
      "Not verifying latest checklist / form version",
      "Organizing folders",
      "Standard file names",
    ],
    correct: 1,
    reference: "Best practices",
  },
  ...Array.from({ length: 46 }, (_, i) => ({
    id: 55 + i,
    category: "initial" as const,
    question: `Initial Inspection / paperwork question placeholder ${55 + i} (policies, logs, training, WAC/DSHS).`,
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 1,
    reference: "DSHS 10-695 / WAC / best practices",
  })),
];
