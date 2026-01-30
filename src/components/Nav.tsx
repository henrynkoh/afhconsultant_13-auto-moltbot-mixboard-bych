"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/entry", label: "Entry Mode Form" },
  { href: "/folder-template", label: "Folder & Template" },
  { href: "/qa-rulebook", label: "Drawing QA Rulebook" },
  { href: "/permit-checklist", label: "Permit Checklist" },
  { href: "/cities", label: "Cities (WA)" },
  { href: "/curriculum", label: "8-Week Curriculum" },
  { href: "/moltbot", label: "Moltbot / Design Agent" },
  { href: "/2d-3d", label: "2D→3D / DIY" },
  { href: "/questions", label: "Top 100 AFH Questions" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3">
        <Link
          href="/"
          className="mr-4 font-semibold text-afh-navy hover:text-afh-accent"
        >
          AFH Permit Consultant
        </Link>
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`rounded px-3 py-1.5 text-sm ${
              pathname === href
                ? "bg-afh-accent/15 text-afh-accent"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
