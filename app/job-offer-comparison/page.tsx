import Link from "next/link";
import { JobOfferComparison } from "@/components/JobOfferComparison";

export const metadata = {
  title: "Job Offer Comparison Calculator India – Compare CTC, In-Hand Salary & Perks | NexzyMoney",
  description: "Compare two Indian job offers side by side across fixed CTC, variable bonus, EPF, HRA, tax regime impact, and net monthly take-home pay.",
  alternates: { canonical: "https://nexzy.online" },
};

export default function Page() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-black text-[#101C35]">Job Offer Comparison Calculator</h1>
      <p className="muted mt-3 max-w-2xl">Compare two job offers beyond headline CTC—evaluate actual monthly in-hand salary, employer PF, variable pay risk, and tax impact in ₹ INR.</p>
      <div className="mt-8"><JobOfferComparison /></div>
      <section className="card p-6 mt-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-[#101C35]">How to Compare Two Job Offers in India</h2>
        <p>In India, a higher Cost to Company (CTC) does not always translate into higher monthly take-home pay. Employer EPF contributions (12% of Basic), gratuity accruals, performance-linked variable bonuses, and ESOP vesting schedules are bundled into CTC.</p>
        <h3 className="text-base font-bold text-[#101C35]">Worked Example: ₹18 LPA vs ₹20 LPA Offer</h3>
        <p>Offer A at ₹18 LPA with 100% fixed pay (₹15.6 L net after PF &amp; New Regime tax) yields ~₹1.30 L/month in hand. Offer B at ₹20 LPA with 20% variable bonus (₹4 L) leaves ₹16 LPA fixed—yielding ~₹1.16 L/month guaranteed cash flow.</p>
        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold text-[#246BFD]">
          <Link href="/salary-calculator">CTC to In-Hand Calculator →</Link>
          <Link href="/salary-hike-calculator">Salary Hike Calculator →</Link>
          <Link href="/income-tax-calculator">Income Tax Calculator →</Link>
        </div>
      </section>
    </main>
  );
}
