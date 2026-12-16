"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

interface IndianCardProfile {
  id: string;
  name: string;
  issuer: string;
  category: "Cashback" | "Rewards" | "Travel" | "Lifetime Free" | "UPI & Fuel";
  joiningFee: number;
  annualFee: number;
  waiverSpend: number;
  onlineRate: number;
  offlineRate: number;
  rewardSummary: string;
  benefits: string[];
  eligibility: string;
}

const INDIAN_CARDS: IndianCardProfile[] = [
  {
    id: "sbi-cashback",
    name: "SBI Cashback Credit Card",
    issuer: "SBI Card",
    category: "Cashback",
    joiningFee: 999,
    annualFee: 999,
    waiverSpend: 200000,
    onlineRate: 0.05,
    offlineRate: 0.01,
    rewardSummary: "5% direct cashback on online spends (up to ₹5,000/month) & 1% offline",
    benefits: ["Direct statement credit without redemption fee", "1% fuel surcharge waiver across pumps", "Annual fee reversed on ₹2L annual spend"],
    eligibility: "Age 21–70, salaried/self-employed Indian resident, CIBIL 750+",
  },
  {
    id: "hdfc-millennia",
    name: "HDFC Bank Millennia Credit Card",
    issuer: "HDFC Bank",
    category: "Cashback",
    joiningFee: 1000,
    annualFee: 1000,
    waiverSpend: 100000,
    onlineRate: 0.05,
    offlineRate: 0.01,
    rewardSummary: "5% CashPoints on Amazon, Flipkart, Myntra, Swiggy, Zomato & 1% elsewhere",
    benefits: ["₹1,000 milestone gift voucher on ₹1L quarterly spend", "Up to 20% dining discount via Swiggy Dineout", "Annual fee waived on ₹1L annual spend"],
    eligibility: "Salaried ₹35,000+/month or Self-Employed ITR ₹6L+, CIBIL 730+",
  },
  {
    id: "icici-amazon-pay",
    name: "Amazon Pay ICICI Bank Credit Card",
    issuer: "ICICI Bank",
    category: "Lifetime Free",
    joiningFee: 0,
    annualFee: 0,
    waiverSpend: 0,
    onlineRate: 0.05,
    offlineRate: 0.01,
    rewardSummary: "5% back for Prime members (3% non-Prime) on Amazon & 1%–2% elsewhere",
    benefits: ["₹0 Joining & ₹0 Lifetime Annual Fee", "Unlimited rewards credited as Amazon Pay balance", "1% fuel surcharge waiver"],
    eligibility: "Age 21+, Indian resident, existing ICICI relationship or CIBIL 730+",
  },
  {
    id: "axis-ace",
    name: "Axis Bank ACE Credit Card",
    issuer: "Axis Bank",
    category: "Cashback",
    joiningFee: 499,
    annualFee: 499,
    waiverSpend: 200000,
    onlineRate: 0.04,
    offlineRate: 0.015,
    rewardSummary: "5% on utility bills via Google Pay, 4% on Swiggy/Zomato/Ola & 1.5% flat",
    benefits: ["Strong 1.5% unlimited base cashback on offline/POS spends", "4 complimentary domestic airport lounge visits/year", "Annual fee waived at ₹2L spend"],
    eligibility: "Salaried/Self-employed, age 21–70, CIBIL 740+",
  },
  {
    id: "hdfc-regalia-gold",
    name: "HDFC Bank Regalia Gold Credit Card",
    issuer: "HDFC Bank",
    category: "Travel",
    joiningFee: 2500,
    annualFee: 2500,
    waiverSpend: 400000,
    onlineRate: 0.04,
    offlineRate: 0.02,
    rewardSummary: "4 Reward Points per ₹150 spent + 5X points at Marks & Spencer, Myntra, Nykaa & Reliance Digital",
    benefits: ["12 complimentary domestic & 6 international lounge visits via Priority Pass", "₹1,500 vouchers on ₹1.5L quarterly spend", "2% low forex markup fee"],
    eligibility: "Salaried net income ₹1,00,000+/month (₹1.5L+ non-HDFC) or ITR ₹12L+",
  },
  {
    id: "icici-sapphiro",
    name: "ICICI Bank Sapphiro Credit Card",
    issuer: "ICICI Bank",
    category: "Rewards",
    joiningFee: 6500,
    annualFee: 3500,
    waiverSpend: 600000,
    onlineRate: 0.02,
    offlineRate: 0.015,
    rewardSummary: "2 Rewards per ₹100 domestic, 4 per ₹100 international + milestone vouchers",
    benefits: ["Buy 1 Get 1 free movie tickets on BookMyShow (up to ₹500 twice/month)", "4 domestic & 2 international airport lounge visits/year", "Complimentary golf rounds"],
    eligibility: "Salaried ₹1.5L+/month or ITR ₹18L+, strong credit profile",
  },
  {
    id: "tata-neu-plus",
    name: "Tata Neu Plus HDFC RuPay Credit Card",
    issuer: "HDFC Bank",
    category: "UPI & Fuel",
    joiningFee: 499,
    annualFee: 499,
    waiverSpend: 100000,
    onlineRate: 0.02,
    offlineRate: 0.01,
    rewardSummary: "2% NeuCoins on Tata brands (BigBasket, 1mg, Croma, Air India) & 1% on RuPay UPI",
    benefits: ["Works seamlessly on Scan & Pay UPI merchant QR codes", "4 complimentary domestic airport lounge visits/year", "Annual fee waived on ₹1L spend"],
    eligibility: "Salaried ₹25,000+/month or Self-Employed ITR ₹6L+, age 21–60",
  },
  {
    id: "idfc-millennia",
    name: "IDFC FIRST Millennia Credit Card",
    issuer: "IDFC FIRST Bank",
    category: "Lifetime Free",
    joiningFee: 0,
    annualFee: 0,
    waiverSpend: 0,
    onlineRate: 0.025,
    offlineRate: 0.01,
    rewardSummary: "Up to 10X never-expiring reward points on incremental spends & birthday spends",
    benefits: ["Lifetime Free (₹0 joining & ₹0 annual fee)", "Low dynamic APR starting from 9% p.a.", "4 complimentary railway lounge visits per quarter"],
    eligibility: "Age 21+, minimum monthly income ₹25,000+, CIBIL 720+",
  },
];

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(n));

