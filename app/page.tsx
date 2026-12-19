"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import CalculatorWrapper, { type CalculatorId } from "@/components/CalculatorCard";
import { AdSlot } from "@/components/AdSlot";
import { CreditCardIntelligence } from "@/components/CreditCardIntelligence";
import { DIRECTORY_TOOLS, FINTECH_CATEGORIES, type FintechCategorySlug } from "@/lib/directory";

const WORKBENCH_SHORTCUTS: { id: CalculatorId; label: string; href: string }[] = [
  { id: "sip", label: "SIP", href: "/sip-calculator" },
  { id: "step-up-sip", label: "Step-Up SIP", href: "/step-up-sip-calculator" },
  { id: "fire-engine", label: "FIRE", href: "/fire-calculator" },
  { id: "ppf", label: "PPF", href: "/ppf-calculator" },
  { id: "crypto-tax", label: "Crypto Tax", href: "/crypto-tax-calculator" },
  { id: "crorepati-sip", label: "₹1 Cr Goal", href: "/crorepati-sip-calculator" },
];

const CREDIT_CARD_CATEGORIES = [
  { segment: "Everyday Cashback Cards", idealFor: "Online shopping, groceries, utility bills & UPI spends", annualFee: "₹500 – ₹1,000 (waived on ₹1L–₹2L spend)", rewards: "1.5% – 5% direct statement cashback", eligibility: "Age 21–60, credit score 730+", badge: "Best for Simplicity" },
  { segment: "Reward Points & Lifestyle Cards", idealFor: "Dining, fuel waivers & milestone vouchers", annualFee: "₹1,000 – ₹2,500 (waived on annual spend)", rewards: "2X – 10X reward points per ₹100/₹150", eligibility: "Income ₹40,000+/mo, 750+ score", badge: "Balanced Value" },
];

