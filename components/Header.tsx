"use client";
import { useState } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/#credit-cards", label: "Credit Card Engine" },
  { href: "/blog", label: "Financial Guides" },
  { href: "/emi-reminder", label: "EMI Reminder" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#E6EAF0] bg-white/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#101C35] text-sm font-extrabold text-white">NM</span>
          <span className="text-xl font-extrabold tracking-tight text-[#101C35]">Nexzy<span className="text-[#246BFD]">Money</span></span>
        </Link>
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#64748B]">
          {NAV_ITEMS.map((i) => <Link key={i.href} href={i.href} className="hover:text-[#101C35] transition">{i.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2.5">
          <Link href="/#saved-workspace" className="btn btn-primary text-xs sm:text-sm">History & Saved Plans</Link>
          <button type="button" aria-label="Menu" onClick={() => setOpen((v) => !v)} className="lg:hidden rounded-xl border border-[#E6EAF0] p-2 text-[#17243B]">☰</button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-[#E6EAF0] bg-white px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#17243B] hover:bg-[#F5F7FB]">{i.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
