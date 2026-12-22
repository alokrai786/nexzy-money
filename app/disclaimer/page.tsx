import Link from "next/link";

export const metadata = {
  title: "Financial Disclaimer – NexzyMoney",
  description:
    "Important educational and financial disclaimer for NexzyMoney calculators, tax estimators, investment projections, and credit card comparisons.",
  alternates: { canonical: "https://nexzy.online/disclaimer/" },
};

export default function DisclaimerPage() {
  return (
    <main className="container py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#64748B]">
        <Link href="/" className="hover:text-[#246BFD]">Home</Link>
        <span>/</span>
        <span className="text-[#101C35]">Financial Disclaimer</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-800">
          IMPORTANT NOTICE
        </div>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#101C35] tracking-tight">
          Financial Disclaimer
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-8">
          Please read this disclaimer carefully before relying on any calculation, projection, or comparison displayed on NexzyMoney.
        </p>
      </div>

      <div className="mt-8 max-w-3xl space-y-6">
        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">Not Certified Financial, Tax, or Legal Advice</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            NexzyMoney is an educational personal finance toolkit. We are not registered with SEBI as an Investment Advisor or Research Analyst, nor are we a licensed bank, NBFC, insurance broker, or Chartered Accountancy firm. Nothing on this website constitutes a recommendation to buy, sell, or hold any security, mutual fund, insurance policy, or credit product.
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">Market &amp; Interest Rate Assumptions</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            Mutual fund investments are subject to market risks, and past performance does not guarantee future returns. Interest rates on government schemes (PPF, SSY, EPF, NPS) and bank deposits/loans are revised periodically by the Government of India and lending institutions.
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">Tax &amp; Credit Card Verification</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            Income tax, HRA, capital gains, and GST calculators apply standard statutory rules for estimation purposes. Always verify final tax liability with the Income Tax Department portal or a qualified tax professional, and confirm current credit card fees and eligibility directly with the issuing bank.
          </p>
        </section>
      </div>
    </main>
  );
}
