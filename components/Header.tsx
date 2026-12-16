"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
{ href: "/#interactive-calculators", label: "45+ Calculators" },
{ href: "/job-offer-comparison", label: "Job Offer" },
{ href: "/financial-health", label: "Financial Health" },
{ href: "/emi-reminder", label: "EMI Reminder" },
{ href: "/saved-plans", label: "Saved Plans" },
{ href: "/blog", label: "Guides" },
];

export function Header() {
const [open, setOpen] = useState(false);

return (
  <header className="bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
    <div className="container h-16 flex items-center justify-between gap-4">
      <Link href="/" className="font-extrabold text-xl tracking-tight" onClick={() => setOpen(false)}>
        Nexzy<span className="text-blue-700">Money</span>
      </Link>

      <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
        {NAV_LINKS.map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-blue-700 transition">
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Link href="/#interactive-calculators" className="btn btn-primary text-xs sm:text-sm">
          Explore Tools
        </Link>
        <button
          type="button"
          aria-label="Toggle Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 transition"
        >
          {open ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
    </div>

    {open && (
      <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg">
        <nav className="flex flex-col space-y-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    )}
  </header>
);
}
