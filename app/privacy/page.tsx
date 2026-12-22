import Link from "next/link";

export const metadata = {
  title: "Privacy Policy – NexzyMoney",
  description:
    "Read how NexzyMoney protects user privacy, processes calculator inputs locally in your browser, and handles analytics and Google AdSense cookies.",
  alternates: { canonical: "https://nexzy.online/privacy/" },
};

export default function PrivacyPage() {
  return (
    <main className="container py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#64748B]">
        <Link href="/" className="hover:text-[#246BFD]">Home</Link>
        <span>/</span>
        <span className="text-[#101C35]">Privacy Policy</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          LEGAL &amp; PRIVACY
        </div>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#101C35] tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#64748B]">Last updated: December 2026</p>
      </div>

      <div className="mt-8 max-w-3xl space-y-6">
        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">1. Client-Side Calculation Privacy</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            NexzyMoney is architected so that financial calculator inputs—including salary figures, tax deductions, loan balances, SIP amounts, EMI reminders, and saved plans—are processed directly inside your web browser. We do not collect, store, or sell your personal financial numbers on external servers.
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">2. Local Storage on Your Device</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            Features such as <strong>EMI &amp; SIP Reminder</strong> and <strong>Saved Plans</strong> use your browser’s local storage solely so your entries remain available when you revisit NexzyMoney on the same device. You can clear this data anytime through your browser settings.
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">3. Analytics &amp; Advertising Cookies (Google AdSense)</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            To keep NexzyMoney free for everyone, we may use privacy-conscious web analytics and Google AdSense advertising. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites. You may opt out of personalized advertising by visiting{" "}
            <a href="https://google.com" target="_blank" rel="noopener noreferrer" className="text-[#246BFD] font-semibold hover:underline">
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold text-[#101C35]">4. Third-Party Links &amp; Sharing</h2>
          <p className="mt-2.5 text-sm text-[#64748B] leading-7">
            When you click optional sharing actions (such as WhatsApp or Email summary export), your device opens the respective application with the text you chose to share. NexzyMoney does not transmit that report to any intermediary database.
          </p>
        </section>
      </div>
    </main>
  );
}
