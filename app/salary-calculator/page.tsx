import Link from "next/link";
import { CtcCalculator } from "@/components/CtcCalculator";
export const metadata = {
  title: "CTC to In-Hand Salary Calculator India (FY 2026-27) | NexzyMoney",
  description: "Convert annual CTC to monthly in-hand take-home salary with PF, Professional Tax, and FY 2026-27 New vs Old tax regime deductions.",
  alternates: { canonical: "https://nexzy.online/salary-calculator/" },
};
const faqs = [
  { q: "How is monthly in-hand salary calculated from CTC in India?", a: "In-hand salary equals Gross Salary minus Employee EPF (12% of Basic), Professional Tax (up to Rs 200/month), and TDS income tax under your chosen tax regime." },
  { q: "What is the in-hand salary for a Rs 12 LPA CTC in FY 2026-27?", a: "Under the FY 2026-27 New Tax Regime (with Rs 75,000 standard deduction and Section 87A rebate up to Rs 12 lakh taxable income), a Rs 12 LPA package yields roughly Rs 88,000 to Rs 92,000/month in-hand depending on PF and variable pay." },
  { q: "Why is in-hand salary lower than CTC divided by 12?", a: "CTC includes non-cash employer contributions like Employer EPF, statutory gratuity (4.81% of Basic), medical insurance, and annual performance bonuses." }
];
export default function Page() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main className="container py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-4xl">
        <div className="mb-8">
          <div className="text-blue-700 font-bold text-sm">TAX & SALARY TOOLS</div>
          <h1 className="text-4xl md:text-5xl font-black mt-2">CTC to In-Hand Salary Calculator</h1>
          <p className="text-lg text-slate-600 mt-4">Break down your annual Cost to Company (CTC) into net monthly take-home pay, EPF, and FY 2026-27 income tax.</p>
        </div>
        <CtcCalculator />
        <article className="mt-12 space-y-8 border-t border-slate-200 pt-8 text-slate-700">
          <section><h2 className="text-2xl font-bold text-slate-900 mb-2">CTC vs. Take-Home Breakdown (FY 2026-27)</h2><p>Formula: <strong>Monthly In-Hand = (Annual CTC - Employer PF - Gratuity - Variable Pay - Employee PF - Professional Tax - Income Tax) / 12</strong>. Under the New Tax Regime, salaried individuals get a Rs 75,000 standard deduction.</p></section>
          <section className="space-y-3"><h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>{faqs.map((f, i) => (<div key={i} className="card p-5"><h3 className="font-bold text-slate-900">{f.q}</h3><p className="text-sm text-slate-600 mt-1">{f.a}</p></div>))}</section>
          <section className="card p-6 flex flex-wrap gap-4"><Link href="/salary-hike-calculator/" className="text-sm font-bold text-blue-700 hover:underline">Salary Hike Calculator -&gt;</Link><Link href="/income-tax-calculator/" className="text-sm font-bold text-blue-700 hover:underline">Income Tax Calculator -&gt;</Link><Link href="/hra-calculator/" className="text-sm font-bold text-blue-700 hover:underline">HRA Exemption Calculator -&gt;</Link></section>
        </article>
      </div>
    </main>
  );
}
