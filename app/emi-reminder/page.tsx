"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface ReminderItem {
id: string;
title: string;
category: "Home Loan EMI" | "SIP" | "Car / Personal Loan" | "Credit Card" | "Insurance";
amount: number;
dayOfMonth: number;
}

const DEFAULT_ITEMS: ReminderItem[] = [
{ id: "1", title: "HDFC Home Loan EMI", category: "Home Loan EMI", amount: 38500, dayOfMonth: 5 },
{ id: "2", title: "Nifty 50 Index SIP", category: "SIP", amount: 15000, dayOfMonth: 10 },
];

export default function EmiReminderPage() {
const [items, setItems] = useState<ReminderItem[]>(DEFAULT_ITEMS);
const [title, setTitle] = useState("");
const [category, setCategory] = useState<ReminderItem["category"]>("Home Loan EMI");
const [amount, setAmount] = useState("10000");
const [dayOfMonth, setDayOfMonth] = useState("5");

useEffect(() => {
  try {
    const raw = localStorage.getItem("nexzy_emi_reminders_v1");
    if (raw) setItems(JSON.parse(raw));
  } catch {}
}, []);

const save = (next: ReminderItem[]) => {
  setItems(next);
  try {
    localStorage.setItem("nexzy_emi_reminders_v1", JSON.stringify(next));
  } catch {}
};

const addReminder = (e: React.FormEvent) => {
  e.preventDefault();
  if (!title.trim()) return;
  const next: ReminderItem[] = [
    ...items,
    {
      id: String(Date.now()),
      title: title.trim(),
      category,
      amount: Math.max(0, Number(amount) || 0),
      dayOfMonth: Math.min(28, Math.max(1, Number(dayOfMonth) || 1)),
    },
  ];
  save(next);
  setTitle("");
};

const remove = (id: string) => save(items.filter((i) => i.id !== id));

const downloadIcs = (item: ReminderItem) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(item.dayOfMonth).padStart(2, "0");
  const dtStart = `${year}${month}${day}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nexzy Money//EMI Reminder//EN",
    "BEGIN:VEVENT",
    `UID:nexzy-${item.id}@nexzy.online`,
    `DTSTAMP:${dtStart}T090000Z`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    "RRULE:FREQ=MONTHLY",
    `SUMMARY:${item.title} (₹${item.amount.toLocaleString("en-IN")})`,
    `DESCRIPTION:Monthly ${item.category} payment reminder set via Nexzy Money (https://nexzy.online).`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-reminder.ics`;
  a.click();
  URL.revokeObjectURL(url);
};

const totalMonthly = items.reduce((sum, i) => sum + i.amount, 0);

return (
  <main className="container py-14">
    <div className="max-w-3xl">
      <div className="text-blue-700 font-bold text-sm">NEXZY MONEY UTILITY</div>
      <h1 className="text-4xl md:text-5xl font-black mt-2">EMI &amp; SIP Reminder Tracker</h1>
      <p className="text-lg text-slate-600 mt-4 leading-8">
        Track monthly loan EMIs, SIP auto-debits, and card due dates privately in your browser, and export recurring calendar alerts (.ics) in one click.
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-8 mt-10">
      <form onSubmit={addReminder} className="card p-6 space-y-4 h-fit">
        <h2 className="text-xl font-bold">Add Monthly Payment</h2>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Label</label>
          <input
            type="text"
            required
            placeholder="e.g., SBI Home Loan EMI"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ReminderItem["category"])}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          >
            <option>Home Loan EMI</option>
            <option>SIP</option>
            <option>Car / Personal Loan</option>
            <option>Credit Card</option>
            <option>Insurance</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Amount (₹)</label>
            <input
              type="number"
              min={0}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Due Day (1–28)</label>
            <input
              type="number"
              min={1}
              max={28}
              value={dayOfMonth}
              onChange={(e) => setDayOfMonth(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-full">
          Save Reminder
        </button>
      </form>

      <div className="lg:col-span-2 space-y-4">
        <div className="card p-6 bg-slate-950 text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-400">Total Monthly Outflow</div>
            <div className="text-3xl font-black mt-1">₹{totalMonthly.toLocaleString("en-IN")}</div>
          </div>
          <div className="text-sm text-slate-300">{items.length} active commitments stored locally</div>
        </div>

        {items
          .slice()
          .sort((a, b) => a.dayOfMonth - b.dayOfMonth)
          .map((item) => (
            <div key={item.id} className="card p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-2.5 py-0.5 text-xs font-bold">
                  Every {item.dayOfMonth}th • {item.category}
                </span>
                <h3 className="text-lg font-bold mt-1">{item.title}</h3>
                <div className="text-slate-600 text-sm font-semibold">₹{item.amount.toLocaleString("en-IN")} / month</div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => downloadIcs(item)}
                  className="px-3 py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 transition"
                >
                  + Calendar (.ics)
                </button>
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>

    <div className="mt-10">
      <Link href="/#interactive-calculators" className="text-blue-700 font-bold hover:underline">
        ← Back to all 45+ Calculators
      </Link>
    </div>
  </main>
);
}