const DAILY_INSIGHTS = [
  { tag: "SIP & Compounding", title: "Why a 10% Annual Step-Up Beats a Flat SIP", summary: "Increasing your monthly SIP by 10% each year can cut the time needed to reach ₹1 Crore by 4 to 5 years without straining first-year cash flow.", linkHref: "/step-up-sip-calculator", linkText: "Simulate Step-Up SIP →" },
  { tag: "Tax Awareness", title: "Breakeven Rule: Old vs New Tax Regime", summary: "With the ₹75,000 standard deduction in the New Regime, the Old Regime generally saves more only when deductions exceed ₹3.75L–₹4.25L.", linkHref: "/income-tax-calculator", linkText: "Compare Both Regimes →" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | FintechCategorySlug>("all");
  const [activeCalcId, setActiveCalcId] = useState<CalculatorId>("sip");
  const [activeTab, setActiveTab] = useState<"calculators" | "credit-cards" | "saved-workspace">("calculators");
  const [savedPlans, setSavedPlans] = useState<{ id: string; name: string; targetAmount: number; savedAmount: number; targetYear: number }[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  useEffect(() => {
    try {
      const p = localStorage.getItem("nexzy_saved_plans_v1");
      if (p) setSavedPlans(JSON.parse(p));
      const h = localStorage.getItem("nexzy_search_history_v1");
      if (h) setSearchHistory(JSON.parse(h));
    } catch {}
  }, []);
  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) return;
    const t = setTimeout(() => {
      setSearchHistory((prev) => {
        const next = [q, ...prev.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 8);
        try { localStorage.setItem("nexzy_search_history_v1", JSON.stringify(next)); } catch {}
        return next;
      });
    }, 700);
    return () => clearTimeout(t);
  }, [searchQuery]);
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash;
      if (h === "#credit-cards") setActiveTab("credit-cards");
      else if (h === "#saved-workspace") setActiveTab("saved-workspace");
      else if (h === "#financial-tools") setActiveTab("calculators");
      else return;
      document.getElementById("explore-hub")?.scrollIntoView({ behavior: "smooth" });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const activeShortcut = WORKBENCH_SHORTCUTS.find((s) => s.id === activeCalcId) ?? WORKBENCH_SHORTCUTS[0];
  const filteredDirectory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DIRECTORY_TOOLS.filter((t) => (selectedCategory === "all" || t.categorySlug === selectedCategory) && (!q || t.name.toLowerCase().includes(q) || t.purpose.toLowerCase().includes(q)));
  }, [searchQuery, selectedCategory]);

  return (
    <main className="bg-slate-50 text-slate-900">
      <section className="border-b border-[#1E3A5F] bg-gradient-to-br from-[#081226] via-[#0F2342] to-[#0B3B32] text-white">
        <div className="container py-8 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">India Personal Finance • ₹ INR Precision</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">Make smarter money moves.</h1>
            <p className="text-sm text-slate-300">45 Indian Rupee calculators, credit card comparisons, and guides—calculated privately in your browser.</p>
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search SIP, Home Loan EMI, Tax, PPF, FD..." className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-emerald-400 focus:outline-none" />
            <div className="flex flex-wrap gap-1.5">
              {[{ l: "Home Loan EMI", h: "/home-loan-emi-calculator" }, { l: "Income Tax", h: "/income-tax-calculator" }, { l: "Salary / CTC", h: "/salary-calculator" }, { l: "NPS", h: "/nps-calculator" }, { l: "GST", h: "/gst-calculator" }].map((i) => (
                <Link key={i.h} href={i.h} className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200 hover:bg-white/10">{i.l}</Link>
              ))}
            </div>
            <p className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[11px] text-slate-300"><strong className="text-emerald-300">100% Client-Side & Educational:</strong> Mathematical estimates for planning—verify tax or lending terms with a certified advisor.</p>
          </div>
          <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-white text-slate-900 shadow-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <div className="flex flex-wrap gap-1.5">
                {WORKBENCH_SHORTCUTS.map((tab) => (
                  <button key={tab.id} type="button" onClick={() => setActiveCalcId(tab.id)} className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${activeCalcId === tab.id ? "bg-[#0F2342] text-white" : "bg-white text-slate-700 border border-slate-200"}`}>{tab.label}</button>
                ))}
              </div>
              <Link href={activeShortcut.href} className="text-xs font-semibold text-[#16A47B] hover:underline">Full Page →</Link>
            </div>
            <div className="p-4 max-h-[500px] overflow-y-auto"><CalculatorWrapper activeId={activeCalcId} /></div>
          </div>
        </div>
      </section>
      <section id="explore-hub" className="container py-8 scroll-mt-20"><span id="financial-tools" /><span id="credit-cards" /><span id="saved-workspace" />
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            {(["calculators", "credit-cards", "saved-workspace"] as const).map((t) => (
              <button key={t} type="button" onClick={() => setActiveTab(t)} className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-bold capitalize ${activeTab === t ? "bg-[#0F2342] text-white" : "text-slate-600 hover:text-slate-900"}`}>{t === "calculators" ? `All Calculators (${DIRECTORY_TOOLS.length})` : t === "credit-cards" ? "Credit Cards" : "Saved Plans Workspace"}</button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-xs"><Link href="/blog" className="font-semibold text-[#0F2342] hover:underline">Finance Guides →</Link><span>•</span><Link href="/saved-plans" className="font-semibold text-[#16A47B] hover:underline">Saved Plans</Link></div>
        </div>
        {activeTab === "calculators" && (
          <div className="mt-5">
            <div className="flex flex-wrap gap-2 mb-5">
              <button type="button" onClick={() => setSelectedCategory("all")} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${selectedCategory === "all" ? "bg-[#0F2342] text-white" : "bg-white border border-slate-200 text-slate-700"}`}>All ({DIRECTORY_TOOLS.length})</button>
              {FINTECH_CATEGORIES.map((c) => (
                <button key={c.slug} type="button" onClick={() => setSelectedCategory(c.slug)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${selectedCategory === c.slug ? "bg-[#0F2342] text-white" : "bg-white border border-slate-200 text-slate-700"}`}>{c.name} ({c.count})</button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredDirectory.map((t) => (
                <Link key={t.id} href={t.href} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-[#16A47B] transition">
                  <span className="text-[11px] font-semibold uppercase text-[#16A47B]">{t.categoryName}</span>
                  <h2 className="mt-1 text-base font-bold text-slate-900">{t.name}</h2>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{t.purpose}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
        {activeTab === "credit-cards" && (
          <div className="mt-5 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {CREDIT_CARD_CATEGORIES.map((c) => (
                <div key={c.segment} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between"><h2 className="text-base font-bold">{c.segment}</h2><span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#16A47B]">{c.badge}</span></div>
                  <p className="mt-1.5 text-xs text-slate-600">{c.idealFor}</p>
                  <p className="mt-2 text-xs text-slate-700"><strong>Fee:</strong> {c.annualFee} • <strong>Rewards:</strong> {c.rewards}</p>
                  <p className="mt-1 text-xs text-slate-600"><strong>Eligibility:</strong> {c.eligibility}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><CreditCardIntelligence /></div>
          </div>
        )}
        {activeTab === "saved-workspace" && (
          <div className="mt-5 grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-slate-900">Saved Financial Plans ({savedPlans.length})</h2>
                <Link href="/saved-plans" className="rounded-lg bg-[#0F2342] px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800">+ Manage / Add Plan</Link>
              </div>
              {savedPlans.length === 0 ? (
                <p className="text-xs text-slate-600">No custom plans saved yet. Open <Link href="/saved-plans" className="font-semibold text-[#16A47B] underline">Saved Plans</Link> to create your first financial goal.</p>
              ) : (
                <div className="space-y-2.5">
                  {savedPlans.map((p) => {
                    const pct = Math.min(100, Math.round((p.savedAmount / Math.max(1, p.targetAmount)) * 100));
                    return (
                      <div key={p.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                        <div className="flex justify-between text-xs font-bold text-slate-800"><span>{p.name} ({p.targetYear})</span><span>{pct}%</span></div>
                        <p className="text-[11px] text-slate-600 mt-0.5">₹{p.savedAmount.toLocaleString("en-IN")} saved of ₹{p.targetAmount.toLocaleString("en-IN")}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-slate-900">Recent Search History ({searchHistory.length})</h2>
                {searchHistory.length > 0 && <button type="button" onClick={() => { setSearchHistory([]); try { localStorage.removeItem("nexzy_search_history_v1"); } catch {} }} className="text-xs font-semibold text-rose-600 hover:underline">Clear</button>}
              </div>
              {searchHistory.length === 0 ? (
                <p className="text-xs text-slate-600">Your recent calculator searches will appear here automatically.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((term) => (
                    <button key={term} type="button" onClick={() => { setSearchQuery(term); setActiveTab("calculators"); }} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-[#16A47B]">{term} ↗</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        <div className="mt-8"><AdSlot slotId="nexzy-home-mid-banner" /></div>
      </section>
    </main>
  );
}
