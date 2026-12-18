import type { Metadata } from "next";
import Link from "next/link";
import CalculatorWrapper from "@/components/CalculatorCard";

export const metadata: Metadata = {
  title: "Old vs New Tax Regime Calculator & Comparison (FY 2026-27) | NexzyMoney",
  description:
    "Compare Old vs New Income Tax Regime for FY 2026-27 in India. Evaluate tax slabs, ₹75,000 standard deduction, Section 80C, HRA exemptions, and breakeven deductions.",
};

export default function OldVsNewTaxRegimePage() {
  return (
    <main className="container py-12">
      <nav className="text-xs font-semibold text-[#64748B] flex items-center gap-2">
        <Link href="/" className="hover:text-[#246BFD]">Home</Link>
        <span>/</span>
        <Link href="/income-tax-calculator" className="hover:text-[#246BFD]">Tax &amp; Salary</Link>
        <span>/</span>
        <span className="text-[#101C35]">Old vs New Tax Regime</span>
      </nav>

      <div className="mt-4 max-w-3xl">
        <span className="inline-block rounded-full bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          FY 2026-27 • INDIAN INCOME TAX GUIDE
        </span>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#101C35]">
          Old vs New Tax Regime Comparison
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-7">
          Calculate your exact tax liability under both Indian income tax regimes and identify which structure maximizes your net take-home salary.
        </p>
      </div>

      <section className="mt-8">
        <CalculatorWrapper activeId="income-tax" />
      </section>

      <section className="mt-10 card p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-[#101C35]">
          Key Differences: Old vs New Regime (FY 2026-27)
        </h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E6EAF0] text-[#101C35]">
                <th className="py-3 pr-4 font-bold">Feature</th>
                <th className="py-3 px-4 font-bold">New Tax Regime (Default)</th>
                <th className="py-3 pl-4 font-bold">Old Tax Regime (Optional)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAF0] text-[#17243B]">
              <tr>
                <td className="py-3 pr-4 font-semibold">Standard Deduction</td>
                <td className="py-3 px-4">₹75,000 for salaried &amp; pensioners</td>
                <td className="py-3 pl-4">₹50,000 for salaried &amp; pensioners</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Tax-Free Rebate (Sec 87A)</td>
                <td className="py-3 px-4">Zero tax up to ₹12,00,000 taxable income</td>
                <td className="py-3 pl-4">Zero tax up to ₹5,00,000 taxable income</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Section 80C, 80D &amp; HRA</td>
                <td className="py-3 px-4">Not allowed (except employer NPS u/s 80CCD(2))</td>
                <td className="py-3 pl-4">Allowed (80C up to ₹1.5L, 80D, HRA, Sec 24b)</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Best Suited For</td>
                <td className="py-3 px-4">Taxpayers with minimal deductions or zero home loan</td>
                <td className="py-3 pl-4">Taxpayers claiming high HRA + 80C + home loan interest</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
