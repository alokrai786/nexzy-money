import Link from "next/link";

export const metadata = {
title: "Sukanya Samriddhi Yojana (SSY) vs PPF: Best Tax-Free Scheme for Your Daughter",
description: "Compare interest rates, 21-year maturity rules, EEE tax-free status, and corpus growth between SSY and Public Provident Fund.",
};

export default function GuidePage() {
return (
  <main className="container py-14">
    <article className="max-w-3xl">
      <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-700">
        <span>Safe Savings & Govt Schemes</span>
        <span>•</span>
        <span>4 min read</span>
      </div>
      <h1 className="text-3xl md:text-5xl font-black mt-3 leading-tight text-slate-950">
        Sukanya Samriddhi Yojana (SSY) vs PPF: Best Tax-Free Scheme for Your Daughter
      </h1>
      <p className="text-lg text-slate-600 mt-5 leading-8">
        Compare interest rates, 21-year maturity rules, EEE tax-free status, and corpus growth between SSY and Public Provident Fund.
      </p>

      <div className="my-8 p-6 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase text-blue-800">Interactive Tool</div>
          <div className="text-base font-bold text-slate-900 mt-0.5">Run your own numbers with charts &amp; PDF export</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/sukanya-samriddhi-calculator" className="btn btn-primary text-sm">
            Open Sukanya Samriddhi Calculator →
          </Link>
          <Link href="/ppf-calculator" className="btn btn-secondary text-sm">
            Compare With PPF Calculator
          </Link>
        </div>
      </div>

      <div className="space-y-8 mt-8">
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Higher Sovereign Interest & EEE Tax Protection</h2>
        <p className="text-slate-600 mt-3 leading-8">Sukanya Samriddhi Yojana (SSY) offers one of the highest sovereign-backed interest rates in India (higher than PPF) along with Exempt-Exempt-Exempt (EEE) tax status—meaning deposits qualify under 80C, annual interest compounds tax-free, and the final maturity payout is completely tax-free.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Deposit Tenure vs Maturity Period</h2>
        <p className="text-slate-600 mt-3 leading-8">Under SSY rules, you deposit funds for the first 15 years from account opening, and the corpus continues earning compound interest until the 21st year, with partial withdrawal allowed for higher education after age 18.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Building a ₹70+ Lakh Education Corpus</h2>
        <p className="text-slate-600 mt-3 leading-8">Investing the maximum ₹1.5 Lakh per financial year early in April maximizes monthly interest calculations and builds a substantial, zero-volatility foundation for higher education or marriage expenses.</p>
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
