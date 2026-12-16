'use client';


import { useId, useMemo, useState } from 'react';
import {
Area,
AreaChart,
Bar,
BarChart,
CartesianGrid,
Cell,
Legend,
Pie,
PieChart,
ResponsiveContainer,
Tooltip,
XAxis,
YAxis,
} from "recharts";

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type CalculatorId =
  | 'sip'
  | 'step-up-sip'
  | 'lumpsum'
  | 'swp'
  | 'cagr'
  | 'crorepati-sip'
  | 'rule-72-114'
  | 'sukanya-samriddhi'
  | 'stock-average'
  | 'stock-pnl'
  | 'stock-brokerage'
  | 'dividend-income'
  | 'ppf'
  | 'fd'
  | 'rd'
  | 'epf'
  | 'nps'
  | 'emi'
  | 'home-loan'
  | 'personal-loan'
  | 'car-loan'
  | 'loan-prepayment'
  | 'loan-balance-transfer'
  | 'debt-payoff'
  | 'gold-loan'
  | 'simple-interest'
  | 'compound-interest'
  | 'inflation'
  | 'retirement'
  | 'one-crore-goal'
  | 'financial-health'
  | 'savings-goal'
  | 'fire-engine'
  | 'nps-vatsalya'
  | 'income-tax'
  | 'gst'
  | 'gratuity'
  | 'hra'
  | 'capital-gains'
  | 'crypto-tax'
  | 'salary-hike'
  | 'job-offer'
  | 'ctc-in-hand'
  | 'bonus'
  | 'rent-vs-buy'
  | 'currency-converter'
  | 'gold-jewellery';

export type CalculatorCategory = 'Invest' | 'Save' | 'Borrow' | 'Plan' | 'Tax & pay';

type Values = Record<string, number>;
type Format = 'currency' | 'percent' | 'years' | 'number';

interface SliderField {
  kind: 'slider';
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  format: Format;
}

interface SelectField {
  kind: 'select';
  id: string;
  label: string;
  options: ReadonlyArray<{ label: string; value: number }>;
  initial: number;
}

type Field = SliderField | SelectField;

interface Stat {
  label: string;
  value: string;
  tone?: 'positive' | 'negative' | 'accent';
}

interface SplitPart {
  label: string;
  value: number;
  className: string;
}

interface SeriesPoint {
  x: string;
  base: number;
  value: number;
}

interface Result {
  headline: { label: string; display: string; raw?: number };
  stats: Stat[];
  split?: SplitPart[];
  chart?: { baseLabel: string; valueLabel: string; points: SeriesPoint[] };
  note?: string;
}

export interface CalculatorDef {
  id: CalculatorId;
  name: string;
  category: CalculatorCategory;
  description: string;
  fields: Field[];
  compute: (v: Values) => Result;
}

/* -------------------------------------------------------------------------- */
/*                                  Formatters                                */
/* -------------------------------------------------------------------------- */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const safe = (n: number): number => (Number.isFinite(n) ? n : 0);
const inr = (n: number): string => inrFormatter.format(Math.round(safe(n)));

const compactInr = (n: number): string => {
  const a = Math.abs(safe(n));
  const s = n < 0 ? '-' : '';
  if (a >= 1e7) return `${s}₹${(a / 1e7).toFixed(2)} Cr`;
  if (a >= 1e5) return `${s}₹${(a / 1e5).toFixed(2)} L`;
  return inr(n);
};

const axisInr = (n: number): string => {
  const a = Math.abs(n);
  if (a >= 1e7) return `${(n / 1e7).toFixed(1)}Cr`;
  if (a >= 1e5) return `${(n / 1e5).toFixed(1)}L`;
  if (a >= 1e3) return `${(n / 1e3).toFixed(0)}k`;
  return String(Math.round(n));
};

const pct = (n: number, digits = 2): string => `${Number(safe(n).toFixed(digits))}%`;

const formatValue = (n: number, format: Format): string => {
  switch (format) {
    case 'currency':
      return inr(n);
    case 'percent':
      return pct(n);
    case 'years':
      return `${Number(n.toFixed(2))} ${n === 1 ? 'yr' : 'yrs'}`;
    default:
      return String(Number(n.toFixed(2)));
  }
};

const monthsToText = (months: number): string => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return `${m} mo`;
  if (m === 0) return `${y} yrs`;
  return `${y} yrs ${m} mo`;
};

/* -------------------------------------------------------------------------- */
/*                               Field shortcuts                              */
/* -------------------------------------------------------------------------- */

const slider = (
  id: string,
  label: string,
  min: number,
  max: number,
  step: number,
  initial: number,
  format: Format,
): SliderField => ({ kind: 'slider', id, label, min, max, step, initial, format });

const select = (
  id: string,
  label: string,
  options: ReadonlyArray<{ label: string; value: number }>,
  initial: number,
): SelectField => ({ kind: 'select', id, label, options, initial });

const stat = (label: string, value: string, tone?: Stat['tone']): Stat => ({ label, value, tone });

/* -------------------------------------------------------------------------- */
/*                               Finance engines                              */
/* -------------------------------------------------------------------------- */

/** Monthly investing with optional yearly step-up. Instalments are made at the start of each month. */
const growth = (monthly: number, annualRate: number, years: number, stepUp = 0) => {
  const i = annualRate / 1200;
  let balance = 0;
  let invested = 0;
  let current = monthly;
  const points: SeriesPoint[] = [];
  for (let y = 1; y <= years; y += 1) {
    for (let m = 0; m < 12; m += 1) {
      balance = (balance + current) * (1 + i);
      invested += current;
    }
    points.push({ x: `Y${y}`, base: Math.round(invested), value: Math.round(balance) });
    current *= 1 + stepUp / 100;
  }
  return { balance, invested, points };
};

const compoundPoints = (principal: number, rate: number, years: number, perYear: number): SeriesPoint[] => {
  const points: SeriesPoint[] = [];
  for (let y = 1; y <= years; y += 1) {
    points.push({
      x: `Y${y}`,
      base: Math.round(principal),
      value: Math.round(principal * Math.pow(1 + rate / (100 * perYear), perYear * y)),
    });
  }
  return points;
};

/** Recurring deposit: each instalment compounds quarterly for its remaining months. */
const rdValue = (deposit: number, rate: number, months: number): number => {
  let total = 0;
  for (let k = 1; k <= months; k += 1) {
    total += deposit * Math.pow(1 + rate / 400, (months - k + 1) / 3);
  }
  return total;
};

