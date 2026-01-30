"use client";

import { useState } from "react";
import { AFH_QUESTIONS } from "@/data/afh-questions";

export default function QuestionsPage() {
  const [filter, setFilter] = useState<"all" | "permit" | "initial">("all");
  const [showAnswer, setShowAnswer] = useState<number | null>(null);

  const filtered =
    filter === "all"
      ? AFH_QUESTIONS
      : AFH_QUESTIONS.filter((q) => q.category === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          Top 100 AFH Admin Training Questions
        </h1>
        <p className="mt-1 text-slate-600">
          Permit/floor plan/WABO (1–50), Initial Inspection (51–100). Choose the
          right answer based on WAC, DSHS checklist, and best practices.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded px-3 py-1.5 text-sm ${
            filter === "all"
              ? "bg-afh-accent text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          All
        </button>
        <button
          type="button"
          onClick={() => setFilter("permit")}
          className={`rounded px-3 py-1.5 text-sm ${
            filter === "permit"
              ? "bg-afh-accent text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Permit / WABO (1–50)
        </button>
        <button
          type="button"
          onClick={() => setFilter("initial")}
          className={`rounded px-3 py-1.5 text-sm ${
            filter === "initial"
              ? "bg-afh-accent text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Initial Inspection (51–100)
        </button>
      </div>

      <section className="space-y-6">
        {filtered.map((q) => (
          <div key={q.id} className="card">
            <div className="flex items-center justify-between">
              <span
                className={`rounded px-2 py-0.5 text-xs font-medium ${
                  q.category === "permit"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                #{q.id} {q.category}
              </span>
              <button
                type="button"
                onClick={() =>
                  setShowAnswer(showAnswer === q.id ? null : q.id)
                }
                className="text-sm text-afh-accent hover:underline"
              >
                {showAnswer === q.id ? "Hide answer" : "Show answer"}
              </button>
            </div>
            <p className="mt-2 font-medium text-afh-navy">{q.question}</p>
            <ul className="mt-3 space-y-1">
              {q.options.map((opt, i) => (
                <li
                  key={i}
                  className={`rounded px-2 py-1 ${
                    showAnswer === q.id && i === q.correct
                      ? "bg-green-100 font-medium text-green-800"
                      : "text-slate-600"
                  }`}
                >
                  {String.fromCharCode(65 + i)}) {opt}
                </li>
              ))}
            </ul>
            {showAnswer === q.id && (
              <p className="mt-3 text-sm text-slate-500">
                <strong>Reference:</strong> {q.reference}
              </p>
            )}
          </div>
        ))}
      </section>
      </div>
    </div>
  );
}
