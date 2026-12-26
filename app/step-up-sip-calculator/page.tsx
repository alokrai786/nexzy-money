import Link from "next/link";
import { StepUpSipCalculator } from "@/components/StepUpSipCalculator";

export const metadata = {
  title: "Step-Up SIP Calculator India – Annual Top-Up Mutual Fund SIP Growth | NexzyMoney",
  description: "Model annual percentage or fixed rupee increases in your monthly SIP in ₹ INR and see how top-up compounding accelerates wealth creation.",
  alternates: { canonical: "https://nexzy.online" },
};

export default function Page() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-black text-[#101C35]">Step-Up SIP Calculator</h1>
      <p className="muted mt-3 max-w-2xl">Simulate how increasing your monthly SIP by 5%–15% every year alongside salary increments compounds your long-term corpus in ₹ INR.</p>
      <div className="mt-8"><StepUpSipCalculator /></div>
      <section className="card p-6 mt-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-[#101C35]">Why Step-Up SIPs Outperform Flat SIPs in India</h2>
        <p>As salaried professionals receive annual appraisals, keeping a flat SIP lowers your real savings rate over time. Stepping up your SIP by 10% each year aligns investments with income growth without straining first-year budgets.</p>
        <h3 className="text-base font-bold text-[#101C35]">Worked Example: ₹10,000 SIP with 10% Annual Step-Up</h3>
        <p>A flat ₹10,000/month SIP for 20 years at 12% p.a. grows to ~₹99.91 Lakhs. Adding a 10% annual step-up grows the corpus to ~₹1.99 Crore—nearly doubling your final wealth.</p>
        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold text-[#246BFD]">
          <Link href="/sip-calculator">Standard SIP Calculator →</Link>
          <Link href="/1-crore-calculator">₹1 Crore Goal Calculator →</Link>
          <Link href="/crorepati-sip-calculator">Crorepati SIP Planner →</Link>
        </div>
      </section>
    </main>
  );
}
