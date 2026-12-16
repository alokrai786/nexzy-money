"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import CalculatorWrapper, { type CalculatorId } from "@/components/CalculatorCard";
import { AdSlot } from "@/components/AdSlot";
import {
  DIRECTORY_TOOLS,
  FINTECH_CATEGORIES,
  type FintechCategorySlug,
} from "@/lib/directory";

const CREDIT_CARD_CATEGORIES = [
  {
    segment: "Everyday Cashback Cards",
    idealFor: "Online shopping, groceries, utility bills & UPI spends",
    typicalJoiningFee: "₹0 – ₹500 + GST",
    typicalAnnualFee: "₹500 – ₹1,000 (often waived on ₹1L–₹2L annual spend)",
    rewardStructure: "1.5% – 5% direct statement cashback on eligible merchants",
    keyBenefits: "Simple flat cashback without complex point redemption catalogues",
    eligibility: "Salaried/self-employed Indian residents, age 21–60, credit score 730+",
    badge: "Best for Simplicity",
  },
  {
    segment: "Reward Points & Lifestyle Cards",
    idealFor: "Dining, departmental stores, fuel surcharge waivers & milestone vouchers",
    typicalJoiningFee: "₹1,000 – ₹2,500 + GST",
    typicalAnnualFee: "₹1,000 – ₹2,500 (waived on annual spend thresholds)",
    rewardStructure: "2X – 10X reward points per ₹100/₹150 spent on partner categories",
    keyBenefits: "Accelerated reward points, domestic airport lounge visits & milestone bonuses",
    eligibility: "Stable monthly income ₹40,000+, strong repayment track record (750+ score)",
    badge: "Balanced Value",
  },
  {
    segment: "Travel & Lounge Access Cards",
    idealFor: "Frequent domestic/international flyers & hotel bookings",
    typicalJoiningFee: "₹2,500 – ₹5,000 + GST",
    typicalAnnualFee: "₹2,500 – ₹5,000 (renewal bonus points often offset fee)",
    rewardStructure: "Air miles conversion (1:1 or 2:1) + accelerated travel portal rewards",
    keyBenefits: "Complimentary domestic & international lounge access, low forex markup (1.5%–2%)",
    eligibility: "Higher income bracket (₹8L+ ITR/CTC) & established credit history",
    badge: "Travel Optimization",
  },
  {
    segment: "Lifetime Free (LTF) Entry Cards",
    idealFor: "First-time credit builders, GenZ professionals & FD-backed applicants",
    typicalJoiningFee: "₹0 (Lifetime Free)",
    typicalAnnualFee: "₹0 (No annual renewal charge)",
    rewardStructure: "0.5% – 1.5% base reward rate + instant merchant sale discounts",
    keyBenefits: "Zero fixed holding cost while building a healthy CIBIL/Experian credit score",
    eligibility: "Age 21+, entry-level salaried or secured against Fixed Deposit",
    badge: "Zero Annual Fee",
  },
];

