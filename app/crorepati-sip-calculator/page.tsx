import CalculatorWrapper from "@/components/CalculatorCard";
import Link from "next/link";

export const metadata = {
title: "Crorepati SIP Calculator – Monthly SIP Needed for ₹1 Cr to ₹10 Cr",
description: "Find out the exact monthly SIP investment needed to reach ₹1 Crore, ₹2 Crore, ₹5 Crore, or ₹10 Crore.",
};

export default function Page() {
return (
  <main className="container py-14">
    <div className="max-w-3xl">
      <div className="text-blue-700 font-bold text-sm">NEXZY MONEY TOOLKIT</div>
      <h1 className="text-4xl md:text-5xl font-black mt-2">Crorepati SIP Calculator</h1>
      <p className="text-lg text-slate-600 mt-4 leading-8">
        Find out the exact monthly SIP investment needed to reach ₹1 Crore, ₹2 Crore, ₹5 Crore, or ₹10 Crore.
      </p>
    </div>
    <div className="mt-8">
      <CalculatorWrapper activeId="crorepati-sip" />
    </div>
    <div className="max-w-3xl mt-12 space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-700">
        <p className="text-sm text-slate-700">
          <strong>Disclaimer:</strong> Calculations are educational estimates based on standard Indian financial formulas. Verify with a qualified advisor or official institution before making financial decisions.
        </p>
      </div>
      <div>
        <Link href="/#interactive-calculators" className="text-blue-700 font-bold hover:underline">
          ← Explore all 45+ Nexzy Money calculators
        </Link>
      </div>
    </div>
  </main>
);
}
