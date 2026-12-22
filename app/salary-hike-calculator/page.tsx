import type { Metadata } from "next";
import Link from "next/link";
import { SalaryHikeCalculator } from "@/components/SalaryHikeCalculator";

export const metadata: Metadata = {
  title: "Salary Hike Calculator India - Calculate CTC Increment % & New Salary | Nexzy",
  description:
    "Calculate your new CTC and salary increment percentage instantly. Free Indian salary hike calculator with appraisal formula, FY 2026-27 take-home insights, and examples.",
  alternates: {
  alternates: { canonical: "https://nexzy.online/salary-hike-calculator/" },
  },
  openGraph: {
    title: "Salary Hike Calculator India - CTC Increment % & New Salary",
    description:
      "Instantly calculate your post-appraisal CTC, increment percentage, and monthly salary jump for Indian jobs and offers.",
    url: "https://nexzy.online/salary-hike-calculator/",
    type: "website",
  },
};
export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
  return (
    <main className="container py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML="{{ __html: JSON.stringify(faqSchema) }}" />
      <div className="max-w-4xl">
        <div className="mb-8">
          <div className="text-blue-700 font-bold text-sm uppercase tracking-wide">Salary & Appraisal Tools</div>
          <h1 className="text-4xl md:text-5xl font-black mt-2 text-slate-900">Salary Hike Calculator India</h1>
          <p className="text-lg text-slate-600 mt-4">Calculate your revised annual CTC, monthly gross jump, and exact increment percentage for annual appraisals or new job offers in India.</p>
        </div>
        <SalaryHikeCalculator />
        <article cm…ÍÍ9…µ”ô‰µÐ´ÄÐÍÁ…”µä´ÄÀÑ•áÐµÍ±…Ñ”´ÜÀÀ±•…‘¥¹œµÉ•±…á•‰½É‘•ÈµÐ‰½É‘•ÈµÍ±…Ñ”´ÈÀÀÁÐ´ÄÀˆø(€€€€€€€€€€ñÍ•Ñ¥½¸ø(€€€€€€€€€€€€ñ È±…ÍÍ9…µ”ô‰Ñ•áÐ´Éá°™½¹Ðµ‰½±Ñ•áÐµÍ±…Ñ”´äÀÀµˆ´Ìˆù!½ÜÑ¼…±Õ±…Ñ”M…±…Éä!¥­”A•É•¹Ñ…”ð½ Èø(€€€€€€€€€€€€ñÀ±…ÍÍ9…µ”ô‰µˆ´Ðˆù]¡•Ñ¡•Èå½Ô…É”•Ù…±Õ…Ñ¥¹œ…¸…¹¹Õ…°…ÁÁÉ…¥Í…°±•ÑÑ•È½È¹•½Ñ¥…Ñ¥¹œ„½µÁ•Ñ¥¹œ©½ˆ½™™•È°­¹½Ý¥¹œ‰½Ñ å½ÕÈÁ•É•¹Ñ…”©ÕµÀ…¹…‰Í½±ÕÑ”ÉÕÁ•”…¥¸¡•±ÁÌå½Ôµ…­”‰•ÑÑ•È…É••È‘•¥Í¥½¹Ì¸UÍ”Ñ¡•Í”ÑÝ¼ÍÑ…¹‘…É™½ÉµÕ±…Ìèð½Àø(€€€€€€€€€€€€ñ‘¥Ø±…ÍÍ9…µ”ô‰‰œµÍ±…Ñ”´ÔÀ‰½É‘•È‰½É‘•ÈµÍ±…Ñ”´ÈÀÀÉ½Õ¹‘•µá°À´ÔÍÁ…”µä´È™½¹Ðµµ½¹¼Ñ•áÐµÍ´Ñ•áÐµÍ±…Ñ”´àÀÀˆø(€€€€€€€€€€€€€€ñ‘¥ØøñÍÑÉ½¹œøÄ¸¥¹!¥­”€”èð½ÍÑÉ½¹œø!¥­”€”€ôl¡9•ÜQ€´=±Q¤€¼=±Qt€¨€ÄÀÀð½‘¥Øø(€€€€€€€€€€€€€€ñ‘¥ØøñÍÑÉ½¹œøÈ¸¥¹9•ÜQèð½ÍÑÉ½¹œø9•ÜQ€ô=±Q€¬€¡=±Q€¨!¥­”€”€¼€ÄÀÀ¤ð½‘¥Øø(€€€€€€€€€€€€ð½‘¥Øø(€€€€€€€€€€ð½Í•Ñ¥½¸ø(€€€€€€€€€€ñÍ•Ñ¥½¸ø(€€€€€€€€€€€€ñ È±…ÍÍ9…µ”ô‰Ñ•áÐ´Éá°™½¹Ðµ‰½±Ñ•áÐµÍ±…Ñ”´äÀÀµˆ´Ìˆù%¹‘¥…¸ÁÁÉ…¥Í…°á…µÁ±”èQÙÌ¸%¸µ!…¹%µÁ…Ð€¡d€ÈÀÈØ´ÈÜ¤ð½ Èø(€€€€€€€€€€€€ñÀ±…ÍÍ9…µ”ô‰µˆ´ÐˆùMÕÁÁ½Í”å½ÕÈÕÉÉ•¹ÐÁ…­…”¥Ì€ñÍÑÉ½¹œùIÌ€ÄÀ°ÀÀ°ÀÀÀQð½ÍÑÉ½¹œø…¹å½ÔÉ••¥Ù”„€ñÍÑÉ½¹œøÄÔ”…ÁÁÉ…¥Í…°¡¥­”ð½ÍÑÉ½¹œøèð½Àø(€€€€€€€€€€€€ñÕ°±…ÍÍ9…µ”ô‰±¥ÍÐµ‘¥ÍŒÁ°´ØÍÁ…”µä´Èˆø(€€€€€€€€€€€€€€ñ±¤øñÍÑÉ½¹œù¹¹Õ…°%¹É•µ•¹Ðµ½Õ¹Ðèð½ÍÑÉ½¹œøIÌ€ÄÀ°ÀÀ°ÀÀÀ€¨€ÄÔ”€ô€ñÍÑÉ½¹œùIÌ€Ä°ÔÀ°ÀÀÀÁ•Èå•…Èð½ÍÑÉ½¹œøð½±¤ø(€€€€€€€€€€€€€€ñ±¤øñÍÑÉ½¹œùI•Ù¥Í•¹¹Õ…°Qèð½ÍÑÉ½¹œø€ñÍÑÉ½¹œùIÌ€ÄÄ°ÔÀ°ÀÀÀð½ÍÑÉ½¹œø€¡IÌ€äÔ°àÌÌÉ½ÍÌÁ•Èµ½¹Ñ ‰•™½É”‘•‘ÕÑ¥½¹Ì¤ð½±¤ø(€€€€€€€€€€€€€€ñ±¤øñÍÑÉ½¹œùQ…­”µ!½µ”I•…±¥Ñä¡•¬èð½ÍÑÉ½¹œø%˜Á…ÉÐ½˜Ñ¡”IÌ€Ä¸ÔÀ±…­ ¥¹É•µ•¹Ð½•Ì¥¹Ñ¼Ù…É¥…‰±”Á…ä°•µÁ±½å•ÈA€ ÄÈ”½˜	…Í¥Œ¤°½È„¡¥¡•È9•ÜQ…àI•¥µ”Í±…ˆ°å½ÕÈ¹•Ðµ½¹Ñ¡±ä¥¸µ¡…¹É…¥Í”Ý¥±°ÑåÁ¥…±±ä‰”…É½Õ¹IÌ€ä°ÔÀÀµIÌ€ÄÀ°àÀÀÉ…Ñ¡•ÈÑ¡…¸Ñ¡”™Õ±°IÌ€ÄÈ°ÔÀÀÉ½ÍÌµ½¹Ñ¡±ä¥¹É•…Í”¸ð½±¤ø(€€€€€€€€€€€€ð½Õ°ø(€€€€€€€€€€ð½Í•Ñ¥½¸ø(€€€€€€€€€€ñÍ•Ñ¥½¸ø(€€€€€€€€€€€€ñ È±…ÍÍ9…µ”ô‰Ñ•áÐ´Éá°™½¹Ðµ‰½±Ñ•áÐµÍ±…Ñ”´äÀÀµˆ´ÐˆùÉ•ÅÕ•¹Ñ±äÍ­•EÕ•ÍÑ¥½¹Ìð½ Èø(€€€€€€€€€€€€ñ‘¥Ø±…ÍÍ9…µ”ô‰ÍÁ…”µä´Ðˆø(€€€€€€€€€€€€€í™…ÅÌ¹µ…À ¡™…Ä°¥‘à¤€ôø€ (€€€€€€€€€€€€€€€€ñ‘¥Ø­•äõí¥‘áô±…ÍÍ9…µ”ô‰‰œµÝ¡¥Ñ”‰½É‘•È‰½É‘•ÈµÍ±…Ñ”´ÈÀÀÉ½Õ¹‘•µá°À´ÔÍ¡…‘½ÜµÍ´ˆø(€€€€€€€€€€€€€€€€€€ñ Ì±…ÍÍ9…µ”ô‰™½¹Ðµ‰½±Ñ•áÐµÍ±…Ñ”´äÀÀÑ•áÐµ±œµˆ´Èˆùí™…Ä¹ÅÕ•ÍÑ¥½¹ôð½ Ìø(€€€€€€€€€€€€€€€€€€ñÀ±…ÍÍ9…µ”ô‰Ñ•áÐµÍ±…Ñ”´ØÀÀÑ•áÐµ‰…Í”ˆùí™…Ä¹…¹ÍÝ•Éôð½Àø(€€€€€€€€€€€€€€€€ð½‘¥Øø(€€€€€€€€€€€€€€¤¥ô(€€€€€€€€€€€€ð½‘¥Øø(€€€€€€€€€€ð½Í•Ñ¥½¸ø(€€€€€€€€€€ñÍ•Ñ¥½¸±…ÍÍ9…µ”ô‰‰œµ‰±Õ”´ÔÀ‰½É‘•È‰½É‘•Èµ‰±Õ”´ÄÀÀÉ½Õ¹‘•´Éá°À´Øˆø(€€€€€€€€€€€€ñ È±…ÍÍ9…µ”ô‰Ñ•áÐµá°™½¹Ðµ‰½±Ñ•áÐµÍ±…Ñ”´äÀÀµˆ´ÈˆùA±…¸e½ÕÈI•Ù¥Í•M…±…ÉäÕÉÑ¡•Èð½ Èø(€€€€€€€€€€€€ñÀ±…ÍÍ9…µ”ô‰Ñ•áÐµÍ±…Ñ”´ØÀÀÑ•áÐµÍ´µˆ´Ðˆù=¹”å½Ô­¹½Üå½ÕÈ¹•ÜQ°¡•¬å½ÕÈ•á…Ðµ½¹Ñ¡±äÑ…­”µ¡½µ”Á…ä°Ñ…à±¥…‰¥±¥Ñä°…¹É•Ñ¥É•µ•¹Ð‰•¹•™¥ÑÌèð½Àø(€€€€€€€€€€€€ñ‘¥Ø±…ÍÍ9…µ”ô‰™±•à™±•àµÝÉ…À…À´Ìˆø(€€€€€€€€€€€€€€ñ1¥¹¬¡É•˜ôˆ½Í…±…Éäµ…±Õ±…Ñ½È¼ˆ±…ÍÍ9…µ”ô‰Áà´ÐÁä´È‰œµÝ¡¥Ñ”‰½É‘•È‰½É‘•ÈµÍ±…Ñ”´ÈÀÀÉ½Õ¹‘•µ±œÑ•áÐµÍ´™½¹ÐµÍ•µ¥‰½±Ñ•áÐµ‰±Õ”´ÜÀÀˆù%¸µ!…¹M…±…Éä…±Õ±…Ñ½Èð½1¥¹¬ø(€€€€€€€€€€€€€€ñ1¥¹¬¡É•˜ôˆ½¡É„µ…±Õ±…Ñ½È¼ˆ±…ÍÍ9…µ”ô‰Áà´ÐÁä´È‰œµÝ¡¥Ñ”‰½É‘•È‰½É‘•ÈµÍ±…Ñ”´ÈÀÀÉ½Õ¹‘•µ±œÑ•áÐµÍ´™½¹ÐµÍ•µ¥‰½±Ñ•áÐµ‰±Õ”´ÜÀÀˆù!Iá•µÁÑ¥½¸…±Õ±…Ñ½Èð½1¥¹¬ø(€€€€€€€€€€€€€€ñ1¥¹¬¡É•˜ôˆ½É…ÑÕ¥Ñäµ…±Õ±…Ñ½È¼ˆ±…ÍÍ9…µ”ô‰Áà´ÐÁä´È‰œµÝ¡¥Ñ”‰½É‘•È‰½É‘•ÈµÍ±…Ñ”´ÈÀÀÉ½Õ¹‘•µ±œÑ•áÐµÍ´™½¹ÐµÍ•µ¥‰½±Ñ•áÐµ‰±Õ”´ÜÀÀˆùÉ…ÑÕ¥Ñä…±Õ±…Ñ½Èð½1¥¹¬ø(€€€€€€€€€€€€ð½‘¥Øø(€€€€€€€€€€ð½Í•Ñ¥½¸ø(€€€€€€€€ð½…ÉÑ¥±”ø(€€€€€€ð½‘¥Øø(€€€€ð½µ…¥¸ø(€€¤ì)ô(const faqs = [
  {
    question: "How is salary hike percentage calculated in India?",
    answer: "Salary hike percentage is calculated using the formula: [(New CTC - Old CTC) / Old CTC] * 100. For example, if your annual CTC increases from Rs 10,00,000 to Rs 11,50,000, your increment is (1,50,000 / 10,00,000) * 100 = 15%.",
  },
  {
    question: "What is considered a good salary hike percentage in India?",
    answer: "During annual internal appraisals in India, an average increment ranges between 8% and 12%, while top performers or promotions often see 15% to 20%. When switching jobs, professionals typically negotiate a 25% to 40% hike.",
  },
  {
    question: "Is salary hike calculated on CTC or in-hand salary?",
    answer: "HR teams in India almost always calculate increments on your Cost to Company (CTC). Because higher CTC often increases EPF, gratuity, variable bonus, and income tax slabs, your net monthly in-hand salary increase is usually slightly lower than the headline CTC hike percentage.",
  },
  {
    question: "How do I find my old salary if I only know my new CTC and hike %?",
    answer: "Divide your New CTC by (1 + Hike Percentage / 100). For instance, if your new CTC is Rs 12,00,000 after a 20% hike, your previous CTC was Rs 12,00,000 / 1.20 = Rs 10,00,000.",
  },
];
export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
  return (
    <main className="container py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML="{{ __html: JSON.stringify(faqSchema) }}" />
      <div className="max-w-4xl">
        <div className="mb-8">
          <div className="text-blue-700 font-bold text-sm uppercase tracking-wide">Salary & Appraisal Tools</div>
          <h1 className="text-4xl md:text-5xl font-black mt-2 text-slate-900">Salary Hike Calculator India</h1>
          <p className="text-lg text-slate-600 mt-4">Calculate your revised annual CTC, monthly gross jump, and exact increment percentage for annual appraisals or new job offers in India.</p>
        </div>
        <SalaryHikeCalculator />
        <article className="mt-14 space-y-10 text-slate-700 leading-relaxed border-t border-slate-200 pt-10">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Calculate Salary Hike Percentage</h2>
            <p className="mb-4">Whether you are evaluating an annual appraisal letter or negotiating a competing job offer, knowing both your percentage jump and absolute rupee gain helps you make better career decisions. Use these two standard formulas:</p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2 font-mono text-sm text-slate-800">
              <div><strong>1. Find Hike %:</strong> Hike % = [(New CTC - Old CTC) / Old CTC] * 100</div>
              <div><strong>2. Find New CTC:</strong> New CTC = Old CTC + (Old CTC * Hike % / 100)</div>
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Indian Appraisal Example: CTC vs. In-Hand Impact (FY 2026-27)</h2>
            <p className="mb-4">Suppose your current package is <strong>Rs 10,00,000 CTC</strong> and you receive a <strong>15% appraisal hike</strong>:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Annual Increment Amount:</strong> Rs 10,00,000 * 15% = <strong>Rs 1,50,000 per year</strong></li>
              <li><strong>Revised Annual CTC:</strong> <strong>Rs 11,50,000</strong> (Rs 95,833 gross per month before deductions)</li>
              <li><strong>Take-Home Reality Check:</strong> If part of the Rs 1.50 lakh increment goes into variable pay, employer PF (12% of Basic), or a higher New Tax Regime slab, your net monthly in-hand raise will typically be around Rs 9,500-Rs 10,800 rather than the full Rs 12,500 gross monthly increase.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{faq.question}</h3>
                  <p className="text-slate-600 text-base">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Plan Your Revised Salary Further</h2>
            <p className="text-slate-600 text-sm mb-4">Once you know your new CTC, check your exact monthly take-home pay, tax liability, and retirement benefits:</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/salary-calculator/" className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-blue-700">In-Hand Salary Calculator</Link>
              <Link href="/hra-calculator/" className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-blue-700">HRA Exemption Calculator</Link>
              <Link href="/gratuity-calculator/" className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-blue-700">Gratuity Calculator</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
