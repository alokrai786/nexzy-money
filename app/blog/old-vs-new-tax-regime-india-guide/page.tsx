import Link from "next/link";

export const metadata = {
title: "Old vs New Tax Regime in India: How Salaried Employees Should Choose",
description: "Understand standard deduction, HRA exemption, Section 80C, and breakeven deduction thresholds between the Old and New Tax Regimes.",
};

export default function GuidePage() {
return (
  <main className="container py-14">
    <article className="max-w-3xl">
      <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-700">
        <span>Income Tax & Salary</span>
        <span>•</span>
        <span>6 min read</span>
      </div>
      <h1 className="text-3xl md:text-5xl font-black mt-3 leading-tight text-slate-950">
        Old vs New Tax Regime in India: How Salaried Employees Should Choose
      </h1>
      <p className="text-lg text-slate-600 mt-5 leading-8">
        Understand standard deduction, HRA exemption, Section 80C, and breakeven deduction thresholds between the Old and New Tax Regimes.
      </p>

      <div className="my-8 p-6 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase text-blue-800">Interactive Tool</div>
          <div className="text-base font-bold text-slate-900 mt-0.5">Run your own numbers with charts &amp; PDF export</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/income-tax-calculator" className="btn btn-primary text-sm">
            Compare Tax Regimes Now →
          </Link>
          <Link href="/hra-calculator" className="btn btn-secondary text-sm">
            Calculate HRA Exemption
          </Link>
        </div>
      </div>

      <div className="space-y-8 mt-8">
        <section>
        <h2 className="text-2xl font-bold text-slate-900">When the New Tax Regime Wins Automatically</h2>
        <p className="text-slate-600 mt-3 leading-8">With lower slab rates, a ₹75,000 standard deduction for salaried employees, and zero requirement to lock money into tax-saving instruments, the New Tax Regime benefits taxpayers who do not pay high house rent or heavy home loan interest.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">When the Old Tax Regime Still Saves More</h2>
        <p className="text-slate-600 mt-3 leading-8">If you live in a rented metro apartment claiming substantial HRA under Section 10(13A), max out ₹1.5 Lakh under Section 80C (EPF, PPF, ELSS), claim ₹50,000 in NPS 80CCD(1B), and pay health insurance premiums under 80D, your total deductions can exceed the breakeven threshold.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Check Your Exact CTC Structure First</h2>
        <p className="text-slate-600 mt-3 leading-8">Before choosing at the start of the financial year, run both your gross CTC breakdown and HRA exemption numbers side by side so you optimize monthly TDS deductions cleanly.</p>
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
