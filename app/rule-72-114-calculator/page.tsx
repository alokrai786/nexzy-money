import CalculatorWrapper from "@/components/CalculatorCard";
import { AdSlot } from "@/components/AdSlot";
import { DIRECTORY_TOOLS } from "@/lib/directory";
import Link from "next/link";

export const metadata = {
  title: "Rule of 72 & 114 Calculator – Years to Double or Triple Money",
  description: "Estimate how many years it takes to double or triple your investment at any expected annual return rate.",
  alternates: { canonical: "https://nexzy.online/rule-72-114-calculator/" },
};

export default function Page() {
  const related = DIRECTORY_TOOLS.filter(
    (t) => t.categorySlug === "genz-finance" && t.href !== "/rule-72-114-calculator"
  ).slice(0, 4);

  const jsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How accurate is the Rule of 72?","acceptedAnswer":{"@type":"Answer","text":"For return rates between 6% and 15%, the Rule of 72 is accurate within 0.1–0.2 years of exact logarithmic compounding."}},{"@type":"Question","name":"What about quadrupling money?","acceptedAnswer":{"@type":"Answer","text":"Divide 144 by your annual interest rate (Rule of 144) to estimate years to quadruple your capital."}}]};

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
        <Link href="/#cat-genz-finance" className="hover:text-[#246BFD]">GenZ Finance</Link>
        <span>/</span>
        <span className="text-[#101C35]">Rule of 72 & 114 Calculator</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          GenZ Finance
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#101C35] mt-3 tracking-tight">
          Rule of 72 & 114 Calculator
        </h1>
        <p className="text-base sm:text-lg text-[#64748B] mt-3 leading-7">
          Estimate how many years it takes to double or triple your investment at any expected annual return rate.
        </p>
      </div>

      <div className="mt-8">
        <CalculatorWrapper activeId="rule-72-114" />
      </div>

      {/* Policy-Compliant AdSense Placement Below Results */}
      <div className="my-10">
        <AdSlot slotId="nexzy-calc-rule-72-114-calculator" />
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
              Years to Double ≈ 72 / Rate (%)   |   Years to Triple ≈ 114 / Rate (%)
            </div>
            <p className="mt-3 text-sm text-[#64748B] leading-6">Mental math approximations derived from logarithmic compound interest formulas.</p>

            <div className="mt-5 rounded-xl border border-[#16A47B]/25 bg-[#16A47B]/5 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#16A47B]">Worked Example</div>
              <p className="mt-1 text-sm text-[#17243B] leading-6">At 12% annual return, money doubles in roughly 72 / 12 = 6.0 years and triples in 114 / 12 = 9.5 years.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#101C35]">Frequently Asked Questions</h2>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">How accurate is the Rule of 72?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">For return rates between 6% and 15%, the Rule of 72 is accurate within 0.1–0.2 years of exact logarithmic compounding.</p>
        </div>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">What about quadrupling money?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">Divide 144 by your annual interest rate (Rule of 144) to estimate years to quadruple your capital.</p>
        </div>
          </section>

          <div className="rounded-xl border-l-4 border-[#246BFD] bg-white p-4 text-xs text-[#64748B] leading-6 shadow-card">
            <strong className="text-[#101C35]">Educational Disclaimer:</strong> Results generated by NexzyMoney are mathematical estimates for personal planning only and do not constitute certified financial, tax, or investment advice.
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="card p-6">
            <h2 className="text-base font-bold text-[#101C35]">Related GenZ Finance Tools</h2>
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
