import Link from "next/link";

export const metadata = {
title: "How to Reach ₹1 Crore Faster in India: Regular SIP vs 10% Step-Up SIP",
description: "Compare monthly SIP amounts, time horizons, and compounding impact when you increase your SIP by 10% every year as your salary grows.",
};

export default function GuidePage() {
return (
  <main className="container py-14">
    <article className="max-w-3xl">
      <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-700">
        <span>Mutual Funds & SIP</span>
        <span>•</span>
        <span>5 min read</span>
      </div>
      <h1 className="text-3xl md:text-5xl font-black mt-3 leading-tight text-slate-950">
        How to Reach ₹1 Crore Faster in India: Regular SIP vs 10% Step-Up SIP
      </h1>
      <p className="text-lg text-slate-600 mt-5 leading-8">
        Compare monthly SIP amounts, time horizons, and compounding impact when you increase your SIP by 10% every year as your salary grows.
      </p>

      <div className="my-8 p-6 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase text-blue-800">Interactive Tool</div>
          <div className="text-base font-bold text-slate-900 mt-0.5">Run your own numbers with charts &amp; PDF export</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/step-up-sip-calculator" className="btn btn-primary text-sm">
            Try Step-Up SIP Calculator →
          </Link>
          <Link href="/1-crore-calculator" className="btn btn-secondary text-sm">
            Open ₹1 Crore Goal Calculator
          </Link>
        </div>
      </div>

      <div className="space-y-8 mt-8">
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Why a Flat SIP Slows Down Wealth Creation</h2>
        <p className="text-slate-600 mt-3 leading-8">Most salaried professionals start a ₹10,000 monthly SIP and leave it unchanged for years even as their annual CTC rises by 8% to 12%. At 12% expected annual returns, a flat ₹10,000 SIP takes roughly 20 years to cross ₹1 Crore, whereas increasing that SIP by 10% each year cuts the timeline down to nearly 15 years—saving 5 full years of waiting.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Key Numbers at 12% Annualized Return</h2>
        <p className="text-slate-600 mt-3 leading-8">With a ₹15,000 starting monthly SIP and a 10% annual step-up, your total invested capital over 15 years is roughly ₹57.2 Lakhs, while compounding adds over ₹63 Lakhs in gains—crossing ₹1.20 Crore comfortably. Always model conservative 10%–12% equity returns rather than chasing peak bull-market numbers.</p>
      </section>
        <section>
        <h2 className="text-2xl font-bold text-slate-900">Actionable Rule for Salaried Investors</h2>
        <p className="text-slate-600 mt-3 leading-8">Link your SIP step-up date to your annual appraisal month. Whenever you receive an increment or annual bonus, route at least 30% to 50% of the net raise directly into your SIP before lifestyle inflation absorbs it.</p>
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
