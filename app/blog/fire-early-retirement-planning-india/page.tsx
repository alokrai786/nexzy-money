import Link from "next/link";

export const metadata = {
title: "FIRE Movement in India: How Much Corpus Do You Need to Retire Early?",
description: "Calculate your Lean FIRE, Regular FIRE, and Fat FIRE target corpus in India after accounting for 6%–7% lifestyle and medical inflation.",
};

export default function GuidePage() {
return (
  <main className="container py-14">
    <article className="max-w-3xl">
      <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-700">
        <span>Retirement & FIRE</span>
        <span>•</span>
        <span>6 min read</span>
      </div>
      <h1 className="text-3xl md:text-5xl font-black mt-3 leading-tight text-slate-950">
        FIRE Movement in India: How Much Corpus Do You Need to Retire Early?
      </h1>
      <p className="text-lg text-slate-600 mt-5 leading-8">
        Calculate your Lean FIRE, Regular FIRE, and Fat FIRE target corpus in India after accounting for 6%–7% lifestyle and medical inflation.
      </p>

      <div className="my-8 p-6 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase text-blue-800">Interactive Tool</div>
          <div className="text-base font-bold text-slate-900 mt-0.5">Run your own numbers with charts &amp; PDF export</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/fire-calculator" className="btn btn-primary text-sm">
            Calculate Your FIRE Number →
          </Link>
          <Link href="/swp-calculator" className="btn btn-secondary text-sm">
            Plan Monthly SWP Income
          </Link>
        </div>
      </div>

      <div className="space-y-8 mt-8">
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Why the Western 4% Rule Needs Adjustment in India</h2>
        <p className="text-slate-600 mt-3 leading-8">While Western retirement math often uses 25x annual expenses (a 4% safe withdrawal rate), India experiences higher structural inflation (6%–7%) and rising healthcare costs. Most Indian FIRE planners target 30x to 35x annual expenses—a safer 2.8% to 3.3% withdrawal rate.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Lean FIRE vs Regular FIRE vs Fat FIRE</h2>
        <p className="text-slate-600 mt-3 leading-8">If your current household expense is ₹80,000 per month (₹9.6 Lakhs/year), a 30x Regular FIRE corpus equals ₹2.88 Crore in today’s value, while a 40x Fat FIRE buffer gives ₹3.84 Crore for international travel and medical cushions.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Structuring Post-FIRE Cash Flow With SWP</h2>
        <p className="text-slate-600 mt-3 leading-8">Once you reach your FIRE corpus, combining a 2-year liquid/FD emergency bucket with a Systematic Withdrawal Plan (SWP) from balanced advantage or equity funds helps generate tax-efficient monthly income.</p>
      </section>
      </div>

      <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <Link href="/blog" className="text-blue-700 font-bold hover:underline">
          ← Back to all Nexzy Money Guides
        </Link>
        <Link href="/#interactive-calculators" className="text-slate-700 font-semibold hover:text-blue-700">
          Explore all 45+ Calculators →
        </Link>
      </div>
    </article>
  </main>
);
}
