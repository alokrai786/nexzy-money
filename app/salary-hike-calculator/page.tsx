import type { Metadata } from "next";
import Link from "next/link";
import { SalaryHikeCalculator } from "@/components/SalaryHikeCalculator";

export const metadata: Metadata = {
  title: "Salary Hike Calculator India - CTC Increment % & New Salary | NexzyMoney",
  description: "Calculate your revised annual CTC, increment percentage, and monthly raise for Indian appraisals and job offers.",
  alternates: { canonical: "https://nexzy.online" },
};

const faqs = [
  { q: "How is salary hike percentage calculated in India?", a: "Use [(New CTC - Old CTC) / Old CTC] x 100. For example, moving from Rs 10,00,000 to Rs 11,50,000 is a 15% hike." },
  { q: "What is a good salary hike percentage in India?", a: "Annual appraisals typically range from 8% to 12% (15%-20% for promotions), while job switches often yield 25% to 40%." },
  { q: "Is hike calculated on CTC or in-hand salary?", a: "Employers calculate increments on CTC. Because EPF, gratuity, variable pay, and tax slabs also scale up, monthly take-home rises slightly less than headline CTC %." }
];

export default function Page() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main className="container py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-4xl">
        <div className="mb-8">
          <div className="text-blue-700 font-bold text-sm">SALARY & APPRAISAL TOOLS</div>
          <h1 className="text-4xl md:text-5xl font-black mt-2">Salary Hike Calculator India</h1>
          <p className="text-lg text-slate-600 mt-4">Calculate your revised CTC, increment percentage, and monthly salary jump for Indian appraisals and job offers.</p>
        </div>
        <SalaryHikeCalculator />
        <article className="mt-12 space-y-8 border-t border-slate-200 pt-8 text-slate-700">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Salary Hike Formula & Worked Example (FY 2026-27)</h2>
            <p className="mb-3">Formula: <strong>Hike % = [(New CTC - Old CTC) / Old CTC] x 100</strong>. On a Rs 10,00,000 CTC with a 15% hike, your annual raise is Rs 1,50,000 (revised CTC Rs 11,50,000, or Rs 95,833/month gross before PF and income tax).</p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
            {faqs.map((f, i) => (<div key={i} className="card p-5"><h3 className="font-bold text-slate-900">{f.q}</h3><p className="text-sm text-slate-600 mt-1">{f.a}</p></div>))}
          </section>
          <section className="card p-6 flex flex-wrap gap-3">
            <Link href="/salary-calculator/" className="text-sm font-bold text-blue-700 hover:underline">CTC to In-Hand Salary Calculator -&gt;</Link>
            <Link href="/hra-calculator/" className="text-sm font-bold text-blue-700 hover:underline">HRA Exemption Calculator -&gt;</Link>
            <Link href="/gratuity-calculator/" className="text-sm font-bold text-blue-700 hover:underline">Gratuity Calculator -&gt;</Link>
          </section>
        </article>
      </div>
    </main>
  );
}
