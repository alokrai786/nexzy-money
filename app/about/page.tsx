import Link from "next/link";

export const metadata = {
  title: "About NexzyMoney – Indian Personal Finance Calculators & Decision Tools",
  description:
    "Learn how NexzyMoney helps Indian households, salaried professionals, investors, and business owners make smarter money moves with transparent calculators.",
  alternates: { canonical: "https://nexzy.online/about/" },
};

export default function AboutPage() {
  return (
    <main className="container py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#64748B]">
        <Link href="/" className="hover:text-[#246BFD]">Home</Link>
        <span>/</span>
        <span className="text-[#101C35]">About Us</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          ABOUT NEXZYMONEY
        </div>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#101C35] tracking-tight">
          Make smarter money moves.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-8">
          NexzyMoney is an Indian personal finance platform built around three practical pillars: interactive financial calculators, objective credit card intelligence, and browser-private planning tools.
        </p>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#246BFD]">01 • Clarity</div>
          <h2 className="mt-2 text-xl font-bold text-[#101C35]">Transparent Indian Math</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-6">
            Every calculator uses standard Indian Rupee (₹) formatting, documented banking formulas, and clear breakdowns across SIPs, loans, income tax, HRA, PPF, SSY, and GST.
          </p>
        </div>

        <div className="card p-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#16A47B]">02 • Privacy First</div>
          <h2 className="mt-2 text-xl font-bold text-[#101C35]">Zero Forced Signups</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-6">
            All calculations run directly in your browser. Your salary, loan amounts, and saved financial goals stay private on your own device without paywalls or locked credits.
          </p>
        </div>

        <div className="card p-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#101C35]">03 • Independence</div>
          <h2 className="mt-2 text-xl font-bold text-[#101C35]">Unbiased Education</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-6">
            NexzyMoney is an independent educational technology platform. We are not a bank, NBFC, or SEBI-registered investment advisor, and we never fabricate sponsored offers.
          </p>
        </div>
      </div>

      <div className="mt-10 card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#101C35]">Explore 45 Financial Calculators</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Calculate. Compare. Optimize. Grow across 6 dedicated Indian personal finance categories.
          </p>
        </div>
        <Link href="/#financial-tools" className="btn btn-primary shrink-0">
          Explore Financial Tools →
        </Link>
      </div>
    </main>
  );
}
