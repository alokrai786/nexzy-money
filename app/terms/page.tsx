import Link from "next/link";

export const metadata = {
  title: "Terms and Conditions – NexzyMoney",
  description:
    "Terms and Conditions governing the use of NexzyMoney financial calculators, guides, credit card comparisons, and personal finance tools.",
  alternates: { canonical: "https://nexzy.online/terms/" },
};

export default function TermsPage() {
  return (
    <main className="container py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#64748B]">
        <Link href="/" className="hover:text-[#246BFD]">Home</Link>
        <span>/</span>
        <span className="text-[#101C35]">Terms and Conditions</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          TERMS OF USE
        </div>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#101C35] tracking-tight">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-sm text-[#64748B]">Last updated: December 2026</p>
      </div>

      <div className="mt-8 max-w-3xl space-y-6">
        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">1. Acceptance of Terms</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            By accessing or using NexzyMoney (<strong>https://nexzy.online</strong>), you agree to use the website and its calculators solely for lawful, personal, and educational financial planning purposes.
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">2. Educational Estimates Only</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            All outputs, charts, tax regime comparisons, and credit card category summaries on NexzyMoney are illustrative mathematical projections based on user-entered assumptions. Actual bank EMIs, mutual fund returns, government scheme rates, and income tax assessments may vary.
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">3. Intellectual Property</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            The NexzyMoney brand name, interface design, educational guides, and original software components are protected under applicable copyright and intellectual property laws. You may generate and share personal PDF reports or calculation summaries for individual use.
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">4. Limitation of Liability</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            NexzyMoney and its contributors shall not be liable for any direct, indirect, or consequential financial loss arising from reliance on calculator outputs or educational content. Always consult a qualified Chartered Accountant, SEBI-registered advisor, or lending institution before executing financial decisions.
          </p>
        </section>
      </div>
    </main>
  );
}
