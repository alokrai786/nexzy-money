import Link from "next/link";
import { RetirementCalculator } from "@/components/RetirementCalculator";

export const metadata = {
  title: "Retirement Calculator India – Inflation-Adjusted Corpus & Monthly SIP | NexzyMoney",
  description: "Estimate your inflation-adjusted retirement corpus in Indian Rupees (₹) and the monthly SIP required to retire comfortably.",
  alternates: { canonical: "https://nexzy.online" },
};

export default function Page() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-black text-[#101C35]">Retirement Corpus Calculator</h1>
      <p className="muted mt-3 max-w-2xl">Plan an inflation-adjusted retirement corpus in ₹ INR and calculate the monthly SIP needed to sustain post-retirement expenses.</p>
      <div className="mt-8"><RetirementCalculator /></div>
      <section className="card p-6 mt-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-[#101C35]">How Retirement Planning Works in India</h2>
        <p>In India, lifestyle and healthcare inflation averages 6%–8% annually, meaning ₹60,000 in monthly expenses at age 30 grows to ~₹3.44 Lakhs/month by age 60. Your retirement corpus must outpace inflation while funding 25–30 years of withdrawals.</p>
        <h3 className="text-base font-bold text-[#101C35]">Worked Example: Retiring at 60 from Age 30</h3>
        <p>To build a ₹5 Crore retirement corpus over 30 years at an illustrative 12% equity SIP return, you need ~₹14,200/month—or just ~₹6,800/month if you step up your SIP by 10% each year.</p>
        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold text-[#246BFD]">
          <Link href="/fire-calculator">FIRE Independence Engine →</Link>
          <Link href="/nps-calculator">NPS Calculator →</Link>
          <Link href="/swp-calculator">SWP Withdrawal Planner →</Link>
        </div>
      </section>
    </main>
  );
}
