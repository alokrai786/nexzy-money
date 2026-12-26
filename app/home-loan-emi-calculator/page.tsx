import Link from "next/link";
import { EmiCalculator } from "@/components/EmiCalculator";

export const metadata = {
  title: "Home Loan EMI Calculator India – Monthly EMI, Interest & Amortization | NexzyMoney",
  description: "Calculate monthly housing loan EMI, total interest outgo, and principal repayment schedule in Indian Rupees (₹) across 1 to 30 years.",
  alternates: { canonical: "https://nexzy.online" },
};

export default function Page() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-black text-[#101C35]">Home Loan EMI Calculator</h1>
      <p className="muted mt-3 max-w-2xl">Estimate monthly housing loan EMI, total interest payable, and total repayment in Indian Rupees (₹).</p>
      <div className="mt-8"><EmiCalculator /></div>
      <section className="card p-6 mt-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-[#101C35]">How Home Loan EMI Is Calculated in India</h2>
        <p>Indian banks calculate housing loan EMIs on a monthly reducing balance: <code>EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]</code>, where <code>P</code> is principal, <code>r</code> is monthly interest rate, and <code>n</code> is tenure in months.</p>
        <h3 className="text-base font-bold text-[#101C35]">Worked Example: ₹50 Lakh Home Loan at 8.5% for 20 Years</h3>
        <p>A ₹50,00,000 loan at 8.5% p.a. over 240 months requires a monthly EMI of ₹43,391—resulting in ₹54,13,879 total interest unless reduced via periodic principal prepayments.</p>
        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold text-[#246BFD]">
          <Link href="/loan-prepayment-calculator">Loan Prepayment Calculator →</Link>
          <Link href="/loan-balance-transfer-calculator">Loan Balance Transfer →</Link>
          <Link href="/rent-vs-buy-calculator">Rent vs Buy Calculator →</Link>
        </div>
      </section>
    </main>
  );
}
