import Link from "next/link";
import { OneCororeCalculator } from "@/components/OneCororeCalculator";

export const metadata = {
  title: "₹1 Crore Goal Calculator India – Monthly SIP Needed to Reach ₹1 Cr | NexzyMoney",
  description: "Calculate the exact monthly SIP or lump-sum investment needed in Indian Rupees (₹) to reach your first ₹1 Crore milestone across 5 to 30 years.",
  alternates: { canonical: "https://nexzy.online" },
};

export default function Page() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-black text-[#101C35]">₹1 Crore Goal Calculator</h1>
      <p className="muted mt-3 max-w-2xl">Find the exact monthly SIP amount required to reach your first ₹1 Crore wealth milestone in ₹ INR.</p>
      <div className="mt-8"><OneCororeCalculator /></div>
      <section className="card p-6 mt-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-[#101C35]">How Fast Can You Build Your First ₹1 Crore in India?</h2>
        <p>Reaching ₹1 Crore depends on your investment horizon, expected return rate, and whether you step up contributions annually. Starting 5 years earlier often cuts your required monthly SIP nearly in half.</p>
        <h3 className="text-base font-bold text-[#101C35]">Worked Example: ₹1 Crore in 10, 15, or 20 Years (at 12% p.a.)</h3>
        <p>To accumulate ₹1,00,00,000 at an illustrative 12% annual return requires ~₹43,471/month for 10 years, ~₹20,017/month for 15 years, or just ~₹10,009/month over 20 years.</p>
        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold text-[#246BFD]">
          <Link href="/crorepati-sip-calculator">Crorepati SIP Planner →</Link>
          <Link href="/step-up-sip-calculator">Step-Up SIP Calculator →</Link>
          <Link href="/fire-calculator">FIRE Independence Engine →</Link>
        </div>
      </section>
    </main>
  );
}