const amortize = (principal: number, annualRate: number, years: number, extra = 0) => {
  const i = annualRate / 1200;
  const n = Math.round(years * 12);
  const emi =
    i === 0 ? principal / n : (principal * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
  let balance = principal;
  let interest = 0;
  let months = 0;
  const points: SeriesPoint[] = [];
  while (balance > 0.5 && months < n + 1) {
    const monthlyInterest = balance * i;
    let principalPaid = emi - monthlyInterest + extra;
    if (principalPaid > balance) principalPaid = balance;
    balance -= principalPaid;
    interest += monthlyInterest;
    months += 1;
    if (months % 12 === 0 || balance <= 0.5) {
      points.push({
        x: `Y${Math.ceil(months / 12)}`,
        base: Math.round(principal - balance),
        value: Math.round(Math.max(balance, 0)),
      });
    }
  }
  return { emi, interest, months, n, points };
};

/** New tax regime slabs (FY 2025-26). Surcharge is not included. */
const NEW_REGIME_SLABS: ReadonlyArray<readonly [number, number]> = [
  [400000, 0],
  [800000, 0.05],
  [1200000, 0.1],
  [1600000, 0.15],
  [2000000, 0.2],
  [2400000, 0.25],
  [Number.POSITIVE_INFINITY, 0.3],
];

const newRegimeTax = (taxable: number): number => {
  let tax = 0;
  let previous = 0;
  for (const [limit, rate] of NEW_REGIME_SLABS) {
    if (taxable > previous) tax += (Math.min(taxable, limit) - previous) * rate;
    previous = limit;
  }
  if (taxable <= 1200000) return 0; // Section 87A rebate
  return Math.min(tax, taxable - 1200000); // marginal relief just above ₹12 lakh
};

/* -------------------------------------------------------------------------- */
/*                              Calculator catalogue                          */
/* -------------------------------------------------------------------------- */

const COMPOUNDING = [
  { label: 'Yearly', value: 1 },
  { label: 'Half-yearly', value: 2 },
  { label: 'Quarterly', value: 4 },
  { label: 'Monthly', value: 12 },
] as const;

export const CALCULATORS: CalculatorDef[] = [
  {
    id: 'sip',
    name: 'SIP Calculator',
    category: 'Invest',
    description: 'See what a monthly mutual fund SIP can grow into.',
    fields: [
      slider('monthly', 'Monthly investment', 500, 200000, 500, 10000, 'currency'),
      slider('rate', 'Expected return (p.a.)', 1, 30, 0.5, 12, 'percent'),
      slider('years', 'Time period', 1, 40, 1, 10, 'years'),
    ],
    compute: (v) => {
      const g = growth(v.monthly, v.rate, v.years);
      const gains = g.balance - g.invested;
      return {
        headline: { label: 'Expected value', display: inr(g.balance), raw: g.balance },
        stats: [
          stat('Amount invested', inr(g.invested)),
          stat('Estimated returns', inr(gains), 'positive'),
          stat('Wealth multiple', `${(g.balance / g.invested).toFixed(2)}x`, 'accent'),
        ],
        split: [
          { label: 'Invested', value: g.invested, className: 'bg-slate-400' },
          { label: 'Returns', value: gains, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Invested', valueLabel: 'Value', points: g.points },
      };
    },
  },
  {
    id: 'step-up-sip',
    name: 'Step-up SIP Calculator',
    category: 'Invest',
    description: 'SIP that grows each year as your income does.',
    fields: [
      slider('monthly', 'Starting monthly investment', 500, 200000, 500, 10000, 'currency'),
      slider('stepUp', 'Yearly step-up', 0, 30, 1, 10, 'percent'),
      slider('rate', 'Expected return (p.a.)', 1, 30, 0.5, 12, 'percent'),
      slider('years', 'Time period', 1, 40, 1, 15, 'years'),
    ],
    compute: (v) => {
      const g = growth(v.monthly, v.rate, v.years, v.stepUp);
      const flat = growth(v.monthly, v.rate, v.years);
      const gains = g.balance - g.invested;
      return {
        headline: { label: 'Expected value', display: inr(g.balance), raw: g.balance },
        stats: [
          stat('Amount invested', inr(g.invested)),
          stat('Estimated returns', inr(gains), 'positive'),
          stat('Extra vs flat SIP', inr(g.balance - flat.balance), 'accent'),
        ],
        split: [
          { label: 'Invested', value: g.invested, className: 'bg-slate-400' },
          { label: 'Returns', value: gains, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Invested', valueLabel: 'Value', points: g.points },
      };
    },
  },
  {
    id: 'lumpsum',
    name: 'Lumpsum Calculator',
    category: 'Invest',
    description: 'Growth of a one-time investment.',
    fields: [
      slider('principal', 'Investment amount', 5000, 50000000, 5000, 500000, 'currency'),
      slider('rate', 'Expected return (p.a.)', 1, 30, 0.5, 12, 'percent'),
      slider('years', 'Time period', 1, 40, 1, 10, 'years'),
    ],
    compute: (v) => {
      const points = compoundPoints(v.principal, v.rate, v.years, 1);
      const value = points[points.length - 1]?.value ?? v.principal;
      return {
        headline: { label: 'Expected value', display: inr(value), raw: value },
        stats: [
          stat('Amount invested', inr(v.principal)),
          stat('Estimated returns', inr(value - v.principal), 'positive'),
          stat('Wealth multiple', `${(value / v.principal).toFixed(2)}x`, 'accent'),
        ],
        split: [
          { label: 'Invested', value: v.principal, className: 'bg-slate-400' },
          { label: 'Returns', value: value - v.principal, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Invested', valueLabel: 'Value', points },
      };
    },
  },
  {
    id: 'swp',
    name: 'SWP Calculator',
    category: 'Invest',
    description: 'Check how long a corpus lasts with monthly withdrawals.',
    fields: [
      slider('corpus', 'Starting corpus', 100000, 100000000, 50000, 5000000, 'currency'),
      slider('withdrawal', 'Monthly withdrawal', 1000, 500000, 1000, 30000, 'currency'),
      slider('rate', 'Expected return (p.a.)', 1, 20, 0.5, 8, 'percent'),
      slider('years', 'Withdrawal period', 1, 40, 1, 15, 'years'),
    ],
    compute: (v) => {
      const i = v.rate / 1200;
      let balance = v.corpus;
      let withdrawn = 0;
      let lasted = 0;
      const points: SeriesPoint[] = [];
      for (let m = 1; m <= v.years * 12; m += 1) {
        if (balance <= 0) break;
        const take = Math.min(v.withdrawal, balance);
        balance -= take;
        withdrawn += take;
        balance *= 1 + i;
        lasted = m;
        if (m % 12 === 0) {
          points.push({ x: `Y${m / 12}`, base: Math.round(withdrawn), value: Math.round(balance) });
        }
      }
      const depleted = balance <= 0.5;
      return {
        headline: {
          label: depleted ? 'Corpus runs out in' : 'Balance after withdrawals',
          display: depleted ? monthsToText(lasted) : inr(balance),
          raw: depleted ? undefined : balance,
        },
        stats: [
          stat('Total withdrawn', inr(withdrawn), 'accent'),
          stat('Starting corpus', inr(v.corpus)),
          stat('Status', depleted ? 'Corpus depleted' : 'Corpus lasts', depleted ? 'negative' : 'positive'),
        ],
        chart: { baseLabel: 'Total withdrawn', valueLabel: 'Balance', points },
        note: depleted ? 'Lower the withdrawal or raise the corpus to make it last the full period.' : undefined,
      };
    },
  },
  {
    id: 'cagr',
    name: 'CAGR Calculator',
    category: 'Invest',
    description: 'Yearly growth rate between two values.',
    fields: [
      slider('initial', 'Initial value', 1000, 100000000, 1000, 100000, 'currency'),
      slider('final', 'Final value', 1000, 500000000, 1000, 250000, 'currency'),
      slider('years', 'Time period', 1, 40, 1, 5, 'years'),
    ],
    compute: (v) => {
      const cagr = (Math.pow(v.final / v.initial, 1 / v.years) - 1) * 100;
      const points: SeriesPoint[] = [];
      for (let y = 1; y <= v.years; y += 1) {
        points.push({
          x: `Y${y}`,
          base: Math.round(v.initial),
          value: Math.round(v.initial * Math.pow(1 + cagr / 100, y)),
        });
      }
      return {
        headline: { label: 'CAGR', display: pct(cagr) },
        stats: [
          stat('Absolute return', pct(((v.final - v.initial) / v.initial) * 100), cagr >= 0 ? 'positive' : 'negative'),
          stat('Gain or loss', inr(v.final - v.initial), v.final >= v.initial ? 'positive' : 'negative'),
          stat('Growth multiple', `${(v.final / v.initial).toFixed(2)}x`, 'accent'),
        ],
        chart: { baseLabel: 'Initial value', valueLabel: 'Value at CAGR', points },
      };
    },
  },
  {
    id: 'ppf',
    name: 'PPF Calculator',
    category: 'Save',
    description: 'Public Provident Fund maturity, tax-free.',
    fields: [
      slider('deposit', 'Yearly deposit', 500, 150000, 500, 150000, 'currency'),
      slider('rate', 'Interest rate (p.a.)', 6, 9, 0.1, 7.1, 'percent'),
      slider('years', 'Tenure (15 years + 5-year blocks)', 15, 50, 5, 15, 'years'),
    ],
    compute: (v) => {
      let balance = 0;
      const points: SeriesPoint[] = [];
      for (let y = 1; y <= v.years; y += 1) {
        balance = (balance + v.deposit) * (1 + v.rate / 100);
        points.push({ x: `Y${y}`, base: Math.round(v.deposit * y), value: Math.round(balance) });
      }
      const invested = v.deposit * v.years;
      return {
        headline: { label: 'Maturity value', display: inr(balance), raw: balance },
        stats: [
          stat('Total deposited', inr(invested)),
          stat('Interest earned', inr(balance - invested), 'positive'),
          stat('Tax on maturity', '₹0 (EEE)', 'accent'),
        ],
        split: [
          { label: 'Deposited', value: invested, className: 'bg-slate-400' },
          { label: 'Interest', value: balance - invested, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Deposited', valueLabel: 'Balance', points },
        note: 'Assumes the full yearly deposit is made before the 5th of April each year. The PPF rate is revised quarterly by the government.',
      };
    },
  },
  {
    id: 'fd',
    name: 'FD Calculator',
    category: 'Save',
    description: 'Fixed deposit maturity with your compounding.',
    fields: [
      slider('principal', 'Deposit amount', 10000, 50000000, 5000, 500000, 'currency'),
      slider('rate', 'Interest rate (p.a.)', 3, 10, 0.1, 7, 'percent'),
      slider('years', 'Tenure', 1, 30, 1, 5, 'years'),
      select('freq', 'Compounding', COMPOUNDING, 4),
    ],
    compute: (v) => {
      const points = compoundPoints(v.principal, v.rate, v.years, v.freq);
      const value = points[points.length - 1]?.value ?? v.principal;
      return {
        headline: { label: 'Maturity value', display: inr(value), raw: value },
        stats: [
          stat('Deposit', inr(v.principal)),
          stat('Interest earned', inr(value - v.principal), 'positive'),
          stat('Effective yearly yield', pct((Math.pow(1 + v.rate / (100 * v.freq), v.freq) - 1) * 100), 'accent'),
        ],
        split: [
          { label: 'Deposit', value: v.principal, className: 'bg-slate-400' },
          { label: 'Interest', value: value - v.principal, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Deposit', valueLabel: 'Value', points },
        note: 'Interest is taxable at your slab rate.',
      };
    },
  },
  {
    id: 'rd',
    name: 'RD Calculator',
    category: 'Save',
    description: 'Recurring deposit maturity with quarterly compounding.',
    fields: [
      slider('deposit', 'Monthly deposit', 500, 200000, 500, 10000, 'currency'),
      slider('rate', 'Interest rate (p.a.)', 3, 10, 0.1, 6.8, 'percent'),
      slider('years', 'Tenure', 1, 10, 1, 5, 'years'),
    ],
    compute: (v) => {
      const points: SeriesPoint[] = [];
      for (let y = 1; y <= v.years; y += 1) {
        points.push({
          x: `Y${y}`,
          base: Math.round(v.deposit * y * 12),
          value: Math.round(rdValue(v.deposit, v.rate, y * 12)),
        });
      }
      const value = rdValue(v.deposit, v.rate, v.years * 12);
      const invested = v.deposit * v.years * 12;
      return {
        headline: { label: 'Maturity value', display: inr(value), raw: value },
        stats: [
          stat('Total deposited', inr(invested)),
          stat('Interest earned', inr(value - invested), 'positive'),
          stat('Tenure', `${v.years * 12} months`, 'accent'),
        ],
        split: [
          { label: 'Deposited', value: invested, className: 'bg-slate-400' },
          { label: 'Interest', value: value - invested, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Deposited', valueLabel: 'Value', points },
      };
    },
  },
  {
    id: 'epf',
    name: 'EPF Calculator',
    category: 'Save',
    description: 'Provident fund corpus at retirement.',
    fields: [
      slider('basic', 'Monthly basic + DA', 5000, 500000, 1000, 40000, 'currency'),
      slider('age', 'Current age', 20, 57, 1, 28, 'number'),
      slider('raise', 'Yearly salary increase', 0, 15, 0.5, 6, 'percent'),
      slider('rate', 'EPF interest rate (p.a.)', 7, 10, 0.05, 8.25, 'percent'),
    ],
    compute: (v) => {
      const years = Math.max(1, 58 - v.age);
      let balance = 0;
      let invested = 0;
      const points: SeriesPoint[] = [];
      for (let y = 1; y <= years; y += 1) {
        const basic = v.basic * Math.pow(1 + v.raise / 100, y - 1);
        const employee = 0.12 * basic;
        const employer = Math.max(0, 0.12 * basic - Math.min(0.0833 * basic, 1250));
        const monthly = employee + employer;
        let accrued = 0;
        for (let m = 0; m < 12; m += 1) {
          balance += monthly;
          invested += monthly;
          accrued += (balance * v.rate) / 1200;
        }
        balance += accrued;
        points.push({ x: `Y${y}`, base: Math.round(invested), value: Math.round(balance) });
      }
      return {
        headline: { label: `EPF corpus at age 58`, display: inr(balance), raw: balance },
        stats: [
          stat('Total contributions', inr(invested)),
          stat('Interest earned', inr(balance - invested), 'positive'),
          stat('Years to retirement', `${years} yrs`, 'accent'),
        ],
        split: [
          { label: 'Contributions', value: invested, className: 'bg-slate-400' },
          { label: 'Interest', value: balance - invested, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Contributions', valueLabel: 'Balance', points },
        note: 'Employee 12% of basic; employer 12% minus the EPS share (8.33%, capped at ₹1,250 a month). Interest accrues monthly and is credited yearly.',
      };
    },
  },
  {
    id: 'nps',
    name: 'NPS Calculator',
    category: 'Save',
    description: 'National Pension System corpus and monthly pension at 60.',
    fields: [
      slider('monthly', 'Monthly contribution', 500, 200000, 500, 10000, 'currency'),
      slider('age', 'Current age', 18, 59, 1, 30, 'number'),
      slider('rate', 'Expected return (p.a.)', 6, 14, 0.5, 10, 'percent'),
      slider('annuityPct', 'Corpus used to buy annuity', 40, 100, 5, 40, 'percent'),
      slider('annuityRate', 'Annuity rate (p.a.)', 4, 9, 0.5, 6, 'percent'),
    ],
    compute: (v) => {
      const years = Math.max(1, 60 - v.age);
      const g = growth(v.monthly, v.rate, years);
      const annuityCorpus = (g.balance * v.annuityPct) / 100;
      const lumpsum = g.balance - annuityCorpus;
      const pension = (annuityCorpus * v.annuityRate) / 100 / 12;
      return {
        headline: { label: 'Corpus at age 60', display: inr(g.balance), raw: g.balance },
        stats: [
          stat('Lumpsum you can withdraw', inr(lumpsum), 'positive'),
          stat('Estimated monthly pension', inr(pension), 'accent'),
          stat('Amount invested', inr(g.invested)),
        ],
        split: [
          { label: 'Invested', value: g.invested, className: 'bg-slate-400' },
          { label: 'Returns', value: g.balance - g.invested, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Invested', valueLabel: 'Corpus', points: g.points },
        note: 'At least 40% of the corpus must be used to buy an annuity.',
      };
    },
  },
  {
    id: 'emi',
    name: 'EMI Calculator',
    category: 'Borrow',
    description: 'Monthly instalment for personal, car or any loan.',
    fields: [
      slider('principal', 'Loan amount', 10000, 20000000, 10000, 500000, 'currency'),
      slider('rate', 'Interest rate (p.a.)', 5, 30, 0.1, 11, 'percent'),
      slider('years', 'Loan tenure', 1, 10, 1, 3, 'years'),
    ],
    compute: (v) => {
      const a = amortize(v.principal, v.rate, v.years);
      const total = v.principal + a.interest;
      return {
        headline: { label: 'Monthly EMI', display: inr(a.emi), raw: a.emi },
        stats: [
          stat('Principal', inr(v.principal)),
          stat('Total interest', inr(a.interest), 'negative'),
          stat('Total payable', inr(total), 'accent'),
        ],
        split: [
          { label: 'Principal', value: v.principal, className: 'bg-[#16A47B]' },
          { label: 'Interest', value: a.interest, className: 'bg-rose-400' },
        ],
        chart: { baseLabel: 'Principal repaid', valueLabel: 'Outstanding balance', points: a.points },
      };
    },
  },
  {
    id: 'home-loan',
    name: 'Home Loan Calculator',
    category: 'Borrow',
    description: 'EMI plus how much a monthly prepayment saves.',
    fields: [
      slider('principal', 'Loan amount', 100000, 100000000, 50000, 5000000, 'currency'),
      slider('rate', 'Interest rate (p.a.)', 6, 14, 0.05, 8.5, 'percent'),
      slider('years', 'Loan tenure', 5, 30, 1, 20, 'years'),
      slider('extra', 'Extra monthly prepayment', 0, 200000, 1000, 0, 'currency'),
    ],
    compute: (v) => {
      const base = amortize(v.principal, v.rate, v.years);
      const a = amortize(v.principal, v.rate, v.years, v.extra);
      const saved = base.interest - a.interest;
      return {
        headline: { label: 'Monthly EMI', display: inr(a.emi), raw: a.emi },
        stats: [
          stat('Total interest', inr(a.interest), 'negative'),
          stat('Total payable', inr(v.principal + a.interest), 'accent'),
          stat('Loan closes in', monthsToText(a.months)),
          ...(v.extra > 0
            ? [
                stat('Interest saved', inr(saved), 'positive'),
                stat('Time saved', monthsToText(Math.max(0, base.months - a.months)), 'positive'),
              ]
            : []),
        ],
        split: [
          { label: 'Principal', value: v.principal, className: 'bg-[#16A47B]' },
          { label: 'Interest', value: a.interest, className: 'bg-rose-400' },
        ],
        chart: { baseLabel: 'Principal repaid', valueLabel: 'Outstanding balance', points: a.points },
        note: 'Home loan interest and principal can qualify for deductions under the old tax regime.',
      };
    },
  },
  {
    id: 'simple-interest',
    name: 'Simple Interest Calculator',
    category: 'Plan',
    description: 'Interest that never compounds.',
    fields: [
      slider('principal', 'Principal', 1000, 50000000, 1000, 100000, 'currency'),
      slider('rate', 'Interest rate (p.a.)', 1, 30, 0.1, 8, 'percent'),
      slider('years', 'Time period', 1, 30, 1, 5, 'years'),
    ],
    compute: (v) => {
      const interest = (v.principal * v.rate * v.years) / 100;
      const points: SeriesPoint[] = [];
      for (let y = 1; y <= v.years; y += 1) {
        points.push({
          x: `Y${y}`,
          base: Math.round(v.principal),
          value: Math.round(v.principal + (v.principal * v.rate * y) / 100),
        });
      }
      return {
        headline: { label: 'Total amount', display: inr(v.principal + interest), raw: v.principal + interest },
        stats: [
          stat('Principal', inr(v.principal)),
          stat('Interest', inr(interest), 'positive'),
          stat('Interest per year', inr(interest / v.years), 'accent'),
        ],
        split: [
          { label: 'Principal', value: v.principal, className: 'bg-slate-400' },
          { label: 'Interest', value: interest, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Principal', valueLabel: 'Total', points },
      };
    },
  },
  {
    id: 'compound-interest',
    name: 'Compound Interest Calculator',
    category: 'Plan',
    description: 'Interest on interest, at the frequency you pick.',
    fields: [
      slider('principal', 'Principal', 1000, 50000000, 1000, 100000, 'currency'),
      slider('rate', 'Interest rate (p.a.)', 1, 30, 0.1, 8, 'percent'),
      slider('years', 'Time period', 1, 40, 1, 10, 'years'),
      select('freq', 'Compounding', COMPOUNDING, 1),
    ],
    compute: (v) => {
      const points = compoundPoints(v.principal, v.rate, v.years, v.freq);
      const value = points[points.length - 1]?.value ?? v.principal;
      const simple = v.principal + (v.principal * v.rate * v.years) / 100;
      return {
        headline: { label: 'Total amount', display: inr(value), raw: value },
        stats: [
          stat('Principal', inr(v.principal)),
          stat('Compound interest', inr(value - v.principal), 'positive'),
          stat('Extra over simple interest', inr(value - simple), 'accent'),
        ],
        split: [
          { label: 'Principal', value: v.principal, className: 'bg-slate-400' },
          { label: 'Interest', value: value - v.principal, className: 'bg-[#16A47B]' },
        ],
        chart: { baseLabel: 'Principal', valueLabel: 'Total', points },
      };
    },
  },
  {
    id: 'inflation',
    name: 'Inflation Calculator',
    category: 'Plan',
    description: 'What today’s costs look like in the future.',
    fields: [
      slider('amount', 'Cost today', 1000, 100000000, 1000, 100000, 'currency'),
      slider('rate', 'Inflation (p.a.)', 1, 15, 0.1, 6, 'percent'),
      slider('years', 'Years ahead', 1, 40, 1, 15, 'years'),
    ],
    compute: (v) => {
      const future = v.amount * Math.pow(1 + v.rate / 100, v.years);
      const power = v.amount / Math.pow(1 + v.rate / 100, v.years);
      const points: SeriesPoint[] = [];
      for (let y = 1; y <= v.years; y += 1) {
        points.push({
          x: `Y${y}`,
          base: Math.round(v.amount),
          value: Math.round(v.amount * Math.pow(1 + v.rate / 100, y)),
        });
      }
      return {
        headline: { label: `Same spending in ${v.years} years`, display: inr(future), raw: future },
        stats: [
          stat('Cost today', inr(v.amount)),
          stat('Extra needed', inr(future - v.amount), 'negative'),
          stat(`What ${inr(v.amount)} will buy`, inr(power), 'accent'),
        ],
        chart: { baseLabel: 'Cost today', valueLabel: 'Future cost', points },
      };
    },
  },
  {
    id: 'retirement',
    name: 'Retirement Planner',
    category: 'Plan',
    description: 'Corpus you need and the SIP that gets you there.',
    fields: [
      slider('age', 'Current age', 20, 60, 1, 30, 'number'),
      slider('retireAge', 'Retirement age', 40, 70, 1, 60, 'number'),
      slider('lifeExp', 'Plan until age', 75, 100, 1, 85, 'number'),
      slider('expense', 'Monthly expenses today', 10000, 500000, 1000, 50000, 'currency'),
      slider('inflation', 'Inflation (p.a.)', 3, 10, 0.5, 6, 'percent'),
      slider('preReturn', 'Return before retirement', 6, 15, 0.5, 12, 'percent'),
      slider('postReturn', 'Return after retirement', 4, 10, 0.5, 8, 'percent'),
    ],
    compute: (v) => {
      const toRetire = Math.max(1, v.retireAge - v.age);
      const inRetirement = Math.max(1, v.lifeExp - v.retireAge);
      const annualAtRetirement = v.expense * 12 * Math.pow(1 + v.inflation / 100, toRetire);
      const ratio = (1 + v.inflation / 100) / (1 + v.postReturn / 100);
      let corpus = 0;
      for (let t = 0; t < inRetirement; t += 1) corpus += annualAtRetirement * Math.pow(ratio, t);
      const sip = corpus / growth(1, v.preReturn, toRetire).balance;
      return {
        headline: { label: 'Corpus needed at retirement', display: inr(corpus), raw: corpus },
        stats: [
          stat('Monthly SIP needed', inr(sip), 'accent'),
          stat('Monthly expense at retirement', inr(annualAtRetirement / 12)),
          stat('Years to retire', `${toRetire} yrs`),
        ],
        note: 'Withdrawals are assumed at the start of each year and rise with inflation.',
      };
    },
  },
  {
    id: 'income-tax',
    name: 'Income Tax Calculator',
    category: 'Tax & pay',
    description: 'Tax under the new regime, with rebate and cess.',
    fields: [
      slider('income', 'Annual income', 300000, 50000000, 10000, 1500000, 'currency'),
      select(
        'deduction',
        'Standard deduction',
        [
          { label: 'Salaried (₹75,000)', value: 75000 },
          { label: 'Not salaried (none)', value: 0 },
        ],
        75000,
      ),
    ],
    compute: (v) => {
      const taxable = Math.max(0, v.income - v.deduction);
      const base = newRegimeTax(taxable);
      const tax = base * 1.04;
      return {
        headline: { label: 'Total tax payable', display: inr(tax), raw: tax },
        stats: [
          stat('Taxable income', inr(taxable)),
          stat('Effective tax rate', pct((tax / v.income) * 100), 'accent'),
          stat('Monthly take-home', inr((v.income - tax) / 12), 'positive'),
        ],
        split: [
          { label: 'Take-home', value: v.income - tax, className: 'bg-[#16A47B]' },
          { label: 'Tax', value: tax, className: 'bg-rose-400' },
        ],
        note: 'New regime slabs for FY 2025-26, 4% cess, rebate up to ₹12 lakh taxable income. Surcharge is not included, so check the latest Finance Act for exact figures.',
      };
    },
  },
  {
    id: 'gst',
    name: 'GST Calculator',
    category: 'Tax & pay',
    description: 'Add GST to a price or take it out.',
    fields: [
      slider('amount', 'Amount', 100, 10000000, 100, 10000, 'currency'),
      select(
        'rate',
        'GST rate',
        [
          { label: '0.25%', value: 0.25 },
          { label: '3%', value: 3 },
          { label: '5%', value: 5 },
          { label: '12%', value: 12 },
          { label: '18%', value: 18 },
          { label: '28%', value: 28 },
        ],
        18,
      ),
      select(
        'mode',
        'Calculation',
        [
          { label: 'Add GST', value: 0 },
          { label: 'Remove GST', value: 1 },
        ],
        0,
      ),
    ],
    compute: (v) => {
      const adding = v.mode === 0;
      const net = adding ? v.amount : v.amount / (1 + v.rate / 100);
      const gst = adding ? (v.amount * v.rate) / 100 : v.amount - net;
      const total = net + gst;
      return {
        headline: { label: adding ? 'Price with GST' : 'Price before GST', display: inr(adding ? total : net), raw: adding ? total : net },
        stats: [
          stat('GST amount', inr(gst), 'accent'),
          stat('CGST', inr(gst / 2)),
          stat('SGST / UTGST', inr(gst / 2)),
        ],
        split: [
          { label: 'Net price', value: net, className: 'bg-slate-400' },
          { label: 'GST', value: gst, className: 'bg-[#16A47B]' },
        ],
        note: 'For inter-state supplies the full amount is charged as IGST.',
      };
    },
  },
  {
    id: 'gratuity',
    name: 'Gratuity Calculator',
    category: 'Tax & pay',
    description: 'Gratuity payable on leaving a job.',
    fields: [
      slider('salary', 'Last monthly basic + DA', 10000, 500000, 1000, 60000, 'currency'),
      slider('years', 'Years of service', 5, 45, 1, 10, 'years'),
    ],
    compute: (v) => {
      const raw = (15 / 26) * v.salary * v.years;
      const capped = Math.min(raw, 2000000);
      return {
        headline: { label: 'Gratuity amount', display: inr(capped), raw: capped },
        stats: [
          stat('Formula amount', inr(raw)),
          stat('Tax-free limit', inr(2000000)),
          stat('Taxable part', inr(Math.max(0, raw - 2000000)), raw > 2000000 ? 'negative' : 'positive'),
        ],
        note: 'Formula: 15/26 × last monthly salary × years of service. Count a service year as complete when more than 6 months are worked.',
      };
    },
  },
  {
    id: 'hra',
    name: 'HRA Exemption Calculator',
    category: 'Tax & pay',
    description: 'How much of your HRA is tax-exempt.',
    fields: [
      slider('basic', 'Monthly basic + DA', 10000, 1000000, 1000, 50000, 'currency'),
      slider('hra', 'Monthly HRA received', 0, 500000, 500, 20000, 'currency'),
      slider('rent', 'Monthly rent paid', 0, 500000, 500, 18000, 'currency'),
      select(
        'metro',
        'City',
        [
          { label: 'Delhi, Mumbai, Kolkata, Chennai', value: 1 },
          { label: 'Other cities', value: 0 },
        ],
        1,
      ),
    ],
    compute: (v) => {
      const limits = [v.hra, Math.max(0, v.rent - 0.1 * v.basic), (v.metro === 1 ? 0.5 : 0.4) * v.basic];
      const exempt = Math.min(...limits);
      return {
        headline: { label: 'Exempt HRA per month', display: inr(exempt), raw: exempt },
        stats: [
          stat('Exempt per year', inr(exempt * 12), 'positive'),
          stat('Taxable HRA per year', inr(Math.max(0, v.hra - exempt) * 12), 'negative'),
          stat('Lowest limit applied', exempt === limits[0] ? 'HRA received' : exempt === limits[1] ? 'Rent − 10% of basic' : '40% / 50% of basic', 'accent'),
        ],
        note: 'Applies to the old tax regime. The exemption is the lowest of actual HRA, rent minus 10% of basic, and 50% (metro) or 40% of basic.',
      };
    },
  },
  { id: "crorepati-sip", name: "Crorepati SIP Calculator", category: "Invest", description: "Monthly SIP needed for ₹1 Cr to ₹10 Cr.", fields: [slider("targetCr","Target (₹ Cr)",1,10,0.5,2,"number"),slider("rate","Return (p.a.)",6,20,0.5,12,"percent"),slider("years","Tenure",5,35,1,15,"years")], compute: (v) => { const t=v.targetCr*1e7,i=v.rate/1200,n=v.years*12,s=(t*i)/((Math.pow(1+i,n)-1)*(1+i)),g=growth(s,v.rate,v.years);return{headline:{label:"Required monthly SIP",display:inr(s),raw:s},stats:[stat("Target",compactInr(t),"accent"),stat("Invested",inr(g.invested)),stat("Gain",inr(Math.max(0,t-g.invested)),"positive")],chart:{baseLabel:"Invested",valueLabel:"Corpus",points:g.points}}; } },
  { id: "rule-72-114", name: "Rule of 72 & 114", category: "Invest", description: "Estimate years to double (72) or triple (114) money.", fields: [slider("p","Amount",10000,10000000,10000,500000,"currency"),slider("r","Return (p.a.)",2,24,0.5,12,"percent")], compute: (v) => { const d=72/v.r,t=114/v.r;return{headline:{label:"Years to double",display:d.toFixed(1)+" yrs",raw:d},stats:[stat("Years to triple",t.toFixed(1)+" yrs","positive"),stat("Doubled value",inr(v.p*2),"accent"),stat("Tripled value",inr(v.p*3))]}; } },
  { id: "sukanya-samriddhi", name: "Sukanya Samriddhi (SSY)", category: "Save", description: "21-year tax-free maturity corpus for a girl child.", fields: [slider("y","Yearly deposit",1000,150000,1000,100000,"currency"),slider("r","Interest (p.a.)",7,9.5,0.1,8.2,"percent")], compute: (v) => { let b=0,inv=0,pts=[];for(let k=1;k<=21;k++){const d=k<=15?v.y:0;inv+=d;b=(b+d)*(1+v.r/100);pts.push({x:"Y"+k,base:Math.round(inv),value:Math.round(b)});}return{headline:{label:"Maturity at 21 yrs",display:inr(b),raw:b},stats:[stat("Total deposited",inr(inv)),stat("Tax-free interest",inr(b-inv),"positive"),stat("Deposit period","15 yrs","accent")],chart:{baseLabel:"Deposited",valueLabel:"SSY Corpus",points:pts}}; } },
  { id: "stock-average", name: "Stock Average Calculator", category: "Invest", description: "Weighted average buy price across two tranches.", fields: [slider("q1","Qty 1",1,10000,1,100,"number"),slider("p1","Price 1",1,20000,1,500,"currency"),slider("q2","Qty 2",1,10000,1,150,"number"),slider("p2","Price 2",1,20000,1,380,"currency")], compute: (v) => { const q=v.q1+v.q2,cost=v.q1*v.p1+v.q2*v.p2,avg=cost/q;return{headline:{label:"Average price",display:"₹"+avg.toFixed(2),raw:avg},stats:[stat("Total shares",String(q),"accent"),stat("Total cost",inr(cost)),stat("Price reduction","₹"+Math.max(0,v.p1-avg).toFixed(2),"positive")]}; } },
  { id: "stock-pnl", name: "Stock Profit & Loss", category: "Invest", description: "Net equity trade P&L after estimated charges.", fields: [slider("b","Buy price",1,20000,1,420,"currency"),slider("s","Sell price",1,20000,1,510,"currency"),slider("q","Quantity",1,10000,1,100,"number")], compute: (v) => { const g=(v.s-v.b)*v.q,ch=(v.b+v.s)*v.q*0.0012,net=g-ch;return{headline:{label:"Net P&L",display:inr(net),raw:net},stats:[stat("Gross P&L",inr(g),g>=0?"positive":"negative"),stat("Est. charges",inr(ch),"negative"),stat("Net ROI",pct((net/(v.b*v.q))*100),"accent")]}; } },
  { id: "stock-brokerage", name: "Stock Brokerage & Charges", category: "Invest", description: "Break down brokerage, STT, stamp duty & GST.", fields: [slider("b","Buy price",1,20000,1,1000,"currency"),slider("s","Sell price",1,20000,1,1050,"currency"),slider("q","Qty",1,10000,1,50,"number")], compute: (v) => { const t=(v.b+v.s)*v.q,stt=t*0.001,stmp=v.b*v.q*0.00015,ex=t*0.0000345,gst=ex*0.18,tot=stt+stmp+ex+gst;return{headline:{label:"Delivery charges",display:"₹"+tot.toFixed(2),raw:tot},stats:[stat("STT (0.1%)","₹"+stt.toFixed(2)),stat("Stamp + Exch + GST","₹"+(stmp+ex+gst).toFixed(2)),stat("Breakeven move","₹"+(tot/v.q).toFixed(2)+"/sh","accent")]}; } },
  { id: "dividend-income", name: "Dividend Income Calculator", category: "Invest", description: "Annual dividend payout, yield on cost & TDS.", fields: [slider("sh","Shares",1,50000,10,500,"number"),slider("bp","Buy price",10,10000,10,600,"currency"),slider("dps","Dividend/share",1,500,1,24,"currency")], compute: (v) => { const g=v.sh*v.dps,tds=g>5000?g*0.1:0,net=g-tds;return{headline:{label:"Annual gross dividend",display:inr(g),raw:g},stats:[stat("Net after 10% TDS",inr(net),"positive"),stat("Yield on cost",pct((g/(v.sh*v.bp))*100),"accent"),stat("Monthly avg",inr(net/12))]}; } },

  { id: "personal-loan", name: "Personal Loan EMI", category: "Borrow", description: "Monthly EMI and interest for personal loans.", fields: [slider("p","Loan",50000,4000000,25000,500000,"currency"),slider("r","Rate",9,24,0.25,13.5,"percent"),slider("y","Years",1,7,1,4,"years")], compute: (v) => { const r=v.r/1200,n=v.y*12,e=(v.p*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1),t=e*n;return{headline:{label:"Monthly EMI",display:inr(e),raw:e},stats:[stat("Total interest",inr(t-v.p),"negative"),stat("Total payable",inr(t)),stat("Principal %",pct((v.p/t)*100),"accent")]}; } },
  { id: "car-loan", name: "Car Loan EMI", category: "Borrow", description: "Auto loan EMI after down payment.", fields: [slider("pr","Car price",300000,10000000,50000,1200000,"currency"),slider("dn","Down payment",0,5000000,25000,250000,"currency"),slider("r","Rate",7,16,0.25,9.25,"percent"),slider("y","Years",1,7,1,5,"years")], compute: (v) => { const l=Math.max(0,v.pr-v.dn),r=v.r/1200,n=v.y*12,e=l===0?0:(l*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);return{headline:{label:"Monthly car EMI",display:inr(e),raw:e},stats:[stat("Loan amount",inr(l),"accent"),stat("Total interest",inr(Math.max(0,e*n-l)),"negative"),stat("Total outflow",inr(e*n+v.dn))]}; } },
  { id: "loan-prepayment", name: "Loan Prepayment", category: "Borrow", description: "Interest saved by extra monthly payment.", fields: [slider("p","Principal",500000,20000000,100000,4000000,"currency"),slider("r","Rate",6,15,0.25,8.75,"percent"),slider("y","Years",2,30,1,15,"years"),slider("ex","Extra/mo",1000,100000,1000,10000,"currency")], compute: (v) => { const r=v.r/1200,n=v.y*12,e=(v.p*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1),orig=e*n-v.p;let b=v.p,m=0,ni=0;while(b>1&&m<n){const im=b*r,pay=Math.min(b+im,e+v.ex);b-=pay-im;ni+=im;m++;}return{headline:{label:"Interest saved",display:inr(Math.max(0,orig-ni)),raw:orig-ni},stats:[stat("Tenure saved",monthsToText(Math.max(0,n-m)),"positive"),stat("New payoff",monthsToText(m),"accent"),stat("Total/mo",inr(e+v.ex))]}; } },
  { id: "loan-balance-transfer", name: "Balance Transfer", category: "Borrow", description: "Net savings from switching to a lower rate.", fields: [slider("p","Loan",500000,20000000,100000,3500000,"currency"),slider("r1","Old rate",7,15,0.1,9.5,"percent"),slider("r2","New rate",6.5,13,0.1,8.35,"percent"),slider("y","Years",2,25,1,15,"years"),slider("fee","Fee",0,100000,1000,15000,"currency")], compute: (v) => { const n=v.y*12,a=v.r1/1200,b=v.r2/1200,e1=(v.p*a*Math.pow(1+a,n))/(Math.pow(1+a,n)-1),e2=(v.p*b*Math.pow(1+b,n))/(Math.pow(1+b,n)-1),net=(e1-e2)*n-v.fee;return{headline:{label:"Net savings",display:inr(net),raw:net},stats:[stat("Monthly EMI drop",inr(e1-e2),"positive"),stat("New EMI",inr(e2),"accent"),stat("Switch fee",inr(v.fee))]}; } },
  { id: "debt-payoff", name: "Debt Payoff Planner", category: "Borrow", description: "Time to eliminate high-APR debt.", fields: [slider("d","Total debt",20000,3000000,10000,300000,"currency"),slider("r","APR %",8,42,0.5,18,"percent"),slider("b","Monthly budget",2000,200000,1000,15000,"currency")], compute: (v) => { const r=v.r/1200;if(v.b<=v.d*r)return{headline:{label:"Status",display:"Raise budget",raw:0},stats:[stat("Monthly interest",inr(v.d*r),"negative")]};let bal=v.d,m=0,ti=0;while(bal>0&&m<360){const im=bal*r,pay=Math.min(bal+im,v.b);bal-=pay-im;ti+=im;m++;}return{headline:{label:"Debt-free in",display:monthsToText(m),raw:m},stats:[stat("Total interest",inr(ti),"negative"),stat("Total paid",inr(v.d+ti)),stat("Interest %",pct((ti/v.d)*100),"accent")]}; } },
  { id: "gold-loan", name: "Gold Loan Calculator", category: "Borrow", description: "Eligible gold loan at 75% LTV.", fields: [slider("g","Gold weight (g)",5,1000,5,50,"number"),slider("r24","24K rate/10g",50000,120000,500,78000,"currency"),slider("ltv","LTV %",50,75,1,75,"percent")], compute: (v) => { const val=(v.g/10)*v.r24*0.916,el=val*(v.ltv/100);return{headline:{label:"Eligible loan (22K)",display:inr(el),raw:el},stats:[stat("Assessed value",inr(val),"accent"),stat("LTV cap",pct(v.ltv),"positive"),stat("22K rate/10g",inr(v.r24*0.916))]}; } },
  { id: "capital-gains", name: "Capital Gains Tax", category: "Tax & pay", description: "Equity LTCG (12.5% above ₹1.25L) & cess.", fields: [slider("b","Buy value",10000,20000000,10000,500000,"currency"),slider("s","Sell value",10000,30000000,10000,850000,"currency")], compute: (v) => { const g=Math.max(0,v.s-v.b),tx=Math.max(0,g-125000),tax=tx*0.125*1.04;return{headline:{label:"LTCG tax + cess",display:inr(tax),raw:tax},stats:[stat("Total gain",inr(g),"positive"),stat("Taxable (>₹1.25L)",inr(tx),"accent"),stat("Net proceeds",inr(v.s-tax))]}; } },
  { id: "crypto-tax", name: "Crypto / VDA Tax", category: "Tax & pay", description: "30% VDA tax (Sec 115BBH) & 1% TDS.", fields: [slider("b","Buy cost",1000,10000000,1000,200000,"currency"),slider("s","Sell value",1000,20000000,1000,320000,"currency")], compute: (v) => { const g=Math.max(0,v.s-v.b),tax=g*0.3*1.04;return{headline:{label:"30% VDA tax + cess",display:inr(tax),raw:tax},stats:[stat("Net gain",inr(g),"accent"),stat("1% TDS (Sec 194S)",inr(v.s*0.01),"negative"),stat("Post-tax profit",inr(g-tax),"positive")]}; } },
  { id: "salary-hike", name: "Salary Hike Calculator", category: "Tax & pay", description: "Revised CTC and monthly raise.", fields: [slider("c","Current CTC",300000,10000000,25000,1200000,"currency"),slider("h","Hike %",1,100,1,18,"percent")], compute: (v) => { const inc=v.c*(v.h/100);return{headline:{label:"Revised CTC",display:inr(v.c+inc),raw:v.c+inc},stats:[stat("Annual hike",inr(inc),"positive"),stat("Monthly hike",inr(inc/12),"accent"),stat("New gross/mo",inr((v.c+inc)/12))]}; } },
  { id: "job-offer", name: "Job Offer Comparison", category: "Tax & pay", description: "Compare guaranteed fixed pay across two offers.", fields: [slider("c1","Offer A CTC",400000,10000000,50000,1500000,"currency"),slider("v1","Offer A Var %",0,40,1,10,"percent"),slider("c2","Offer B CTC",400000,10000000,50000,1850000,"currency"),slider("v2","Offer B Var %",0,40,1,20,"percent")], compute: (v) => { const f1=v.c1*(1-v.v1/100),f2=v.c2*(1-v.v2/100);return{headline:{label:"Offer B vs A fixed/mo",display:inr((f2-f1)/12),raw:(f2-f1)/12},stats:[stat("Offer A fixed",inr(f1)),stat("Offer B fixed",inr(f2),"positive"),stat("Annual diff",inr(f2-f1),"accent")]}; } },

  { id: "ctc-in-hand", name: "CTC to In-Hand Salary", category: "Tax & pay", description: "Monthly take-home after EPF & New Regime tax.", fields: [slider("ctc","Annual CTC",300000,10000000,25000,1400000,"currency"),slider("bp","Basic %",35,60,1,45,"percent")], compute: (v) => { const bas=v.ctc*(v.bp/100),pf=bas*0.12,gr=Math.max(0,v.ctc-pf),tx=Math.max(0,gr-75000),tax=tx<=1200000?0:(tx-1200000)*0.15*1.04,ih=Math.max(0,gr-pf-tax-2400);return{headline:{label:"Monthly in-hand",display:inr(ih/12),raw:ih/12},stats:[stat("Annual take-home",inr(ih),"positive"),stat("Total PF (Emp+Empr)",inr(pf*2),"accent"),stat("Est. annual tax",inr(tax),"negative")]}; } },
  { id: "bonus", name: "Annual Bonus Calculator", category: "Tax & pay", description: "Gross bonus payout and post-tax net cash.", fields: [slider("b","Eligible salary",300000,10000000,25000,1200000,"currency"),slider("p","Bonus %",1,100,1,15,"percent"),slider("s","Tax slab %",0,39,1,31.2,"percent")], compute: (v) => { const gr=v.b*(v.p/100),tx=gr*(v.s/100);return{headline:{label:"Net post-tax bonus",display:inr(gr-tx),raw:gr-tx},stats:[stat("Gross bonus",inr(gr),"accent"),stat("Est. tax",inr(tx),"negative"),stat("Retention %",pct(100-v.s),"positive")]}; } },
  { id: "one-crore-goal", name: "₹1 Crore Goal Calculator", category: "Plan", description: "Monthly SIP needed to reach ₹1 Cr from current savings.", fields: [slider("ex","Current savings",0,5000000,25000,300000,"currency"),slider("r","Return %",6,20,0.5,12,"percent"),slider("y","Years",3,30,1,12,"years")], compute: (v) => { const r=v.r/1200,n=v.y*12,fv=v.ex*Math.pow(1+r,n),gap=Math.max(0,1e7-fv),sip=gap===0?0:(gap*r)/((Math.pow(1+r,n)-1)*(1+r));return{headline:{label:"Required monthly SIP",display:inr(sip),raw:sip},stats:[stat("Savings grow to",inr(fv),"positive"),stat("Gap to ₹1 Cr",inr(gap),"accent"),stat("Target","₹1,00,00,000")]}; } },
  { id: "financial-health", name: "Financial Health Score", category: "Plan", description: "Audit savings rate, EMI burden & emergency fund.", fields: [slider("inc","Monthly income",20000,1000000,5000,120000,"currency"),slider("emi","Monthly EMIs",0,500000,2000,30000,"currency"),slider("inv","Monthly SIP/save",0,500000,2000,30000,"currency"),slider("em","Emergency fund",0,5000000,25000,450000,"currency")], compute: (v) => { const sr=(v.inv/v.inc)*100,er=(v.emi/v.inc)*100,mo=v.em/Math.max(1,v.inc-v.inv),sc=Math.min(100,Math.round(Math.min(40,sr*1.5)+Math.max(0,30-er*0.75)+Math.min(30,mo*5)));return{headline:{label:"Health score",display:sc+" / 100",raw:sc},stats:[stat("Savings rate",pct(sr),sr>=20?"positive":"negative"),stat("EMI ratio",pct(er),er<=35?"positive":"negative"),stat("Emergency cover",mo.toFixed(1)+" mo","accent")]}; } },
  { id: "savings-goal", name: "Savings Goal Tracker", category: "Plan", description: "Monthly saving needed for a near-term goal.", fields: [slider("g","Target goal",50000,20000000,25000,1500000,"currency"),slider("s","Already saved",0,10000000,10000,250000,"currency"),slider("m","Months left",3,180,1,36,"number"),slider("r","Yield %",3,15,0.5,7.5,"percent")], compute: (v) => { const r=v.r/1200,fv=v.s*Math.pow(1+r,v.m),need=Math.max(0,v.g-fv),mo=need===0?0:(need*r)/(Math.pow(1+r,v.m)-1);return{headline:{label:"Monthly saving needed",display:inr(mo),raw:mo},stats:[stat("Funded %",pct((v.s/v.g)*100),"positive"),stat("Shortfall",inr(need),"accent"),stat("Timeline",monthsToText(v.m))]}; } },
  { id: "fire-engine", name: "FIRE Independence Engine", category: "Plan", description: "Calculate 25x–33x FIRE corpus and freedom age.", fields: [slider("age","Current age",20,55,1,32,"number"),slider("exp","Monthly expense",20000,500000,5000,75000,"currency"),slider("nw","Current corpus",0,50000000,100000,2500000,"currency"),slider("sip","Monthly invest",5000,500000,5000,60000,"currency")], compute: (v) => { let b=v.nw,y=0;while(y<45){if(b>=v.exp*12*Math.pow(1.06,y)*28.5)break;b=b*1.11+v.sip*12;y++;}const tgt=v.exp*12*Math.pow(1.06,y)*28.5;return{headline:{label:"Projected FIRE age",display:(v.age+y)+" yrs ("+y+"y)",raw:v.age+y},stats:[stat("FIRE target (28.5x)",compactInr(tgt),"accent"),stat("Projected corpus",compactInr(b),"positive"),stat("Inflation / Return","6% / 11%")]}; } },
  { id: "nps-vatsalya", name: "NPS Vatsalya Calculator", category: "Plan", description: "Long-term pension wealth built for a minor child.", fields: [slider("age","Child age",0,17,1,5,"number"),slider("y","Yearly deposit",1000,500000,1000,50000,"currency"),slider("r","Return %",7,14,0.5,10,"percent")], compute: (v) => { const y18=Math.max(1,18-v.age),rt=v.r/100;let b18=0;for(let k=0;k<y18;k++)b18=(b18+v.y)*(1+rt);const b60=b18*Math.pow(1+rt,42);return{headline:{label:"Corpus at age 18",display:inr(b18),raw:b18},stats:[stat("If held till age 60",compactInr(b60),"positive"),stat("Total deposited",inr(v.y*y18),"accent"),stat("Years to 18",y18+" yrs")]}; } },
  { id: "rent-vs-buy", name: "Rent vs Buy Calculator", category: "Plan", description: "Compare home loan EMI against monthly rent.", fields: [slider("pr","Home price",2000000,50000000,250000,9000000,"currency"),slider("rn","Monthly rent",8000,200000,1000,28000,"currency"),slider("r","Loan rate %",7,12,0.25,8.5,"percent")], compute: (v) => { const r=v.r/1200,emi=(v.pr*0.8*r*Math.pow(1+r,240))/(Math.pow(1+r,240)-1);return{headline:{label:"Monthly EMI vs rent",display:inr(emi)+" vs "+inr(v.rn),raw:emi},stats:[stat("15y home value (6%)",compactInr(v.pr*Math.pow(1.06,15)),"positive"),stat("20% down payment",inr(v.pr*0.2),"accent"),stat("EMI-to-rent ratio",(emi/v.rn).toFixed(1)+"x")]}; } },
  { id: "currency-converter", name: "INR Currency Converter", category: "Plan", description: "Convert INR to USD, EUR, GBP, AED or SGD.", fields: [slider("amt","Amount in INR",1000,10000000,1000,100000,"currency"),select("fx","Target currency",[{label:"USD ($84.50)",value:84.5},{label:"EUR (€91.20)",value:91.2},{label:"GBP (£107.40)",value:107.4},{label:"AED (23.00)",value:23}],84.5)], compute: (v) => { const out=v.amt/v.fx;return{headline:{label:"Converted amount",display:out.toFixed(2),raw:out},stats:[stat("INR input",inr(v.amt)),stat("Reference rate","₹"+v.fx.toFixed(2),"accent"),stat("100 units in INR",inr(v.fx*100),"positive")]}; } },
  { id: "gold-jewellery", name: "Gold Jewellery Estimator", category: "Save", description: "Final jewellery bill with making charges & 3% GST.", fields: [slider("g","Gold weight (g)",1,500,1,20,"number"),slider("r22","22K rate/10g",45000,115000,500,72500,"currency"),slider("mk","Making charges %",3,25,0.5,12,"percent")], compute: (v) => { const gv=(v.g/10)*v.r22,mk=gv*(v.mk/100),gst=(gv+mk)*0.03;return{headline:{label:"Final jewellery bill",display:inr(gv+mk+gst),raw:gv+mk+gst},stats:[stat("Gold value",inr(gv),"accent"),stat("Making charges",inr(mk)),stat("3% Gold GST",inr(gst),"negative")]}; } },
];

export const CALCULATORS_BY_ID = Object.fromEntries(
  CALCULATORS.map((c) => [c.id, c]),
) as Record<CalculatorId, CalculatorDef>;

export const CALCULATOR_CATEGORIES: CalculatorCategory[] = ['Invest', 'Save', 'Borrow', 'Plan', 'Tax & pay'];

/* -------------------------------------------------------------------------- */
/*                                  UI pieces                                 */
/* -------------------------------------------------------------------------- */

const clamp = (n: number, min: number, max: number): number => Math.min(max, Math.max(min, n));

const snapToStep = (n: number, field: SliderField): number => {
  const stepped = Math.round((n - field.min) / field.step) * field.step + field.min;
  return Number(clamp(stepped, field.min, field.max).toFixed(4));
};

const RANGE_THUMB =
  '[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-ink-950 [&::-webkit-slider-thumb]:bg-[#16A47B] [&::-webkit-slider-thumb]:shadow-glow ' +
  '[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-ink-950 [&::-moz-range-thumb]:bg-[#16A47B]';

interface SliderControlProps {
  field: SliderField;
  value: number;
  onChange: (value: number) => void;
}

function SliderControl({ field, value, onChange }: SliderControlProps) {
  const inputId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const fill = ((value - field.min) / (field.max - field.min)) * 100;

  const commit = () => {
    if (draft === null) return;
    const parsed = Number(draft.replace(/,/g, ''));
    if (draft.trim() !== '' && Number.isFinite(parsed)) onChange(snapToStep(parsed, field));
    setDraft(null);
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <label htmlFor={inputId} className="text-sm text-[#64748B]">
          {field.label}
        </label>
        <div className="flex items-center gap-1.5 rounded-lg border border-[#E6EAF0] bg-[#F5F7FB] px-2.5 py-1 focus-within:border-neon-400/70">
          {field.format === 'currency' && <span className="text-sm text-[#64748B]">₹</span>}
          <input
            inputMode="decimal"
            aria-label={`${field.label} value`}
            value={draft ?? String(value)}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
              if (e.key === 'Escape') setDraft(null);
            }}
            className="w-24 bg-transparent text-right text-sm font-medium text-[#101C35] outline-none"
          />
          {field.format === 'percent' && <span className="text-sm text-[#64748B]">%</span>}
          {field.format === 'years' && <span className="text-sm text-[#64748B]">yrs</span>}
        </div>
      </div>
      <input
        id={inputId}
        type="range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          background: `linear-gradient(to right, #34D399 ${fill}%, rgba(255,255,255,0.12) ${fill}%)`,
        }}
        className={`h-1.5 w-full cursor-pointer appearance-none rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-400 ${RANGE_THUMB}`}
      />
      <div className="mt-2 flex justify-between text-xs text-slate-500">
        <span>{formatValue(field.min, field.format)}</span>
        <span>{formatValue(field.max, field.format)}</span>
      </div>
    </div>
  );
}

interface SelectControlProps {
  field: SelectField;
  value: number;
  onChange: (value: number) => void;
}

function SelectControl({ field, value, onChange }: SelectControlProps) {
  return (
    <div>
      <p className="mb-3 text-sm text-[#64748B]" id={`${field.id}-label`}>
        {field.label}
      </p>
      <div role="radiogroup" aria-labelledby={`${field.id}-label`} className="flex flex-wrap gap-2">
        {field.options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.label}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(option.value)}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-400 ${
                active
                  ? 'border-neon-400/70 bg-[#246BFD] text-white/20 text-neon-200 shadow-glow'
                  : 'border-[#E6EAF0] bg-[#F5F7FB]/50 text-[#64748B] hover:border-white/25'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const TONE_CLASS: Record<'default' | 'positive' | 'negative' | 'accent', string> = {
  default: 'text-[#101C35]',
  positive: 'text-[#16A47B]',
  negative: 'text-rose-600',
  accent: 'text-[#246BFD]',
};

function GrowthChart({ chart }: { chart: NonNullable<Result['chart']> }) {
  const uid = useId().replace(/:/g, '');
  return (
    <div style={{ width: "100%", height: 270 }} className="min-h-[270px] w-full">
            <ResponsiveContainer width="100%" height={270}>
        <AreaChart data={chart.points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={`${uid}-value`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34D399" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
            </linearGradient>
            <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="x" tick={{ fill: '#94A3B8', fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={16} />
          <YAxis
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={48}
            tickFormatter={(n: number) => axisInr(n)}
          />
          <Tooltip
            formatter={(value) => inr(Number(value))}
            contentStyle={{
              background: 'rgba(11,15,25,0.92)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12,
              color: '#fff',
            }}
            labelStyle={{ color: '#94A3B8' }}
          />
          <Area
            type="monotone"
            dataKey="base"
            name={chart.baseLabel}
            stroke="#94A3B8"
            strokeWidth={1.5}
            fill={`url(#${uid}-base)`}
          />
          <Area
            type="monotone"
            dataKey="value"
            name={chart.valueLabel}
            stroke="#34D399"
            strokeWidth={2.5}
            fill={`url(#${uid}-value)`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function SplitBar({ parts }: { parts: SplitPart[] }) {
  const total = parts.reduce((sum, p) => sum + Math.max(0, p.value), 0);
  if (total <= 0) return null;
  return (
    <div>
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#F5F7FB]">
        {parts.map((p) => (
          <div
            key={p.label}
            className={`${p.className} transition-[width] duration-300`}
            style={{ width: `${(Math.max(0, p.value) / total) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#64748B]">
        {parts.map((p) => (
          <span key={p.label} className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${p.className}`} />
            {p.label} · {pct((Math.max(0, p.value) / total) * 100, 1)}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Main component                              */
/* -------------------------------------------------------------------------- */

function CalculatorBody({ def }: { def: CalculatorDef }) {
  const initialValues = useMemo<Values>(
    () => Object.fromEntries(def.fields.map((f) => [f.id, f.initial])),
    [def],
  );
  const [values, setValues] = useState<Values>(initialValues);
  const result = useMemo(() => def.compute(values), [def, values]);

  const setField = (id: string, value: number) => setValues((prev) => ({ ...prev, [id]: value }));

  return (
    <section aria-labelledby="calculator-title" className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-neon-300">{def.category}</p>
          <h2 id="calculator-title" className="mt-1 text-2xl font-semibold tracking-tight text-[#101C35] sm:text-3xl">
            {def.name}
          </h2>
          <p className="mt-1 max-w-xl text-sm text-[#64748B]">{def.description}</p>
        </div>
        <button
          type="button"
          onClick={() => setValues(initialValues)}
          className="rounded-lg border border-[#E6EAF0] px-3 py-1.5 text-sm text-[#64748B] transition-colors hover:border-white/25 hover:text-[#101C35] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-400"
        >
          Reset inputs
        </button>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-[#E6EAF0] bg-white shadow-card space-y-7 p-6 lg:col-span-2">
          {def.fields.map((field) =>
            field.kind === 'slider' ? (
              <SliderControl
                key={field.id}
                field={field}
                value={values[field.id]}
                onChange={(v) => setField(field.id, v)}
              />
            ) : (
              <SelectControl
                key={field.id}
                field={field}
                value={values[field.id]}
                onChange={(v) => setField(field.id, v)}
              />
            ),
          )}
        </div>

        <div className="space-y-6 lg:col-span-3">
          <div className="rounded-2xl border border-[#E6EAF0] bg-white shadow-card relative overflow-hidden p-6 shadow-glow-lg" aria-live="polite">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#246BFD]/10 blur-3xl" />
            <p className="text-sm text-[#64748B]">{result.headline.label}</p>
            <p className="mt-2 break-words text-4xl font-extrabold tracking-tight text-[#101C35] sm:text-5xl tabular-nums">
              {result.headline.display}
            </p>
            {result.headline.raw !== undefined && Math.abs(result.headline.raw) >= 1e5 && (
              <p className="mt-1 text-sm text-[#64748B]">about {compactInr(result.headline.raw)}</p>
            )}

            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              {result.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-3">
                  <dt className="text-xs text-[#64748B]">{s.label}</dt>
                  <dd className={`mt-1 break-words text-base font-semibold ${TONE_CLASS[s.tone ?? 'default']}`}>
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            {result.split && (
              <div className="mt-6">
                <SplitBar parts={result.split} />
              </div>
            )}
          </div>

          <SmartInteractiveCharts def={def} result={result} />

          <p className="px-1 text-xs leading-relaxed text-slate-500">
            {result.note ? `${result.note} ` : ''}
            Results are estimates for planning, not financial advice.
          </p>
        </div>
      </div>
    </section>
  );
}


/* -------------------------------------------------------------------------- */
/*              Interactive Donut, Pie, Bar & Share/PDF Engine                */
/* -------------------------------------------------------------------------- */

const CHART_COLORS = ["#246BFD", "#16A47B", "#101C35", "#f59e0b", "#6366f1", "#ec4899"];

function parseNumericStat(val: string): number | null {
if (!val || /%|yrs|year|month|slab|limit|exempt|regime|score/i.test(val) && !/₹/.test(val)) return null;
const cleaned = val.replace(/[₹,\s]/g, "");
const crMatch = cleaned.match(/^(-?[\d.]+)Cr$/i);
if (crMatch) return Math.abs(parseFloat(crMatch[1])) * 1e7;
const lMatch = cleaned.match(/^(-?[\d.]+)L$/i);
if (lMatch) return Math.abs(parseFloat(lMatch[1])) * 1e5;
const num = parseFloat(cleaned.replace(/[^0-9.-]/g, ""));
return Number.isFinite(num) && num > 0 ? Math.abs(num) : null;
}

function getBreakdownItems(result: Result): { name: string; value: number }[] {
if (result.split && result.split.length >= 2) {
  return result.split
    .filter((p) => p.value > 0)
    .map((p) => ({ name: p.label, value: Math.round(p.value) }));
}
const items: { name: string; value: number }[] = [];
for (const s of result.stats) {
  const n = parseNumericStat(s.value);
  if (n !== null && n > 0 && !/total|maturity|corpus|future|final|target/i.test(s.label)) {
    items.push({ name: s.label, value: Math.round(n) });
  }
}
if (items.length >= 2) return items;
if (result.chart && result.chart.points.length > 0) {
  const last = result.chart.points[result.chart.points.length - 1];
  const gain = Math.max(0, last.value - last.base);
  if (last.base > 0 && gain > 0) {
    return [
      { name: result.chart.baseLabel, value: Math.round(last.base) },
      { name: result.chart.valueLabel.replace(/Corpus|Value/i, "Returns").trim() || "Returns", value: Math.round(gain) },
    ];
  }
}
return [];
}

function getDefaultChartMode(def: CalculatorDef, hasSeries: boolean, hasBreakdown: boolean): "donut" | "pie" | "bar" | "area" {
if (def.category === "Borrow") return hasBreakdown ? "donut" : hasSeries ? "bar" : "donut";
if (def.category === "Tax & pay") return hasBreakdown ? "pie" : "bar";
if (def.category === "Plan") return hasSeries ? "bar" : "donut";
if (hasSeries) return "area";
return hasBreakdown ? "donut" : "bar";
}

function SmartInteractiveCharts({ def, result }: { def: CalculatorDef; result: Result }) {
const breakdown = useMemo(() => getBreakdownItems(result), [result]);
const hasSeries = Boolean(result.chart && result.chart.points.length > 0);
const hasBreakdown = breakdown.length >= 2;

const defaultMode = useMemo(
  () => getDefaultChartMode(def, hasSeries, hasBreakdown),
  [def, hasSeries, hasBreakdown]
);
const [mode, setMode] = useState<"donut" | "pie" | "bar" | "area">(defaultMode);

if (!hasSeries && !hasBreakdown) return null;

const barSeriesData = hasSeries
  ? result.chart!.points.map((pt) => ({
      name: pt.x,
      [result.chart!.baseLabel]: Math.round(pt.base),
      [result.chart!.valueLabel]: Math.round(pt.value),
    }))
  : breakdown;

return (
  <div className="rounded-2xl border border-[#E6EAF0] bg-white shadow-card p-6">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="text-sm font-semibold text-[#101C35]">Interactive Visual Breakdown</h3>
        <p className="text-xs text-[#64748B]">Switch between Donut, Pie, Bar, and Growth views</p>
      </div>
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-1">
        {hasBreakdown && (
          <button
            type="button"
            onClick={() => setMode("donut")}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              mode === "donut" ? "bg-[#246BFD] text-white text-slate-950 font-semibold" : "text-[#64748B] hover:text-[#101C35]"
            }`}
          >
            Donut
          </button>
        )}
        {hasBreakdown && (
          <button
            type="button"
            onClick={() => setMode("pie")}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              mode === "pie" ? "bg-[#246BFD] text-white text-slate-950 font-semibold" : "text-[#64748B] hover:text-[#101C35]"
            }`}
          >
            Pie
          </button>
        )}
        <button
          type="button"
          onClick={() => setMode("bar")}
          className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
            mode === "bar" ? "bg-[#246BFD] text-white text-slate-950 font-semibold" : "text-[#64748B] hover:text-[#101C35]"
          }`}
        >
          Bar Graph
        </button>
        {hasSeries && (
          <button
            type="button"
            onClick={() => setMode("area")}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              mode === "area" ? "bg-[#246BFD] text-white text-slate-950 font-semibold" : "text-[#64748B] hover:text-[#101C35]"
            }`}
          >
            Growth Curve
          </button>
        )}
      </div>
    </div>

    {(mode === "donut" || mode === "pie") && hasBreakdown && (
      <div className="grid items-center gap-4 md:grid-cols-2">
        <div style={{ width: "100%", height: 270 }} className="min-h-[270px] w-full">
            <ResponsiveContainer width="100%" height={270}>
            <PieChart>
              <Pie
                data={breakdown}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={mode === "donut" ? 58 : 0}
                outerRadius={92}
                paddingAngle={mode === "donut" ? 3 : 1}
              >
                {breakdown.map((entry, idx) => (
                  <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number) => inr(v)}
                contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#E6EAF0", borderRadius: "12px", color: "#101C35" }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", color: "#17243B" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2.5">
          {breakdown.map((item, idx) => {
            const total = breakdown.reduce((acc, b) => acc + b.value, 0) || 1;
            const pct = ((item.value / total) * 100).toFixed(1);
            return (
              <div key={item.name} className="flex items-center justify-between rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                  />
                  <span className="text-xs font-medium text-[#64748B]">{item.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-[#101C35]">{inr(item.value)}</div>
                  <div className="text-[11px] text-[#64748B]">{pct}%</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )}

    {mode === "bar" && (
      <div style={{ width: "100%", height: 270 }} className="min-h-[270px] w-full">
            <ResponsiveContainer width="100%" height={270}>
          {hasSeries ? (
            <BarChart data={barSeriesData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6EAF0" />
              <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} />
              <YAxis tickFormatter={axisInr} tick={{ fill: "#94a3b8", fontSize: 11 }} width={56} />
              <Tooltip
                formatter={(v: number) => inr(v)}
                contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#E6EAF0", borderRadius: "12px", color: "#101C35" }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey={result.chart!.baseLabel} fill="#64748b" radius={[4, 4, 0, 0]} />
              <Bar dataKey={result.chart!.valueLabel} fill="#38bdf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <BarChart data={breakdown} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6EAF0" />
              <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} />
              <YAxis tickFormatter={axisInr} tick={{ fill: "#94a3b8", fontSize: 11 }} width={56} />
              <Tooltip
                formatter={(v: number) => inr(v)}
                contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#E6EAF0", borderRadius: "12px", color: "#101C35" }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {breakdown.map((entry, idx) => (
                  <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    )}

    {mode === "area" && hasSeries && <GrowthChart chart={result.chart!} />}
  </div>
);
}

function ShareAndExportBar({ def, values, result }: { def: CalculatorDef; values: Values; result: Result }) {
const [copied, setCopied] = useState(false);

const buildSummaryText = () => {
  const inputLines = def.fields.map((f) => {
    const val = values[f.id];
    if (f.kind === "select") {
      const opt = f.options.find((o) => o.value === val);
      return `• ${f.label}: ${opt ? opt.label : val}`;
    }
    if (f.format === "currency") return `• ${f.label}: ${inr(val)}`;
    if (f.format === "percent") return `• ${f.label}: ${val}%`;
    if (f.format === "years") return `• ${f.label}: ${val} yrs`;
    return `• ${f.label}: ${val}`;
  });

  const statLines = result.stats.map((s) => `• ${s.label}: ${s.value}`);
  return [
    `📊 *${def.name} — Nexzy Money*`,
    ``,
    `*${result.headline.label}:* ${result.headline.display}`,
    ``,
    `*Key Breakdown:*`,
    ...statLines,
    ``,
    `*Inputs Used:*`,
    ...inputLines,
    ``,
    `Calculated on https://nexzy.online`,
  ].join("\n");
};

const handleWhatsApp = () => {
  const text = encodeURIComponent(buildSummaryText());
  window.open(`https://wa.me{text}`, "_blank", "noopener,noreferrer");
};

const handleEmail = () => {
  const subject = encodeURIComponent(`${def.name} Report – ${result.headline.display} | Nexzy Money`);
  const body = encodeURIComponent(buildSummaryText().replace(/\*/g, ""));
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
};

const handleDownloadPdf = () => {
  const win = window.open("", "_blank", "width=850,height=700");
  if (!win) {
    window.print();
    return;
  }
  const inputsHtml = def.fields
    .map((f) => {
      const val = values[f.id];
      let formatted = String(val);
      if (f.kind === "select") {
        const opt = f.options.find((o) => o.value === val);
        formatted = opt ? opt.label : String(val);
      } else if (f.format === "currency") formatted = inr(val);
      else if (f.format === "percent") formatted = `${val}%`;
      else if (f.format === "years") formatted = `${val} yrs`;
      return `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#475569;">${f.label}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:600;text-align:right;">${formatted}</td></tr>`;
    })
    .join("");

  const statsHtml = result.stats
    .map(
      (s) =>
        `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;">
          <div style="font-size:12px;color:#64748b;">${s.label}</div>
          <div style="font-size:18px;font-weight:700;color:#0f172a;margin-top:4px;">${s.value}</div>
        </div>`
    )
    .join("");

  win.document.write(`<!doctype html>
<html>
<head>
<title>${def.name} Report - Nexzy Money</title>
</head>
<body style="font-family:system-ui,-apple-system,sans-serif;color:#0f172a;padding:36px;max-width:760px;margin:0 auto;">
<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1d4ed8;padding-bottom:16px;">
  <div>
    <div style="font-size:12px;font-weight:700;color:#1d4ed8;letter-spacing:0.08em;">NEXZY MONEY • FINANCIAL REPORT</div>
    <h1 style="margin:4px 0 0;font-size:26px;">${def.name}</h1>
  </div>
  <div style="text-align:right;font-size:12px;color:#64748b;">
    <div>Generated: ${new Date().toLocaleDateString("en-IN")}</div>
    <div>nexzy.online</div>
  </div>
</div>

<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:22px;margin-top:24px;">
  <div style="font-size:13px;color:#1e40af;font-weight:600;">${result.headline.label}</div>
  <div style="font-size:36px;font-weight:800;color:#0f172a;margin-top:4px;">${result.headline.display}</div>
</div>

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:20px;">
  ${statsHtml}
</div>

<h3 style="margin-top:28px;font-size:15px;color:#334155;">Inputs Summary</h3>
<table style="width:100%;border-collapse:collapse;font-size:14px;">
  ${inputsHtml}
</table>

<p style="margin-top:28px;font-size:11px;color:#64748b;line-height:1.6;">
  ${result.note ? result.note + " " : ""}Disclaimer: Estimates generated on Nexzy Money are for educational and planning purposes only and do not constitute certified financial or tax advice.
</p>
<script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
  win.document.close();
};

const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(buildSummaryText().replace(/\*/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  } catch {}
};

return (
  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E6EAF0] pt-4">
    <span className="mr-1 text-xs font-medium text-[#64748B]">Share / Export:</span>
    <button
      type="button"
      onClick={handleWhatsApp}
      className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A47B]/10 px-3 py-1.5 text-xs font-semibold text-[#16A47B] border border-[#16A47B]/30 hover:bg-emerald-500/30 transition"
    >
      WhatsApp
    </button>
    <button
      type="button"
      onClick={handleEmail}
      className="inline-flex items-center gap-1.5 rounded-lg bg-[#246BFD]/10 px-3 py-1.5 text-xs font-semibold text-[#246BFD] border border-[#246BFD]/30 hover:bg-sky-500/30 transition"
    >
      Email
    </button>
    <button
      type="button"
      onClick={handleDownloadPdf}
      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-[#101C35] border border-amber-500/30 hover:bg-amber-500/30 transition"
    >
      PDF Report
    </button>
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F7FB] px-3 py-1.5 text-xs font-medium text-[#17243B] hover:bg-slate-200/70 transition"
    >
      {copied ? "Copied!" : "Copy Summary"}
    </button>
  </div>
);
}

interface CalculatorWrapperProps {
  activeId: CalculatorId;
}

export default function CalculatorWrapper({ activeId }: CalculatorWrapperProps) {
  const def = CALCULATORS_BY_ID[activeId];
  // Keyed so each calculator starts from its own defaults when switched.
  return <CalculatorBody key={def.id} def={def} />;
}

import Link from 'next/link';

export interface CalculatorCardProps {
  href: string;
  title: string;
  description: string;
  icon: string;
}

export function CalculatorCard({ href, title, description, icon }: CalculatorCardProps) {
  return (
    <Link
      href={href}
      className="card p-6 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between group"
    >
      <div>
        <div className="text-3xl">{icon}</div>
        <h3 className="text-xl font-bold mt-4 group-hover:text-blue-700 transition">
          {title}
        </h3>
        <p className="text-slate-600 text-sm mt-2 leading-6">{description}</p>
      </div>
      <div className="text-blue-700 text-sm font-bold mt-5">
        Calculate now →
      </div>
    </Link>
  );
}
