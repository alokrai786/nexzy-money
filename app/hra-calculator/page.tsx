import CalculatorWrapper from "@/components/CalculatorCard";
import { AdSlot } from "@/components/AdSlot";
import { DIRECTORY_TOOLS } from "@/lib/directory";
import Link from "next/link";

export const metadata = {
  title: "HRA Exemption Calculator India – Income Tax Section 10(13A)",
  description: "Calculate tax-exempt and taxable House Rent Allowance (HRA) for metro and non-metro cities under the old tax regime.",
  alternates: { canonical: "https://nexzy.online/hra-calculator/" },
};

export default function Page() {
  const related = DIRECTORY_TOOLS.filter(
    (t) => t.categorySlug === "tax-salary" && t.href !== "/hra-calculator"
  ).slice(0, 4);

  const jsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can I claim HRA under the New Tax Regime?","acceptedAnswer":{"@type":"Answer","text":"No. Section 10(13A) HRA exemption is available only under the Old Tax Regime."}},{"@type":"Question","name":"When is landlord PAN required?","acceptedAnswer":{"@type":"Answer","text":"If annual rent paid exceeds ₹1,00,000 (₹8,333/month), quoting your landlord's PAN is mandatory."}}]};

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
        <Link href="/#cat-tax-salary" className="hover:text-[#246BFD]">Tax & Salary</Link>
        <span>/</span>
        <span className="text-[#101C35]">HRA Exemption Calculator</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          Tax & Salary
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#101C35] mt-3 tracking-tight">
          HRA Exemption Calculator
        </h1>
        <p className="text-base sm:text-lg text-[#64748B] mt-3 leading-7">
          Calculate tax-exempt and taxable House Rent Allowance (HRA) for metro and non-metro cities under the old tax regime.
        </p>
      </div>

      <div className="mt-8">
        <CalculatorWrapper activeId="hra" />
      </div>

      {/* Policy-Compliant AdSense Placement Below Results */}
      <div className="my-10">
        <AdSlot slotId="nexzy-calc-hra-calculator" />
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
              Exempt HRA = Minimum of: (1) Actual HRA, (2) Rent Paid − 10% of Basic, (3) 50% Metro / 40% Non-Metro Basic
            </div>
            <p className="mt-3 text-sm text-[#64748B] leading-6">Applies when opting for the Old Tax Regime and paying rent for residential accommodation.</p>

            <div className="mt-5 rounded-xl border border-[#16A47B]/25 bg-[#16A47B]/5 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#16A47B]">Worked Example</div>
              <p className="mt-1 text-sm text-[#17243B] leading-6">With ₹50,000 Basic, ₹25,000 HRA, and ₹22,000 rent in Delhi (Metro), exempt HRA is ₹17,000/month (₹2,04,000/year).</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#101C35]">Frequently Asked Questions</h2>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">Can I claim HRA under the New Tax Regime?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">No. Section 10(13A) HRA exemption is available only under the Old Tax Regime.</p>
        </div>
          <div className="rounded-xl border border-[#E6EAF0] bg-white p-5">
          <h3 className="text-base font-bold text-[#101C35]">When is landlord PAN required?</h3>
          <p className="mt-2 text-sm text-[#64748B] leading-6">If annual rent paid exceeds ₹1,00,000 (₹8,333/month), quoting your landlord's PAN is mandatory.</p>
        </div>
          </section>

          <div className="rounded-xl border-l-4 border-[#246BFD] bg-white p-4 text-xs text-[#64748B] leading-6 shadow-card">
            <strong className="text-[#101C35]">Educational Disclaimer:</strong> Results generated by NexzyMoney are mathematical estimates for personal planning only and do not constitute certified financial, tax, or investment advice.
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="card p-6">
            <h2 className="text-base font-bold text-[#101C35]">Related Tax & Salary Tools</h2>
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
