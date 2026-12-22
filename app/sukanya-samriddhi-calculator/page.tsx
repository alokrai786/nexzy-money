import CalculatorWrapper from "@/components/CalculatorCard";
import { AdSlot } from "@/components/AdSlot";
import { DIRECTORY_TOOLS } from "@/lib/directory";
import Link from "next/link";

export const metadata = {
  title: "Sukanya Samriddhi Yojana (SSY) Calculator India – Maturity & Interest",
  description: "Calculate Sukanya Samriddhi Yojana maturity amount, total deposit, and tax-free interest earned for your daughter.",
  alternates: { canonical: "https://nexzy.online/sukanya-samriddhi-calculator/" },
};

export default function Page() {
  const related = DIRECTORY_TOOLS.filter(
    (t) => t.categorySlug === "retirement-insurance" && t.href !== "/sukanya-samriddhi-calculator"
  ).slice(0, 4);

  const jsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is the maximum annual deposit in Sukanya Samriddhi Yojana?","acceptedAnswer":{"@type":"Answer","text":"You can deposit between ₹250 and ₹1,50,000 per financial year per girl child (up to two daughters)."}},{"@type":"Question","name":"Is SSY maturity taxable in India?","acceptedAnswer":{"@type":"Answer","text":"No. SSY enjoys Exempt-Exempt-Exempt (EEE) tax status: deposits qualify under Section 80C, and both interest and maturity payout are completely tax-free."}}]};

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
        <Link href="/#cat-retirement-insurance" className="hover:text-[#246BFD]">Retirement & Insurance</Link>
        <span>/</span>
        <span className="text-[#101C35]">Sukanya Samriddhi (SSY) Calculator</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          Retirement & Insurance
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#101C35] mt-3 tracking-tight">
          Sukanya Samriddhi (SSY) Calculator
        </h1>
        <p className="text-base sm:text-lg text-[#64748B] mt-3 leading-7">
          Calculate Sukanya Samriddhi Yojana maturity amount, total deposit, and tax-free interest earned for your daughter.
        </p>
      </div>

      <div className="mt-8">
        <CalculatorWrapper activeId="sukanya-samriddhi" />
      </div>

      {/* Policy-Compliant AdSense Placement Below Results */}
      <div className="my-10">
        <AdSlot slotId="nexzy-calc-sukanya-samriddhi-calculator" />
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
              Annual Compounding for 21 Years (Deposits for First 15 Years)
            </div>
            <p className="mt-3 text-sm text-[#64748B] leading-6">Interest is compounded annually at the government-notified SSY rate for 21 years from account opening.</p>

            <div className="mt-5 rounded-xl border border-[#16A47B]/25 bg-[#16A47B]/5 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#16A47B]">Worked Example</div>
              <p className="mt-1 text-sm text-[#17243B] leading-6">Depositing ₹1,50,000 per year for 15 years (₹22.5 Lakhs total) at 8.2% p.a. matures to approximately ₹71.82 Lakhs in year 21—100% tax-free.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#101C35]">Frequently Asked Questions</h2>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">What is the maximum annual deposit in Sukanya Samriddhi Yojana?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">You can deposit between ₹250 and ₹1,50,000 per financial year per girl child (up to two daughters).</p>
        </div>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">Is SSY maturity taxable in India?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">No. SSY enjoys Exempt-Exempt-Exempt (EEE) tax status: deposits qualify under Section 80C, and both interest and maturity payout are completely tax-free.</p>
        </div>
          </section>

          <div className="rounded-xl border-l-4 border-[#246BFD] bg-white p-4 text-xs text-[#64748B] leading-6 shadow-card">
            <strong className="text-[#101C35]">Educational Disclaimer:</strong> Results generated by NexzyMoney are mathematical estimates for personal planning only and do not constitute certified financial, tax, or investment advice.
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="card p-6">
            <h2 className="text-base font-bold text-[#101C35]">Related Retirement & Insurance Tools</h2>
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