const DAILY_INSIGHTS = [
  {
    tag: "SIP & Compounding",
    title: "Why a 10% Annual Step-Up Beats a Flat SIP",
    summary:
      "Increasing your monthly SIP by just 10% each year in line with salary appraisals can cut the time needed to reach ₹1 Crore by 4 to 5 years—without straining first-year cash flow.",
    linkHref: "/step-up-sip-calculator",
    linkText: "Simulate Step-Up SIP →",
  },
  {
    tag: "Tax Awareness",
    title: "Breakeven Rule: Old vs New Tax Regime",
    summary:
      "With the ₹75,000 standard deduction in the New Regime, the Old Regime generally saves more only when your combined HRA, Section 80C (₹1.5L), 80D, and home loan interest exceed ₹3.75L–₹4.25L.",
    linkHref: "/income-tax-calculator",
    linkText: "Compare Both Regimes →",
  },
  {
    tag: "Smart Borrowing",
    title: "Prepay Home Loans Early in the Tenure",
    summary:
      "During the first 5 years of a 20-year home loan, up to 75% of every EMI goes toward interest. Making just one extra EMI payment per year can shave 4+ years off your loan tenure.",
    linkHref: "/loan-prepayment-calculator",
    linkText: "Check Prepayment Impact →",
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | FintechCategorySlug>("all");
  const [activeCalcId, setActiveCalcId] = useState<CalculatorId>("sip");
  const [cardFilter, setCardFilter] = useState<string>("All");

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return DIRECTORY_TOOLS.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.categoryName.toLowerCase().includes(q) ||
        tool.purpose.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQuery]);

  const filteredDirectory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DIRECTORY_TOOLS.filter((tool) => {
      const matchesCat = selectedCategory === "all" || tool.categorySlug === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.categoryName.toLowerCase().includes(q) ||
        tool.purpose.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const filteredCards = useMemo(() => {
    if (cardFilter === "All") return CREDIT_CARD_CATEGORIES;
    return CREDIT_CARD_CATEGORIES.filter((c) => c.segment.includes(cardFilter));
  }, [cardFilter]);

  return (
    <main>
      {/* B. HERO SECTION */}
      <section className="border-b border-[#E6EAF0] bg-white">
        <div className="container py-14 md:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6EAF0] bg-[#F5F7FB] px-3.5 py-1.5 text-xs font-semibold text-[#101C35]">
              <span className="h-2 w-2 rounded-full bg-[#16A47B]" />
              Built for India • ₹ INR Precision • 45 Financial Tools
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#101C35] leading-[1.08]">
              Make smarter money moves.
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-bold text-[#246BFD]">
              Calculate. Compare. Optimize. Grow.
            </p>

            <p className="mt-4 text-base sm:text-lg text-[#64748B] max-w-2xl leading-7">
              Your smarter way to manage money. Explore 45 financial calculators, compare credit card structures, and make informed financial decisions with transparent Indian Rupee projections.
            </p>

            {/* C. PROMINENT INTERACTIVE CALCULATOR SEARCH */}
            <div className="mt-7 relative max-w-2xl">
              <label htmlFor="hero-tool-search" className="sr-only">
                Search 45 financial calculators
              </label>
              <div className="flex items-center rounded-2xl border border-[#E6EAF0] bg-[#F5F7FB] px-4 py-3 focus-within:border-[#246BFD] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#246BFD]/10 transition">
                <svg
                  className="h-5 w-5 text-[#64748B] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  id="hero-tool-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 45 calculators (e.g., SIP, Home Loan EMI, HRA, Sukanya, GST, FIRE)..."
                  className="w-full bg-transparent px-3 text-sm sm:text-base text-[#17243B] placeholder-[#64748B] outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-semibold text-[#64748B] hover:text-[#101C35]"
                  >
                    Clear
                  </button>
                )}
              </div>

              {searchResults.length > 0 && (
                <div className="mt-2 rounded-2xl border border-[#E6EAF0] bg-white p-2 shadow-elevated">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Matching Financial Tools ({searchResults.length})
                  </div>
                  <div className="divide-y divide-[#E6EAF0]">
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-[#F5F7FB] transition"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#101C35]">{item.name}</div>
                          <div className="text-xs text-[#64748B]">{item.purpose}</div>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[#246BFD]/10 px-2.5 py-1 text-xs font-semibold text-[#246BFD]">
                          {item.categoryName}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                <span className="font-semibold text-[#17243B]">Popular:</span>
                {[
                  { label: "SIP Calculator", href: "/sip-calculator" },
                  { label: "Income Tax FY 26-27", href: "/income-tax-calculator" },
                  { label: "Home Loan EMI", href: "/home-loan-emi-calculator" },
                  { label: "Sukanya Samriddhi", href: "/sukanya-samriddhi-calculator" },
                  { label: "FIRE Corpus", href: "/fire-calculator" },
                ].map((tag) => (
                  <Link
                    key={tag.href}
                    href={tag.href}
                    className="rounded-lg border border-[#E6EAF0] bg-white px-2.5 py-1 font-medium text-[#17243B] hover:border-[#246BFD] hover:text-[#246BFD] transition"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#financial-tools" className="btn btn-primary">
                Explore Financial Tools
              </a>
              <a href="#credit-cards" className="btn btn-secondary">
                Explore Credit Cards
              </a>
            </div>
          </div>

          {/* RIGHT SNAPSHOT PANEL (Clean 2D Fintech Dashboard Card) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E6EAF0] bg-[#101C35] p-6 sm:p-7 text-white shadow-elevated">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    NexzyMoney Platform Suite
                  </div>
                  <div className="text-lg font-bold text-white mt-0.5">Three Core Financial Pillars</div>
                </div>
                <span className="rounded-lg bg-[#16A47B]/20 px-2.5 py-1 text-xs font-bold text-[#34d399]">
                  100% Free Access
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <a
                  href="#financial-tools"
                  className="block rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">1. Financial Calculators</span>
                    <span className="text-xs font-bold text-[#60a5fa] tabular-nums">45 Tools →</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-5">
                    SIP, Home Loan EMI, Income Tax, HRA, PPF, SSY, GST &amp; Retirement with Donut/Bar charts and PDF export.
                  </p>
                </a>

                <a
                  href="#credit-cards"
                  className="block rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">2. Credit Card Intelligence</span>
                    <span className="text-xs font-bold text-[#34d399]">Compare →</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-5">
                    Compare cashback, reward points, annual/joining fee waivers, lounge perks, and eligibility rules.
                  </p>
                </a>

                <a
                  href="#personal-finance"
                  className="block rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">3. Personal Finance Tools</span>
                    <span className="text-xs font-bold text-[#60a5fa]">Optimize →</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-5">
                    Financial Health diagnostic score, EMI &amp; SIP calendar reminders, and offline Goal &amp; Plan tracking.
                  </p>
                </a>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 pt-4 border-t border-white/10 text-center">
                <div className="rounded-xl bg-white/5 p-2.5">
                  <div className="text-base font-extrabold text-white tabular-nums">45</div>
                  <div className="text-[11px] text-slate-400">Verified Tools</div>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <div className="text-base font-extrabold text-[#34d399] tabular-nums">6</div>
                  <div className="text-[11px] text-slate-400">Core Categories</div>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <div className="text-base font-extrabold text-white tabular-nums">₹ INR</div>
                  <div className="text-[11px] text-slate-400">Indian Rules</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADSENSE PLACEMENT 1: Below Hero */}
      <div className="container mt-8">
        <AdSlot slotId="nexzy-home-top-banner" />
      </div>

      {/* D. SIX FINANCIAL CATEGORIES */}
      <section id="financial-tools" className="container py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#246BFD]">
              6 SPECIALIZED CATEGORIES • 45 FINANCIAL TOOLS
            </div>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#101C35]">
              Explore Financial Calculators by Category
            </h2>
            <p className="mt-2 text-base text-[#64748B] max-w-2xl">
              Select any category to filter the directory or open dedicated calculator pages with interactive charts, formulas, and PDF reports.
            </p>
          </div>
          {selectedCategory !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="btn btn-secondary text-sm self-start"
            >
              Show All 45 Tools
            </button>
          )}
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FINTECH_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <div
                key={cat.slug}
                id={`cat-${cat.slug}`}
                className={`card p-6 transition flex flex-col justify-between ${
                  isSelected ? "border-[#246BFD] ring-2 ring-[#246BFD]/15" : "hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white font-bold text-sm"
                      style={{ backgroundColor: cat.accent }}
                    >
                      {cat.count}
                    </span>
                    <span className="rounded-full bg-[#F5F7FB] border border-[#E6EAF0] px-3 py-1 text-xs font-bold text-[#17243B] tabular-nums">
                      {cat.count} {cat.count === 1 ? "tool" : "calculators"}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#101C35]">{cat.name}</h3>
                  <p className="mt-2 text-sm text-[#64748B] leading-6">{cat.shortDescription}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E6EAF0] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      document.getElementById("directory-grid")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm font-bold text-[#246BFD] hover:underline"
                  >
                    Explore category →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* SEARCHABLE FINANCIAL CALCULATOR DIRECTORY GRID */}
        <div id="directory-grid" className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EAF0] pb-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                  selectedCategory === "all"
                    ? "bg-[#101C35] text-white"
                    : "bg-white border border-[#E6EAF0] text-[#17243B] hover:border-slate-300"
                }`}
              >
                All (45)
              </button>
              {FINTECH_CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                    selectedCategory === cat.slug
                      ? "bg-[#246BFD] text-white"
                      : "bg-white border border-[#E6EAF0] text-[#17243B] hover:border-slate-300"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
            <div className="text-xs font-semibold text-[#64748B]">
              Showing {filteredDirectory.length} of 45 tools
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDirectory.map((tool) => (
              <div
                key={tool.id}
                className="card p-5 hover:border-[#246BFD]/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#F5F7FB] px-2.5 py-1 text-[11px] font-bold text-[#64748B]">
                      {tool.categoryName}
                    </span>
                    {tool.calculatorId && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCalcId(tool.calculatorId!);
                          document.getElementById("instant-workbench")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-xs font-semibold text-[#16A47B] hover:underline"
                      >
                        Quick Preview
                      </button>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#101C35]">{tool.name}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] leading-6">{tool.purpose}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6EAF0] flex items-center justify-between">
                  <Link
                    href={tool.href}
                    className="text-sm font-bold text-[#246BFD] hover:underline"
                  >
                    Open Calculator →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE CALCULATOR WORKBENCH */}
      <section id="instant-workbench" className="container py-8">
        <div className="card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EAF0] pb-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#16A47B]">
                LIVE INTERACTIVE WORKBENCH
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#101C35]">
                Test Any Calculator Instantly
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "sip" as CalculatorId, label: "SIP" },
                { id: "home-loan" as CalculatorId, label: "Home Loan EMI" },
                { id: "income-tax" as CalculatorId, label: "Income Tax" },
                { id: "ppf" as CalculatorId, label: "PPF" },
                { id: "retirement" as CalculatorId, label: "Retirement" },
                { id: "gst" as CalculatorId, label: "GST" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCalcId(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeCalcId === tab.id
                      ? "bg-[#246BFD] text-white"
                      : "bg-[#F5F7FB] text-[#17243B] hover:bg-slate-200/70"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <CalculatorWrapper activeId={activeCalcId} />
          </div>
        </div>
      </section>

      {/* ADSENSE PLACEMENT 2: Between Directory & Insights */}
      <div className="container my-8">
        <AdSlot slotId="nexzy-home-mid-banner" />
      </div>

      {/* E. DAILY FINANCIAL INSIGHT */}
      <section className="container py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#246BFD]">
              DAILY FINANCIAL INSIGHT
            </div>
            <h2 className="mt-1.5 text-3xl font-extrabold text-[#101C35]">
              Actionable Money Literacy for India
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-bold text-[#246BFD] hover:underline">
            Read all financial guides →
          </Link>
        </div>

        <div className="mt-7 grid md:grid-cols-3 gap-6">
          {DAILY_INSIGHTS.map((insight) => (
            <article key={insight.title} className="card p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-lg bg-[#16A47B]/10 px-2.5 py-1 text-xs font-bold text-[#16A47B]">
                  {insight.tag}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#101C35] leading-snug">
                  {insight.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#64748B] leading-6">{insight.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E6EAF0]">
                <Link href={insight.linkHref} className="text-sm font-bold text-[#246BFD] hover:underline">
                  {insight.linkText}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* F. CREDIT CARD INTELLIGENCE */}
      <section id="credit-cards" className="border-y border-[#E6EAF0] bg-white py-14">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#246BFD]">
                CREDIT CARD INTELLIGENCE
              </div>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#101C35]">
                Compare Indian Credit Card Categories Objectively
              </h2>
              <p className="mt-2 text-base text-[#64748B] leading-7">
                Evaluate joining fees, annual fee waiver thresholds, cashback vs reward point value, and eligibility criteria before applying—with zero sponsored bias.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Cashback", "Reward", "Travel", "Lifetime Free"].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setCardFilter(f)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    cardFilter === f
                      ? "bg-[#101C35] text-white"
                      : "bg-[#F5F7FB] text-[#17243B] border border-[#E6EAF0] hover:border-slate-300"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {filteredCards.map((card) => (
              <div key={card.segment} className="rounded-2xl border border-[#E6EAF0] bg-[#F5F7FB]/60 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-lg bg-[#246BFD]/10 px-2.5 py-1 text-xs font-bold text-[#246BFD]">
                      {card.badge}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-[#101C35]">{card.segment}</h3>
                    <p className="mt-1 text-xs text-[#64748B]">Ideal for: {card.idealFor}</p>
                  </div>
                </div>

                <dl className="mt-5 grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[#E6EAF0] bg-white p-3">
                    <dt className="text-[#64748B] font-medium">Typical Joining Fee</dt>
                    <dd className="mt-1 font-bold text-[#101C35] tabular-nums">{card.typicalJoiningFee}</dd>
                  </div>
                  <div className="rounded-xl border border-[#E6EAF0] bg-white p-3">
                    <dt className="text-[#64748B] font-medium">Typical Annual Fee</dt>
                    <dd className="mt-1 font-bold text-[#101C35] tabular-nums">{card.typicalAnnualFee}</dd>
                  </div>
                  <div className="rounded-xl border border-[#E6EAF0] bg-white p-3 sm:col-span-2">
                    <dt className="text-[#64748B] font-medium">Rewards &amp; Cashback Structure</dt>
                    <dd className="mt-1 font-semibold text-[#17243B]">{card.rewardStructure}</dd>
                  </div>
                  <div className="rounded-xl border border-[#E6EAF0] bg-white p-3 sm:col-span-2">
                    <dt className="text-[#64748B] font-medium">Core Benefits &amp; Eligibility</dt>
                    <dd className="mt-1 text-[#17243B] leading-5">
                      {card.keyBenefits}. <span className="text-[#64748B]">Eligibility: {card.eligibility}.</span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <Link href="/debt-payoff-calculator" className="font-bold text-[#246BFD] hover:underline">
                    Calculate Credit Card Payoff →
                  </Link>
                  <Link href="/emi-reminder" className="font-semibold text-[#64748B] hover:text-[#101C35]">
                    Set Bill Due Reminder
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#64748B]">
            Note: Fee structures and eligibility ranges reflect typical Indian banking tiers for educational comparison. Always verify the latest Most Important Terms &amp; Conditions (MITC) directly on the issuing bank’s website before applying.
          </p>
        </div>
      </section>

      {/* G. PERSONAL FINANCE TOOLS & AI FINANCIAL ASSISTANT */}
      <section id="personal-finance" className="container py-14">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#16A47B]">
                PERSONAL FINANCE PLANNING SUITE
              </div>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#101C35]">
                Practical Tools Beyond Single Calculations
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-7">
                Combine calculators with browser-private planning workspaces—no account creation, subscriptions, or paywalls required.
              </p>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <Link href="/financial-health" className="rounded-xl border border-[#E6EAF0] p-4 hover:border-[#246BFD] transition">
                  <div className="text-sm font-bold text-[#101C35]">Financial Health Score</div>
                  <p className="mt-1 text-xs text-[#64748B] leading-5">
                    Benchmark your savings rate, emergency fund months, and EMI-to-income ratio.
                  </p>
                </Link>

                <Link href="/job-offer-comparison" className="rounded-xl border border-[#E6EAF0] p-4 hover:border-[#246BFD] transition">
                  <div className="text-sm font-bold text-[#101C35]">Job Offer Comparison</div>
                  <p className="mt-1 text-xs text-[#64748B] leading-5">
                    Compare fixed salary, variable bonus, PF, and net in-hand pay across two offers.
                  </p>
                </Link>

                <Link href="/emi-reminder" className="rounded-xl border border-[#E6EAF0] p-4 hover:border-[#246BFD] transition">
                  <div className="text-sm font-bold text-[#101C35]">EMI &amp; SIP Reminder</div>
                  <p className="mt-1 text-xs text-[#64748B] leading-5">
                    Track recurring monthly outflows and download .ics calendar reminders.
                  </p>
                </Link>

                <Link href="/saved-plans" className="rounded-xl border border-[#E6EAF0] p-4 hover:border-[#246BFD] transition">
                  <div className="text-sm font-bold text-[#101C35]">Saved Plans Workspace</div>
                  <p className="mt-1 text-xs text-[#64748B] leading-5">
                    Save custom target milestones locally in your browser and track completion %.
                  </p>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E6EAF0] bg-[#101C35] p-6 sm:p-8 text-white flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-lg bg-[#246BFD] px-3 py-1 text-xs font-bold text-white">
                Smart Guidance &amp; Diagnostics
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-white leading-snug">
                AI-Assisted Financial Clarity — Always Free
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-6">
                Every NexzyMoney calculator pairs deterministic Indian financial formulas with automated breakdown insights, tax-regime comparisons, and exportable PDF reports—without paid credits, locked tiers, or forced signups.
              </p>
              <ul className="mt-5 space-y-2.5 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A47B]" />
                  Instant Old vs New Tax Regime lower-tax recommendation
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A47B]" />
                  Interactive Donut, Pie, Bar &amp; Compounding Growth charts
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A47B]" />
                  One-click WhatsApp, Email, and print-ready PDF summaries
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
              <Link href="/financial-health" className="btn btn-primary text-sm">
                Run Financial Health Check
              </Link>
              <Link href="/blog" className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition">
                Read Guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* H. TRUST-BUILDING SECTION */}
      <section className="container pb-14">
        <div className="card p-6 sm:p-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#246BFD]">
              TRANSPARENCY &amp; PRIVACY FIRST
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#101C35]">
              Built for Clarity, Speed &amp; User Privacy
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-7">
              NexzyMoney performs all financial calculations directly inside your browser. We do not sell personal financial inputs, require mandatory account registration, or claim regulatory endorsements.
            </p>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-4">
              <div className="font-bold text-[#101C35]">Transparent Formulas</div>
              <p className="mt-1 text-xs text-[#64748B] leading-5">
                Standard Indian banking and statutory methodologies shown clearly on calculator pages.
              </p>
            </div>
            <div className="rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-4">
              <div className="font-bold text-[#101C35]">Browser-First Privacy</div>
              <p className="mt-1 text-xs text-[#64748B] leading-5">
                Your salary, loan, and savings figures stay on your device. Read our{" "}
                <Link href="/privacy" className="text-[#246BFD] font-semibold hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <div className="rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-4">
              <div className="font-bold text-[#101C35]">Educational Purpose</div>
              <p className="mt-1 text-xs text-[#64748B] leading-5">
                Outputs are planning estimates, not SEBI-registered investment or tax advice. See{" "}
                <Link href="/disclaimer" className="text-[#246BFD] font-semibold hover:underline">
                  Disclaimer
                </Link>
                .
              </p>
            </div>
            <div className="rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-4">
              <div className="font-bold text-[#101C35]">About &amp; Support</div>
              <p className="mt-1 text-xs text-[#64748B] leading-5">
                Learn more{" "}
                <Link href="/about" className="text-[#246BFD] font-semibold hover:underline">
                  About NexzyMoney
                </Link>{" "}
                or reach our team via{" "}
                <Link href="/contact" className="text-[#246BFD] font-semibold hover:underline">
                  Contact
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
