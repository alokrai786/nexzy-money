import Link from "next/link";
import { LoanPrepaymentCalculator } from "@/components/LoanPrepaymentCalculator";

export const metadata = {
  title: "Home Loan Prepayment Calculator India – Save Interest & Cut Tenure | NexzyMoney",
  description: "Calculate how lump-sum or extra monthly prepayments reduce your Indian home loan interest outgo and shave years off your loan tenure.",
  alternates: { canonical: "https://nexzy.online" },
};

export default function Page() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-black text-[#101C35]">Loan Prepayment Calculator</h1>
      <p className="muted mt-3 max-w-2xl">See how extra principal payments or annual lump-sum prepayments cut total interest burden and shorten your loan tenure in ₹ INR.</p>
      <div className="mt-8"><LoanPrepaymentCalculator /></div>
      <section className="card p-6 mt-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-[#101C35]">RBI Prepayment Rules &amp; Interest Savings Strategy</h2>
        <p>Under RBI guidelines, Indian banks and HFCs cannot charge foreclosure or part-prepayment penalties on floating-rate home loans sanctioned to individual borrowers. Prepaying early in the loan tenure maximizes interest savings because initial EMIs are heavily interest-weighted.</p>
        <h3 className="text-base font-bold text-[#101C35]">Worked Example: ₹50 Lakh Loan at 8.5% (20 Years)</h3>
        <p>Paying just ₹1 Lakh extra once every year reduces total interest by ~₹11.8 Lakhs and closes the 20-year loan nearly 3 years and 10 months early.</p>
        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold text-[#246BFD]">
          <Link href="/home-loan-emi-calculator">Home Loan EMI Calculator →</Link>
          <Link href="/loan-balance-transfer-calculator">Loan Balance Transfer →</Link>
          <Link href="/sip-calculator">Prepay vs SIP Check →</Link>
        </div>
      </section>
    </main>
  );
}
