"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "entry-mode", label: "Entry Mode Form" },
  { id: "folder-template", label: "Folder & Template" },
  { id: "qa-rulebook", label: "Drawing QA Rulebook" },
  { id: "permit-checklist", label: "Permit Checklist" },
  { id: "cities", label: "Cities (WA)" },
  { id: "curriculum", label: "8-Week Curriculum" },
  { id: "moltbot", label: "Moltbot / Design Agent" },
  { id: "2d-3d", label: "2D→3D / DIY" },
  { id: "top-100", label: "Top 100 AFH Questions" },
  { id: "features", label: "Features & Functions" },
  { id: "references", label: "References" },
] as const;

export function LandingSidebar() {
  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      className="sticky top-20 z-10 hidden h-[calc(100vh-6rem)] overflow-y-auto border-r border-slate-200/80 bg-white/95 pl-4 pr-2 backdrop-blur md:block"
      aria-label="Section navigation"
    >
      <nav className="py-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          On this page
        </p>
        <ul className="space-y-0.5">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                className={`block rounded-lg px-3 py-2 text-sm transition ${
                  activeId === id
                    ? "bg-afh-accent/15 font-medium text-afh-accent"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