export function CreditCardIntelligence() {
  const [category, setCategory] = useState<string>("All");
  const [monthlyOnline, setMonthlyOnline] = useState<number>(15000);
  const [monthlyOffline, setMonthlyOffline] = useState<number>(10000);
  const [selectedIds, setSelectedIds] = useState<string[]>(["sbi-cashback", "icici-amazon-pay", "hdfc-regalia-gold"]);

  const rankedCards = useMemo(() => {
    return INDIAN_CARDS.filter((c) => category === "All" || c.category === category)
      .map((card) => {
        const annualSpend = (monthlyOnline + monthlyOffline) * 12;
        const grossRewards = (monthlyOnline * card.onlineRate + monthlyOffline * card.offlineRate) * 12;
        const effectiveAnnualFee = card.waiverSpend > 0 && annualSpend >= card.waiverSpend ? 0 : card.annualFee;
        const netAnnualValue = Math.round(grossRewards - effectiveAnnualFee);
        return { ...card, annualSpend, grossRewards: Math.round(grossRewards), effectiveAnnualFee, netAnnualValue };
      })
      .sort((a, b) => b.netAnnualValue - a.netAnnualValue);
  }, [category, monthlyOnline, monthlyOffline]);

  const toggleCompare = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : [...prev.slice(1), id]
    );
  };

  const comparedCards = rankedCards.filter((c) => selectedIds.includes(c.id));

  return (
    <div className="space-y-8">
      {/* Interactive Spend Estimator & Filter Bar */}
      <div className="rounded-2xl border border-[#E6EAF0] bg-[#F5F7FB] p-5 sm:p-6">
        <div className="grid md:grid-cols-3 gap-5 items-end">
          <div>
            <label htmlFor="cc-online" className="label">
              Monthly Online &amp; App Spend (₹)
            </label>
            <input
              id="cc-online"
              type="number"
              min={0}
              step={1000}
              value={monthlyOnline}
              onChange={(e) => setMonthlyOnline(Math.max(0, Math.round(Number(e.target.value) || 0)))}
              className="input text-sm font-semibold tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="cc-offline" className="label">
              Monthly Offline / UPI / POS Spend (₹)
            </label>
            <input
              id="cc-offline"
              type="number"
              min={0}
              step={1000}
              value={monthlyOffline}
              onChange={(e) => setMonthlyOffline(Math.max(0, Math.round(Number(e.target.value) || 0)))}
              className="input text-sm font-semibold tabular-nums"
            />
          </div>

          <div className="rounded-xl border border-[#E6EAF0] bg-white p-3.5">
            <div className="text-xs font-semibold text-[#64748B]">Estimated Annual Spend</div>
            <div className="mt-0.5 text-xl font-extrabold text-[#101C35] tabular-nums">
              {inr((monthlyOnline + monthlyOffline) * 12)} / yr
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E6EAF0]">
          <div className="flex flex-wrap gap-2">
            {["All", "Cashback", "Lifetime Free", "Rewards", "Travel", "UPI & Fuel"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  category === cat
                    ? "bg-[#246BFD] text-white"
                    : "bg-white text-[#17243B] border border-[#E6EAF0] hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="text-xs font-semibold text-[#64748B]">
            Sorted by highest estimated net annual reward value
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {rankedCards.map((card) => {
          const isCompared = selectedIds.includes(card.id);
          return (
            <div key={card.id} className="card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#101C35] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {card.issuer}
                      </span>
                      <span className="rounded-md bg-[#246BFD]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#246BFD]">
                        {card.category}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-[#101C35]">{card.name}</h3>
                  </div>

                  <div className="text-right shrink-0 rounded-xl bg-[#16A47B]/10 px-3 py-2">
                    <div className="text-[10px] font-bold uppercase text-[#16A47B]">Est. Net Value</div>
                    <div className="text-base font-extrabold text-[#16A47B] tabular-nums">
                      {card.netAnnualValue >= 0 ? `+${inr(card.netAnnualValue)}` : inr(card.netAnnualValue)}/yr
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm font-medium text-[#17243B]">{card.rewardSummary}</p>

                <div className="mt-4 grid grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-xl bg-[#F5F7FB] p-2.5 border border-[#E6EAF0]">
                    <div className="text-[#64748B]">Joining Fee</div>
                    <div className="mt-0.5 font-bold text-[#101C35] tabular-nums">
                      {card.joiningFee === 0 ? "₹0 (Free)" : `${inr(card.joiningFee)} + GST`}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F5F7FB] p-2.5 border border-[#E6EAF0]">
                    <div className="text-[#64748B]">Annual Fee</div>
                    <div className="mt-0.5 font-bold text-[#101C35] tabular-nums">
                      {card.annualFee === 0
                        ? "₹0 (LTF)"
                        : card.effectiveAnnualFee === 0
                        ? "₹0 (Waived!)"
                        : `${inr(card.annualFee)} + GST`}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F5F7FB] p-2.5 border border-[#E6EAF0]">
                    <div className="text-[#64748B]">Fee Waiver</div>
                    <div className="mt-0.5 font-bold text-[#101C35] tabular-nums">
                      {card.waiverSpend === 0 ? "No Spend Needed" : `${inr(card.waiverSpend)}/yr`}
                    </div>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-[#64748B]">
                  {card.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#16A47B] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 rounded-lg bg-[#F5F7FB] px-3 py-2 text-[11px] text-[#64748B]">
                  <strong className="text-[#17243B]">Eligibility:</strong> {card.eligibility}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E6EAF0] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => toggleCompare(card.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    isCompared
                      ? "bg-[#101C35] text-white"
                      : "border border-[#E6EAF0] bg-white text-[#17243B] hover:border-[#246BFD]"
                  }`}
                >
                  {isCompared ? "✓ In Comparison" : "+ Compare Side-by-Side"}
                </button>
                <Link href="/debt-payoff-calculator" className="text-xs font-bold text-[#246BFD] hover:underline">
                  APR &amp; Payoff Check →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Side-by-Side Comparison Table */}
      {comparedCards.length > 0 && (
        <div className="card p-6 overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#101C35]">
              Side-by-Side Card Comparison ({comparedCards.length} Selected)
            </h3>
            <span className="text-xs text-[#64748B]">Select up to 3 cards above to compare</span>
          </div>
          <table className="w-full min-w-[640px] text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E6EAF0] bg-[#F5F7FB] text-[#101C35]">
                <th className="p-3 font-bold">Feature</th>
                {comparedCards.map((c) => (
                  <th key={c.id} className="p-3 font-bold">{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAF0]">
              <tr>
                <td className="p-3 font-semibold text-[#64748B]">Issuer &amp; Tier</td>
                {comparedCards.map((c) => (
                  <td key={c.id} className="p-3 font-semibold text-[#17243B]">{c.issuer} • {c.category}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#64748B]">Joining / Annual Fee</td>
                {comparedCards.map((c) => (
                  <td key={c.id} className="p-3 tabular-nums">
                    {c.joiningFee === 0 ? "₹0" : inr(c.joiningFee)} / {c.annualFee === 0 ? "₹0 (LTF)" : inr(c.annualFee)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#64748B]">Est. Gross Annual Rewards</td>
                {comparedCards.map((c) => (
                  <td key={c.id} className="p-3 font-bold text-[#16A47B] tabular-nums">{inr(c.grossRewards)}/yr</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#64748B]">Net Annual Benefit (After Fee)</td>
                {comparedCards.map((c) => (
                  <td key={c.id} className="p-3 font-extrabold text-[#101C35] tabular-nums">{inr(c.netAnnualValue)}/yr</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#64748B]">Eligibility</td>
                {comparedCards.map((c) => (
                  <td key={c.id} className="p-3 text-[#64748B]">{c.eligibility}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
