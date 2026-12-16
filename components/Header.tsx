"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/#financial-tools", label: "Financial Tools" },
  { href: "/#credit-cards", label: "Credit Cards" },
  { href: "/#personal-finance", label: "Personal Finance" },
  { href: "/blog", label: "Financial Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6EAF0] bg-white/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#101C35] text-sm font-extrabold text-white">
            NM
          </span>
          <span className="text-xl font-extrabold tracking-tight text-[#101C35]">
            Nexzy<span className="text-[#246BFD]">Money</span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#64748B]">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#101C35] transition">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link href="/#financial-tools" className="btn btn-primary text-xs sm:text-sm">
            Explore Financial Tools
          </Link>
          <button
            type="button"
            aria-label="Open Navigation Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-[#E6EAF0] p-2 text-[#17243B] hover:bg-[#F5F7FB]"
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
        <div className="lg:hidden border-t border-[#E6EAF0] bg-white px-4 py-4 shadow-elevated">
          <nav className="flex flex-col space-y-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#17243B] hover:bg-[#F5F7FB] hover:text-[#246BFD]"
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
