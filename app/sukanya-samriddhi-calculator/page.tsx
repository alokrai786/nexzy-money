import CalculatorWrapper from "@/components/CalculatorCard";
import Link from "next/link";

export const metadata = {
title: "Sukanya Samriddhi Yojana (SSY) Calculator India – Maturity & Interest",
description: "Calculate Sukanya Samriddhi Yojana maturity amount, total deposit, and tax-free interest earned for your daughter.",
};

export default function Page() {
return (
  <main className="container py-14">
    <div className="max-w-3xl">
      <div className="text-blue-700 font-bold text-sm">NEXZY MONEY TOOLKIT</div>
      <h1 className="text-4xl md:text-5xl font-black mt-2">Sukanya Samriddhi Yojana (SSY) Calculator India</h1>
      <p className="text-lg text-slate-600 mt-4 leading-8">
        Calculate Sukanya Samriddhi Yojana maturity amount, total deposit, and tax-free interest earned for your daughter.
      </p>
    </div>
    <div className="mt-8">
      <CalculatorWrapper activeId="sukanya-samriddhi" />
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
