import Link from "next/link";

export const metadata = {
title: "Nexzy Money Guides – Indian Personal Finance, Tax, SIP & Loan Playbooks",
description: "Practical, actionable Indian personal finance guides on SIP wealth building, Old vs New tax regime, home loan prepayment, Sukanya Samriddhi, and FIRE retirement.",
};

export default function Page() {
return (
  <main className="container py-14">
    <div className="max-w-3xl">
      <div className="text-blue-700 font-bold text-sm">FINANCIAL LITERACY LIBRARY</div>
      <h1 className="text-4xl md:text-5xl font-black mt-2">Nexzy Money Guides</h1>
      <p className="text-lg text-slate-600 mt-4 leading-8">
        Practical, jargon-free guides on Indian income tax, SIP compounding, home loan prepayment, government savings schemes, and early retirement.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        <Link
        key="how-to-reach-1-crore-with-step-up-sip"
        href="/blog/how-to-reach-1-crore-with-step-up-sip"
        className="card p-6 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between group"
      >
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-blue-700">
            <span>Mutual Funds & SIP</span>
            <span className="text-slate-400">5 min read</span>
          </div>
          <h2 className="text-xl font-bold mt-3 group-hover:text-blue-700 transition leading-snug">
            How to Reach ₹1 Crore Faster in India: Regular SIP vs 10% Step-Up SIP
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-6">
            Compare monthly SIP amounts, time horizons, and compounding impact when you increase your SIP by 10% every year as your salary grows.
          </p>
        </div>
        <div className="text-blue-700 text-sm font-bold mt-5">
          Read guide →
        </div>
      </Link>
        <Link
        key="old-vs-new-tax-regime-india-guide"
        href="/blog/old-vs-new-tax-regime-india-guide"
        className="card p-6 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between group"
      >
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-blue-700">
            <span>Income Tax & Salary</span>
            <span className="text-slate-400">6 min read</span>
          </div>
          <h2 className="text-xl font-bold mt-3 group-hover:text-blue-700 transition leading-snug">
            Old vs New Tax Regime in India: How Salaried Employees Should Choose
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-6">
            Understand standard deduction, HRA exemption, Section 80C, and breakeven deduction thresholds between the Old and New Tax Regimes.
          </p>
        </div>
        <div className="text-blue-700 text-sm font-bold mt-5">
          Read guide →
        </div>
      </Link>
        <Link
        key="home-loan-prepayment-vs-sip-strategy"
        href="/blog/home-loan-prepayment-vs-sip-strategy"
        className="card p-6 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between group"
      >
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-blue-700">
            <span>Loans & Debt</span>
            <span className="text-slate-400">5 min read</span>
          </div>
          <h2 className="text-xl font-bold mt-3 group-hover:text-blue-700 transition leading-snug">
            Home Loan Prepayment vs Investing in SIP: Which Builds More Net Worth?
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-6">
            Learn how paying just 1 extra EMI per year or making partial prepayments slashes your 20-year home loan tenure and total interest.
          </p>
        </div>
        <div className="text-blue-700 text-sm font-bold mt-5">
          Read guide →
        </div>
      </Link>
        <Link
        key="sukanya-samriddhi-yojana-vs-ppf-girl-child"
        href="/blog/sukanya-samriddhi-yojana-vs-ppf-girl-child"
        className="card p-6 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between group"
      >
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-blue-700">
            <span>Safe Savings & Govt Schemes</span>
            <span className="text-slate-400">4 min read</span>
          </div>
          <h2 className="text-xl font-bold mt-3 group-hover:text-blue-700 transition leading-snug">
            Sukanya Samriddhi Yojana (SSY) vs PPF: Best Tax-Free Scheme for Your Daughter
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-6">
            Compare interest rates, 21-year maturity rules, EEE tax-free status, and corpus growth between SSY and Public Provident Fund.
          </p>
        </div>
        <div className="text-blue-700 text-sm font-bold mt-5">
          Read guide →
        </div>
      </Link>
        <Link
        key="fire-early-retirement-planning-india"
        href="/blog/fire-early-retirement-planning-india"
        className="card p-6 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between group"
      >
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-blue-700">
            <span>Retirement & FIRE</span>
            <span className="text-slate-400">6 min read</span>
          </div>
          <h2 className="text-xl font-bold mt-3 group-hover:text-blue-700 transition leading-snug">
            FIRE Movement in India: How Much Corpus Do You Need to Retire Early?
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-6">
            Calculate your Lean FIRE, Regular FIRE, and Fat FIRE target corpus in India after accounting for 6%–7% lifestyle and medical inflation.
          </p>
        </div>
        <div className="text-blue-700 text-sm font-bold mt-5">
          Read guide →
        </div>
      </Link>
    </div>
  </main>
);
}
