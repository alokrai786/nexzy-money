import Link from "next/link";

export const metadata = {
title: "Home Loan Prepayment vs Investing in SIP: Which Builds More Net Worth?",
description: "Learn how paying just 1 extra EMI per year or making partial prepayments slashes your 20-year home loan tenure and total interest.",
};

export default function GuidePage() {
return (
  <main className="container py-14">
    <article className="max-w-3xl">
      <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-700">
        <span>Loans & Debt</span>
        <span>•</span>
        <span>5 min read</span>
      </div>
      <h1 className="text-3xl md:text-5xl font-black mt-3 leading-tight text-slate-950">
        Home Loan Prepayment vs Investing in SIP: Which Builds More Net Worth?
      </h1>
      <p className="text-lg text-slate-600 mt-5 leading-8">
        Learn how paying just 1 extra EMI per year or making partial prepayments slashes your 20-year home loan tenure and total interest.
      </p>

      <div className="my-8 p-6 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase text-blue-800">Interactive Tool</div>
          <div className="text-base font-bold text-slate-900 mt-0.5">Run your own numbers with charts &amp; PDF export</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/loan-prepayment-calculator" className="btn btn-primary text-sm">
            Calculate Prepayment Savings →
          </Link>
          <Link href="/home-loan-emi-calculator" className="btn btn-secondary text-sm">
            Check Home Loan EMI
          </Link>
        </div>
      </div>

      <div className="space-y-8 mt-8">
        <section>
        <h2 className="text-2xl font-bold text-slate-900">How Front-Loaded Interest Works in Home Loans</h2>
        <p className="text-slate-600 mt-3 leading-8">During the first 5 to 7 years of a 20-year home loan at 8.5%–9% interest, nearly 70% to 80% of every EMI goes toward interest rather than principal. Even a modest annual prepayment in the early years wipes out lakhs in future interest.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">The 1 Extra EMI Per Year Formula</h2>
        <p className="text-slate-600 mt-3 leading-8">Paying just one extra EMI every year—or increasing your EMI by 5% annually—typically reduces a 20-year loan tenure by 4 to 6 years without straining monthly cash flow.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Balancing Prepayment With Equity SIPs</h2>
        <p className="text-slate-600 mt-3 leading-8">If your home loan rate is around 8.5% and diversified equity mutual funds can deliver 11%–12% over 10+ years, a hybrid approach works well: prepay aggressively during the first 5 years to reduce debt stress, while keeping a core monthly SIP running uninterrupted.</p>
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
