"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface GoalPlan {
id: string;
name: string;
targetAmount: number;
savedAmount: number;
targetYear: number;
}

const INITIAL_PLANS: GoalPlan[] = [
{ id: "1", name: "Emergency Fund (6 Months Expenses)", targetAmount: 600000, savedAmount: 350000, targetYear: 2027 },
{ id: "2", name: "Home Down Payment Corpus", targetAmount: 2500000, savedAmount: 900000, targetYear: 2029 },
];

export default function SavedPlansPage() {
const [plans, setPlans] = useState<GoalPlan[]>(INITIAL_PLANS);
const [name, setName] = useState("");
const [targetAmount, setTargetAmount] = useState("1000000");
const [savedAmount, setSavedAmount] = useState("200000");
const [targetYear, setTargetYear] = useState("2030");

useEffect(() => {
  try {
    const raw = localStorage.getItem("nexzy_saved_plans_v1");
    if (raw) setPlans(JSON.parse(raw));
  } catch {}
}, []);

const persist = (next: GoalPlan[]) => {
  setPlans(next);
  try {
    localStorage.setItem("nexzy_saved_plans_v1", JSON.stringify(next));
  } catch {}
};

const addPlan = (e: React.FormEvent) => {
  e.preventDefault();
  if (!name.trim()) return;
  persist([
    ...plans,
    {
      id: String(Date.now()),
      name: name.trim(),
      targetAmount: Math.max(1, Number(targetAmount) || 1),
      savedAmount: Math.max(0, Number(savedAmount) || 0),
      targetYear: Number(targetYear) || 2030,
    },
  ]);
  setName("");
};

const removePlan = (id: string) => persist(plans.filter((p) => p.id !== id));

return (
  <main className="container py-14">
    <div className="max-w-3xl">
      <div className="text-blue-700 font-bold text-sm">NEXZY MONEY PLANNER</div>
      <h1 className="text-4xl md:text-5xl font-black mt-2">Saved Financial Plans &amp; Goals</h1>
      <p className="text-lg text-slate-600 mt-4 leading-8">
        Bookmark your personal wealth milestones—emergency fund, house down payment, child education, or retirement—stored 100% locally on your device.
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-8 mt-10">
      <form onSubmit={addPlan} className="card p-6 space-y-4 h-fit">
        <h2 className="text-xl font-bold">Create New Goal</h2>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Goal Name</label>
          <input
            type="text"
            required
            placeholder="e.g., Child Higher Education"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Target Corpus (₹)</label>
          <input
            type="number"
            min={1}
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Saved So Far (₹)</label>
            <input
              type="number"
              min={0}
              value={savedAmount}
              onChange={(e) => setSavedAmount(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Target Year</label>
            <input
              type="number"
              min={2026}
              max={2065}
              value={targetYear}
              onChange={(e) => setTargetYear(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-full">
          Save Financial Plan
        </button>
      </form>

      <div className="lg:col-span-2 space-y-4">
        {plans.map((plan) => {
          const pct = Math.min(100, Math.round((plan.savedAmount / plan.targetAmount) * 100));
          return (
            <div key={plan.id} className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase text-blue-700">Target Year: {plan.targetYear}</span>
                  <h3 className="text-xl font-bold mt-1">{plan.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => removePlan(plan.id)}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100"
                >
                  Remove
                </button>
              </div>
              <div className="mt-4 flex justify-between text-sm font-semibold">
                <span>Saved: ₹{plan.savedAmount.toLocaleString("en-IN")}</span>
                <span>Goal: ₹{plan.targetAmount.toLocaleString("en-IN")} ({pct}%)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-blue-700 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>

    <div className="mt-10">
      <Link href="/savings-goal-calculator" className="text-blue-700 font-bold hover:underline">
        → Calculate monthly SIP needed for your goal
      </Link>
    </div>
  </main>
);
}
