import Link from "next/link";
import { SipCalculator } from "@/components/SipCalculator";

export const metadata = {
  title: "SIP Calculator India – Mutual Fund SIP Return & Wealth Estimator | NexzyMoney",
  description: "Calculate monthly SIP maturity value, invested capital, and compounding returns in Indian Rupees (₹) across 1 to 40 years.",
  alternates: { canonical: "https://nexzy.online" },
};

export default function Page() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-black text-[#101C35]">SIP Calculator</h1>
      <p className="muted mt-3 max-w-2xl">Estimate how a disciplined monthly Systematic Investment Plan (SIP) grows over time under compounding return assumptions in ₹ INR.</p>
      <div className="mt-8"><SipCalculator /></div>
      <section className="card p-6 mt-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-[#101C35]">How Mutual Fund SIP Compounding Works</h2>
        <p>A Systematic Investment Plan (SIP) invests a fixed sum every month, averaging purchase cost across market cycles (Rupee Cost Averaging) while compounding gains: <code>FV = P × [((1 + r)^n - 1) / r] × (1 + r)</code>.</p>
        <h3 className="text-base font-bold text-[#101C35]">Worked Example: ₹10,000 Monthly SIP for 15 Years</h3>
        <p>Investing ₹10,000/month for 15 years (180 installments = ₹18,00,000 invested) at an illustrative 12% p.a. builds ~₹50,45,760—generating over ₹32.45 Lakhs in compounding gains.</p>
        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold text-[#246BFD]">
          <Link href="/step-up-sip-calculator">Step-Up SIP Calculator →</Link>
          <Link href="/crorepati-sip-calculator">Crorepati SIP Planner →</Link>
          <Link href="/lumpsum-calculator">Lumpsum Calculator →</Link>
        </div>
      </section>
    </main>
  );
}
