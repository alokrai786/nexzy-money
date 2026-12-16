import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#1e2d4d] bg-[#101C35] text-slate-300">
      <div className="container py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#246BFD] text-xs font-extrabold text-white">
              NM
            </span>
            <span className="text-xl font-extrabold text-white">
              Nexzy<span className="text-[#60a5fa]">Money</span>
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Make smarter money moves. Calculate. Compare. Optimize. Grow. Built for Indian households, salaried professionals, investors, and business owners.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Financial Tools</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/#cat-genz-finance" className="hover:text-white transition">GenZ Finance (8)</Link></li>
            <li><Link href="/#cat-loans-emi" className="hover:text-white transition">Loans &amp; EMI (8)</Link></li>
            <li><Link href="/#cat-sip-mutual-funds" className="hover:text-white transition">SIP &amp; Mutual Funds (10)</Link></li>
            <li><Link href="/#cat-tax-salary" className="hover:text-white transition">Tax &amp; Salary (9)</Link></li>
            <li><Link href="/#cat-retirement-insurance" className="hover:text-white transition">Retirement &amp; Insurance (7)</Link></li>
            <li><Link href="/#cat-business-gst" className="hover:text-white transition">Business &amp; GST (3)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/#credit-cards" className="hover:text-white transition">Credit Card Intelligence</Link></li>
            <li><Link href="/blog" className="hover:text-white transition">Financial Guides</Link></li>
            <li><Link href="/#personal-finance" className="hover:text-white transition">Personal Finance Tools</Link></li>
            <li><Link href="/emi-reminder" className="hover:text-white transition">EMI &amp; SIP Reminder</Link></li>
            <li><Link href="/saved-plans" className="hover:text-white transition">Saved Plans Workspace</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company &amp; Legal</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition">About NexzyMoney</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition">Terms and Conditions</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white transition">Financial Disclaimer</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1e2d4d]">
        <div className="container py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} NexzyMoney. All rights reserved.</div>
          <div>
            Educational Disclaimer: Calculations and insights are for informational purposes only and do not constitute certified financial, tax, or investment advice.
          </div>
        </div>
      </div>
    </footer>
  );
}
