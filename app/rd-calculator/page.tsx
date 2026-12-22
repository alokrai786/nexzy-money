import CalculatorWrapper from "@/components/CalculatorCard";
import { AdSlot } from "@/components/AdSlot";
import { DIRECTORY_TOOLS } from "@/lib/directory";
import Link from "next/link";

export const metadata = {
  title: "RD Calculator India – Recurring Deposit Maturity & Interest Calculator",
  description: "Calculate Indian bank and post office Recurring Deposit (RD) maturity amount with quarterly compounding.",
  alternates: { canonical: "https://nexzy.online/rd-calculator/" },
};

export default function Page() {
  const related = DIRECTORY_TOOLS.filter(
    (t) => t.categorySlug === "sip-mutual-funds" && t.href !== "/rd-calculator"
  ).slice(0, 4);

  const jsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How is RD interest taxed in India?","acceptedAnswer":{"@type":"Answer","text":"RD interest is fully taxable at your income slab rate, with 10% TDS deducted if annual bank interest exceeds ₹40,000 (₹50,000 for seniors)."}},{"@type":"Question","name":"What is the tenure of a Post Office RD?","acceptedAnswer":{"@type":"Answer","text":"India Post Recurring Deposits have a standard 5-year (60-month) maturity period extendable for another 5 years."}}]};

  return (
    <main className="container py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748B]">
        <Link href="/" className="hover:text-[#246BFD]">Home</Link>
        <span>/</span>
        <Link href="/#cat-sip-mutual-funds" className="hover:text-[#246BFD]">SIP & Mutual Funds</Link>
        <span>/</span>
        <span className="text-[#101C35]">Recurring Deposit (RD) Calculator</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          SIP & Mutual Funds
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#101C35] mt-3 tracking-tight">
          Recurring Deposit (RD) Calculator
        </h1>
        <p className="text-base sm:text-lg text-[#64748B] mt-3 leading-7">
          Calculate Indian bank and post office Recurring Deposit (RD) maturity amount with quarterly compounding.
        </p>
      </div>

      <div className="mt-8">
        <CalculatorWrapper activeId="rd" />
      </div>

      {/* Policy-Compliant AdSense Placement Below Results */}
      <div className="my-10">
        <AdSlot slotId="nexzy-calc-rd-calculator" />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 mt-10">
        <div className="lg:col-span-8 space-y-8">
          <section className="card p-6 sm:p-7">
            <h2 className="text-xl font-bold text-[#101C35]">How to Use This Calculator</h2>
            <ol className="mt-3 list-decimal pl-5 space-y-2 text-sm text-[#64748B] leading-6">
              <li>Adjust the input sliders or type exact Indian Rupee (₹) and percentage values on the left.</li>
              <li>Review your primary headline figure, key metrics, and interactive Donut, Pie, Bar, or Growth charts on the right.</li>
              <li>Click <strong>WhatsApp</strong>, <strong>Email</strong>, or <strong>PDF Report</strong> to save or share your calculation summary.</li>
            </ol>
          </section>

          <section className="card p-6 sm:p-7">
            <h2 className="text-xl font-bold text-[#101C35]">Formula &amp; Methodology</h2>
            <div className="mt-3 rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-4 font-mono text-sm font-semibold text-[#101C35]">
              Quarterly Compounded Installment Schedule
            </div>
            <p className="mt-3 text-sm text-[#64748B] leading-6">Indian banks and India Post compound RD interest quarterly on each monthly deposit.</p>

            <div className="mt-5 rounded-xl border border-[#16A47B]/25 bg-[#16A47B]/5 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#16A47B]">Worked Example</div>
              <p className="mt-1 text-sm text-[#17243B] leading-6">Depositing ₹5,000/month for 5 years (₹3,00,000 total) at 7.0% p.a. matures to approximately ₹3,59,645.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#101C35]">Frequently Asked Questions</h2>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">How is RD interest taxed in India?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">RD interest is fully taxable at your income slab rate, with 10% TDS deducted if annual bank interest exceeds ₹40,000 (₹50,000 for seniors).</p>
        </div>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">What is the tenure of a Post Office RD?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">India Post Recurring Deposits have a standard 5-year (60-month) maturity period extendable for another 5 years.</p>
        </div>
          </section>

          <div className="rounded-xl border-l-4 border-[#246BFD] bg-white p-4 text-xs text-[#64748B] leading-6 shadow-card">
            <strong className="text-[#101C35]">Educational Disclaimer:</strong> Results generated by NexzyMoney are mathematical estimates for personal planning only and do not constitute certified financial, tax, or investment advice.
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="card p-6">
            <h2 className="text-base font-bold text-[#101C35]">Related SIP & Mutual Funds Tools</h2>
            <div className="mt-4 space-y-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="block rounded-xl border border-[#E6EAF0] p-3.5 hover:border-[#246BFD] transition"
                >
                  <div className="text-sm font-bold text-[#101C35]">{item.name}</div>
                  <div className="mt-1 text-xs text-[#64748B] line-clamp-2">{item.purpose}</div>
                </Link>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-[#E6EAF0]">
              <Link href="/#financial-tools" className="text-sm font-bold text-[#246BFD] hover:underline">
                Explore all 45 NexzyMoney tools →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
