import CalculatorWrapper from "@/components/CalculatorCard";
import Link from "next/link";

export const metadata = {
title: "Crypto Tax Calculator India – 30% VDA Tax & 1% TDS Estimator",
description: "Calculate flat 30% tax and 1% TDS on Virtual Digital Assets (crypto) gains in India.",
};

export default function Page() {
return (
  <main className="container py-14">
    <div className="max-w-3xl">
      <div className="text-blue-700 font-bold text-sm">NEXZY MONEY TOOLKIT</div>
      <h1 className="text-4xl md:text-5xl font-black mt-2">Crypto Tax Calculator India</h1>
      <p className="text-lg text-slate-600 mt-4 leading-8">
        Calculate flat 30% tax and 1% TDS on Virtual Digital Assets (crypto) gains in India.
      </p>
    </div>
    <div className="mt-8">
      <CalculatorWrapper activeId="crypto-tax" />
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
