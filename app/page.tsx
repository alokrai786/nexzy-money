'use client';

import { useState } from 'react';
import Link from 'next/link';
import CalculatorWrapper, {
  CALCULATORS,
  CALCULATOR_CATEGORIES,
  CalculatorCard,
  type CalculatorCategory,
  type CalculatorId,
} from '@/components/CalculatorCard';

const standaloneTools = [
  ['/salary-calculator', 'CTC → In-Hand Salary', 'Understand gross, tax, PF and estimated take-home pay.', '💰'],
  ['/salary-hike-calculator', 'Salary Hike Calculator', 'Calculate how a salary hike changes your CTC.', '📈'],
  ['/income-tax-calculator', 'Income Tax Calculator', 'Estimate tax liability with a financial-year aware structure.', '🧾'],
  ['/old-vs-new-tax-regime', 'Old vs New Tax Regime', 'Compare estimated tax under both regimes.', '⚖️'],
  ['/home-loan-emi-calculator', 'Home Loan EMI', 'Estimate EMI, interest and total repayment.', '🏠'],
  ['/loan-prepayment-calculator', 'Loan Prepayment', 'See how prepayment can reduce loan interest.', '💳'],
  ['/sip-calculator', 'SIP Calculator', 'Estimate corpus from a monthly SIP.', '📊'],
  ['/step-up-sip-calculator', 'Step-Up SIP', 'Calculate the impact of increasing your SIP every year.', '🚀'],
  ['/1-crore-calculator', '₹1 Crore Goal', 'Find the SIP needed to reach your target corpus.', '💎'],
  ['/retirement-calculator', 'Retirement Calculator', 'Estimate your retirement corpus and monthly requirement.', '🌅'],
  ['/fd-calculator', 'FD Calculator', 'Calculate fixed deposit maturity amount and interest earned.', '🏦'],
  ['/ppf-calculator', 'PPF Calculator', 'Estimate Public Provident Fund maturity and yearly growth.', '🛡️'],
  ['/gst-calculator', 'GST Calculator', 'Calculate GST inclusive and exclusive amounts instantly.', '🧮'],
  ['/job-offer-comparison', 'Job Offer Comparison', 'Compare two job offers beyond headline CTC.', '⭐'],
  ['/financial-health', 'Financial Health Score', 'Understand your financial health using transparent metrics.', '❤️'],
['/emi-reminder', 'EMI & SIP Reminder', 'Track monthly EMI & SIP due dates and export calendar (.ics) alerts.', '🔔'],
['/saved-plans', 'Saved Financial Plans', 'Bookmark and track progress toward your personal wealth milestones.', '🎯'],
] as const;

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CalculatorCategory>('All');
  const [activeId, setActiveId] = useState<CalculatorId>('sip');

  const visibleCalculators =
    selectedCategory === 'All'
      ? CALCULATORS
      : CALCULATORS.filter((c) => c.category === selectedCategory);

  return (
    <main>
      <section className="bg-white">
        <div className="container py-16 md:py-24 grid lg:grid-cols-[1.2fr_.8fr] gap-12 items-center">
          <div>
            <div className="inline-flex rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-bold">
              Built for India 🇮🇳
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mt-5 leading-[1.02]">
              Understand Your <span className="gradient-text">Money</span> in Seconds.
            </h1>
            <p className="text-lg text-slate-600 mt-6 max-w-2xl leading-8">
              Calculate salary, tax, EMIs, investments and financial goals with interactive charts designed around Indian money decisions.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#interactive-calculators" className="btn btn-primary">
                Launch 45+ Calculators
              </a>
              <Link href="/job-offer-comparison" className="btn btn-secondary">
                Compare Job Offers
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-10 max-w-xl">
              <div className="card p-4">
                <b>₹</b>
                <div className="text-xs muted mt-1">Indian format</div>
              </div>
              <div className="card p-4">
                <b>45+</b>
                <div className="text-xs muted mt-1">Interactive tools</div>
              </div>
              <div className="card p-4">
                <b>100%</b>
                <div className="text-xs muted mt-1">No forced signup</div>
              </div>
            </div>
          </div>
          <div className="card p-7 bg-slate-950 text-white">
            <div className="text-sm text-slate-400">MoneyMeter Snapshot</div>
            <h2 className="text-2xl font-bold mt-2">Quick-Launch a Calculator</h2>
            <div className="mt-6 space-y-3">
              {[
                { label: 'Monthly SIP Wealth Builder', id: 'sip' as CalculatorId, cat: 'Invest' as CalculatorCategory },
                { label: 'Home Loan EMI & Interest', id: 'home-loan' as CalculatorId, cat: 'Borrow' as CalculatorCategory },
                { label: 'PPF Long-Term Corpus', id: 'ppf' as CalculatorId, cat: 'Save' as CalculatorCategory },
                { label: 'Retirement Corpus Planner', id: 'retirement' as CalculatorId, cat: 'Plan' as CalculatorCategory },
                { label: 'Income Tax Estimator', id: 'income-tax' as CalculatorId, cat: 'Tax & pay' as CalculatorCategory },
              ].map((item) => (
                <a
                  key={item.id}
                  href="#interactive-calculators"
                  onClick={() => {
                    setSelectedCategory('All');
                    setActiveId(item.id);
                  }}
                  className="block rounded-xl bg-white/10 hover:bg-white/20 transition px-3 py-2 text-sm"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-6">
              Estimates are educational and should be verified before financial decisions.
            </p>
          </div>
        </div>
      </section>

      <section id="interactive-calculators" className="container py-16">
        <div className="max-w-3xl">
          <div className="text-blue-700 font-bold text-sm">INTERACTIVE SUITE • 45+ CALCULATORS</div>
          <h2 className="text-3xl md:text-4xl font-black mt-2">
            Explore All 45+ Financial Calculators
          </h2>
          <p className="text-lg text-slate-600 mt-3">
            Filter by goal, pick any calculator below, and adjust sliders to see real-time Indian Rupee projections and charts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-8">
          {(['All', ...CALCULATOR_CATEGORIES] as const).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition ${
                selectedCategory === category
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mt-6">
          {visibleCalculators.map((calc) => (
            <button
              key={calc.id}
              type="button"
              onClick={() => setActiveId(calc.id)}
              className={`text-left p-3 rounded-xl border transition ${
                activeId === calc.id
                  ? 'border-blue-700 bg-blue-50 text-blue-900 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-blue-300 text-slate-800'
              }`}
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {calc.category}
              </div>
              <div className="text-sm font-bold mt-0.5 leading-snug">{calc.name}</div>
            </button>
          ))}
        </div>

        <div className="mt-8">
          <CalculatorWrapper activeId={activeId} />
        </div>
      </section>

      <section id="tools" className="container py-16 border-t border-slate-200">
        <div className="max-w-2xl">
          <div className="text-blue-700 font-bold text-sm">DEEP-DIVE PAGES</div>
          <h2 className="text-3xl md:text-4xl font-black mt-2">Dedicated Full-Page Calculators</h2>
          <p className="text-lg text-slate-600 mt-3">
            Open any standalone tool for detailed breakdowns, comparisons, and financial health checks.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {standaloneTools.map(([href, title, desc, icon]) => (
            <CalculatorCard key={href} href={href} title={title} description={desc} icon={icon} />
          ))}
        </div>
      </section>

      <section className="container pb-16">
        <div className="card p-8 md:p-10 bg-gradient-to-br from-blue-50 to-teal-50">
          <div className="max-w-3xl">
            <div className="text-sm font-bold text-teal-700">WHY NEXZY MONEY</div>
            <h2 className="text-3xl font-black mt-2">Simple. Transparent. Indian.</h2>
            <p className="text-slate-700 mt-3">
              All calculations are done instantly in your browser. No signup required. No ads. Built by people who care about Indian financial literacy.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
