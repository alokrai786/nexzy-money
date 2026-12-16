import type { CalculatorId } from "@/components/CalculatorCard";

export type FintechCategorySlug =
  | "genz-finance"
  | "loans-emi"
  | "sip-mutual-funds"
  | "tax-salary"
  | "retirement-insurance"
  | "business-gst";

export interface DirectoryTool {
  id: string;
  calculatorId?: CalculatorId;
  name: string;
  categorySlug: FintechCategorySlug;
  categoryName: string;
  purpose: string;
  keywords: string[];
  href: string;
}

export interface CategoryMeta {
  slug: FintechCategorySlug;
  name: string;
  shortDescription: string;
  count: number;
  accent: string;
}

export const FINTECH_CATEGORIES: CategoryMeta[] = [
  {
    slug: "genz-finance",
    name: "GenZ Finance",
    shortDescription: "First ₹1 Crore goals, wealth doubling rules, rent vs buy, forex, and offline saved plans.",
    count: 8,
    accent: "#246BFD",
  },
  {
    slug: "loans-emi",
    name: "Loans & EMI",
    shortDescription: "Home, car, personal, and gold loan EMIs, prepayment savings, balance transfer, and EMI reminders.",
    count: 8,
    accent: "#101C35",
  },
  {
    slug: "sip-mutual-funds",
    name: "SIP & Mutual Funds",
    shortDescription: "Monthly SIP, annual step-up SIP, SWP cash flow, lumpsum, CAGR, FD, RD, and equity returns.",
    count: 10,
    accent: "#16A47B",
  },
  {
    slug: "tax-salary",
    name: "Tax & Salary",
    shortDescription: "Old vs New income tax regime, HRA exemption, CTC to in-hand salary, job offers, and capital gains.",
    count: 9,
    accent: "#246BFD",
  },
  {
    slug: "retirement-insurance",
    name: "Retirement & Insurance",
    shortDescription: "Inflation-adjusted retirement corpus, FIRE independence, NPS, NPS Vatsalya, EPF, PPF, and Sukanya.",
    count: 7,
    accent: "#16A47B",
  },
  {
    slug: "business-gst",
    name: "Business & GST",
    shortDescription: "CBIC GST inclusive/exclusive splits, gold jewellery billing, and equity brokerage charges.",
    count: 3,
    accent: "#101C35",
  },
];

export const DIRECTORY_TOOLS: DirectoryTool[] = [
  // 1. GenZ Finance (8)
  { id: "one-crore-goal", calculatorId: "one-crore-goal", name: "₹1 Crore Goal Calculator", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Find the monthly SIP required to reach your first ₹1 Crore.", keywords: ["1 crore", "reverse sip", "target", "genz"], href: "/1-crore-calculator" },
  { id: "crorepati-sip", calculatorId: "crorepati-sip", name: "Crorepati SIP Planner", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Plan monthly SIP milestones from ₹1 Crore up to ₹10 Crore.", keywords: ["crorepati", "wealth", "milestone", "sip"], href: "/crorepati-sip-calculator" },
  { id: "savings-goal", calculatorId: "savings-goal", name: "Savings Goal Tracker", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Calculate monthly savings needed for travel, gadgets, or emergency funds.", keywords: ["savings", "target", "goal", "emergency"], href: "/savings-goal-calculator" },
  { id: "financial-health", calculatorId: "financial-health", name: "Financial Health Score", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Evaluate savings rate, debt ratio, and emergency fund readiness.", keywords: ["score", "diagnostic", "health", "budget"], href: "/financial-health" },
  { id: "rule-72-114", calculatorId: "rule-72-114", name: "Rule of 72 & 114", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Estimate how many years it takes to double or triple your money.", keywords: ["double money", "triple", "72", "114"], href: "/rule-72-114-calculator" },
  { id: "currency-converter", calculatorId: "currency-converter", name: "INR Currency Converter", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Convert Indian Rupees (₹) across USD, EUR, GBP, AED, and JPY.", keywords: ["forex", "usd", "inr", "exchange"], href: "/currency-converter" },
  { id: "rent-vs-buy", calculatorId: "rent-vs-buy", name: "Rent vs Buy Home", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Compare long-term net worth of renting plus SIP versus buying a house.", keywords: ["rent", "buy", "house", "property"], href: "/rent-vs-buy-calculator" },
  { id: "saved-plans", name: "Saved Plans Workspace", categorySlug: "genz-finance", categoryName: "GenZ Finance", purpose: "Bookmark and track progress toward personal financial milestones offline.", keywords: ["saved", "plans", "bookmarks", "goals"], href: "/saved-plans" },

  // 2. Loans & EMI (8)
  { id: "home-loan", calculatorId: "home-loan", name: "Home Loan EMI Calculator", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "Calculate monthly EMI, total interest, and principal split for housing loans.", keywords: ["home loan", "housing", "emi", "mortgage"], href: "/home-loan-emi-calculator" },
  { id: "personal-loan", calculatorId: "personal-loan", name: "Personal Loan EMI", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "Estimate monthly installment and total interest cost on personal loans.", keywords: ["personal loan", "unsecured", "emi"], href: "/personal-loan-emi-calculator" },
  { id: "car-loan", calculatorId: "car-loan", name: "Car Loan EMI Calculator", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "Calculate auto loan EMI and interest burden across 1 to 7 year tenures.", keywords: ["car", "vehicle", "auto loan", "emi"], href: "/car-loan-emi-calculator" },
  { id: "loan-prepayment", calculatorId: "loan-prepayment", name: "Loan Prepayment Saver", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "See how extra principal payments cut loan tenure and interest outgo.", keywords: ["prepayment", "foreclosure", "save interest"], href: "/loan-prepayment-calculator" },
  { id: "loan-balance-transfer", calculatorId: "loan-balance-transfer", name: "Loan Balance Transfer", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "Compare refinancing your existing loan to a lower bank interest rate.", keywords: ["refinance", "switch", "balance transfer"], href: "/loan-balance-transfer-calculator" },
  { id: "debt-payoff", calculatorId: "debt-payoff", name: "Debt Payoff Planner", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "Accelerate credit card and loan payoff timelines with extra monthly payments.", keywords: ["debt free", "credit card", "snowball", "avalanche"], href: "/debt-payoff-calculator" },
  { id: "gold-loan", calculatorId: "gold-loan", name: "Gold Loan EMI & LTV", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "Estimate eligible gold loan amount under RBI LTV norms and interest cost.", keywords: ["gold loan", "ltv", "pledge", "jewellery"], href: "/gold-loan-calculator" },
  { id: "emi-reminder", name: "EMI & SIP Reminder", categorySlug: "loans-emi", categoryName: "Loans & EMI", purpose: "Schedule monthly EMI and SIP due dates and export .ics calendar alerts.", keywords: ["reminder", "due date", "calendar", "schedule"], href: "/emi-reminder" },

  // 3. SIP & Mutual Funds (10)
  { id: "sip", calculatorId: "sip", name: "SIP Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Project mutual fund corpus and wealth gain from disciplined monthly SIPs.", keywords: ["sip", "mutual fund", "monthly investment"], href: "/sip-calculator" },
  { id: "step-up-sip", calculatorId: "step-up-sip", name: "Step-Up SIP Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Model annual percentage increases in your monthly SIP as income grows.", keywords: ["step up", "top up", "increasing sip"], href: "/step-up-sip-calculator" },
  { id: "swp", calculatorId: "swp", name: "SWP Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Estimate regular monthly withdrawals and remaining mutual fund balance.", keywords: ["swp", "systematic withdrawal", "monthly income"], href: "/swp-calculator" },
  { id: "lumpsum", calculatorId: "lumpsum", name: "Lumpsum Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Calculate future maturity value of a one-time mutual fund investment.", keywords: ["lumpsum", "one time", "compound"], href: "/lumpsum-calculator" },
  { id: "cagr", calculatorId: "cagr", name: "CAGR Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Measure annualized compound growth rate between initial and final value.", keywords: ["cagr", "annualized return", "growth rate"], href: "/cagr-calculator" },
  { id: "fd", calculatorId: "fd", name: "Fixed Deposit (FD) Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Compute bank FD maturity value and interest with quarterly compounding.", keywords: ["fd", "fixed deposit", "bank interest"], href: "/fd-calculator" },
  { id: "rd", calculatorId: "rd", name: "Recurring Deposit (RD) Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Calculate post office and bank RD maturity amount from monthly savings.", keywords: ["rd", "recurring deposit", "safe savings"], href: "/rd-calculator" },
  { id: "stock-average", calculatorId: "stock-average", name: "Stock Average Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Find your blended average buy price across multiple share purchases.", keywords: ["stock average", "averaging down", "shares"], href: "/stock-average-calculator" },
  { id: "stock-pnl", calculatorId: "stock-pnl", name: "Stock Profit & Loss (P&L)", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Calculate net equity profit, loss, and percentage return on trades.", keywords: ["stock pnl", "profit", "loss", "equity"], href: "/stock-pnl-calculator" },
  { id: "dividend-income", calculatorId: "dividend-income", name: "Dividend Yield Calculator", categorySlug: "sip-mutual-funds", categoryName: "SIP & Mutual Funds", purpose: "Estimate annual passive dividend cash flow and portfolio yield.", keywords: ["dividend", "yield", "passive income"], href: "/dividend-income-calculator" },

  // 4. Tax & Salary (9)
  { id: "income-tax", calculatorId: "income-tax", name: "Income Tax Calculator (FY 2026-27)", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Compare Old vs New tax regimes with standard deduction and rebates.", keywords: ["income tax", "old vs new", "slab", "80c"], href: "/income-tax-calculator" },
  { id: "hra", calculatorId: "hra", name: "HRA Exemption Calculator", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Compute Section 10(13A) tax-exempt HRA for metro and non-metro cities.", keywords: ["hra", "house rent", "exemption", "10(13a)"], href: "/hra-calculator" },
  { id: "capital-gains", calculatorId: "capital-gains", name: "Capital Gains Tax Calculator", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Estimate STCG and LTCG tax liability on equity and mutual fund gains.", keywords: ["ltcg", "stcg", "capital gains", "tax"], href: "/capital-gains-tax-calculator" },
  { id: "crypto-tax", calculatorId: "crypto-tax", name: "Crypto / VDA Tax Calculator", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Calculate flat 30% VDA tax and 1% TDS on crypto transactions in India.", keywords: ["crypto", "vda", "30% tax", "tds"], href: "/crypto-tax-calculator" },
  { id: "ctc-in-hand", calculatorId: "ctc-in-hand", name: "CTC to In-Hand Salary", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Break down annual CTC into monthly take-home pay, PF, and tax.", keywords: ["ctc", "in hand", "take home", "salary"], href: "/salary-calculator" },
  { id: "salary-hike", calculatorId: "salary-hike", name: "Salary Hike Calculator", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Calculate revised CTC, percentage increment, and net monthly raise.", keywords: ["hike", "increment", "appraisal", "raise"], href: "/salary-hike-calculator" },
  { id: "job-offer", calculatorId: "job-offer", name: "Job Offer Comparison", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Compare fixed pay, variable bonus, PF, and perks across two offers.", keywords: ["job offer", "compare ctc", "switch"], href: "/job-offer-comparison" },
  { id: "gratuity", calculatorId: "gratuity", name: "Gratuity Calculator", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Calculate statutory gratuity payout based on Basic + DA and tenure.", keywords: ["gratuity", "5 years", "payout"], href: "/gratuity-calculator" },
  { id: "bonus", calculatorId: "bonus", name: "Annual Bonus Tax Calculator", categorySlug: "tax-salary", categoryName: "Tax & Salary", purpose: "Estimate post-tax take-home amount from your performance bonus.", keywords: ["bonus", "variable pay", "tax"], href: "/bonus-tax-calculator" },

  // 5. Retirement & Insurance (7)
  { id: "retirement", calculatorId: "retirement", name: "Retirement Corpus Planner", categorySlug: "retirement-insurance", categoryName: "Retirement & Insurance", purpose: "Estimate inflation-adjusted retirement corpus and monthly SIP required.", keywords: ["retirement", "corpus", "inflation", "pension"], href: "/retirement-calculator" },
  { id: "fire-engine", calculatorId: "fire-engine", name: "FIRE Independence Engine", categorySlug: "retirement-insurance", categoryName: "Retirement & Insurance", purpose: "Calculate Lean, Standard, and Fat FIRE targets for early retirement.", keywords: ["fire", "early retirement", "financial independence"], href: "/fire-calculator" },
  { id: "nps", calculatorId: "nps", name: "NPS Calculator", categorySlug: "retirement-insurance", categoryName: "Retirement & Insurance", purpose: "Project National Pension System maturity corpus and monthly annuity.", keywords: ["nps", "national pension", "annuity"], href: "/nps-calculator" },
  { id: "nps-vatsalya", calculatorId: "nps-vatsalya", name: "NPS Vatsalya Calculator", categorySlug: "retirement-insurance", categoryName: "Retirement & Insurance", purpose: "Project long-term retirement wealth built for a minor child.", keywords: ["nps vatsalya", "child pension", "minor"], href: "/nps-vatsalya-calculator" },
  { id: "epf", calculatorId: "epf", name: "EPF Maturity Calculator", categorySlug: "retirement-insurance", categoryName: "Retirement & Insurance", purpose: "Estimate Employee Provident Fund corpus with employer share and interest.", keywords: ["epf", "pf", "provident fund"], href: "/epf-calculator" },
  { id: "ppf", calculatorId: "ppf", name: "PPF Calculator", categorySlug: "retirement-insurance", categoryName: "Retirement & Insurance", purpose: "Calculate 15-year tax-free Public Provident Fund maturity balance.", keywords: ["ppf", "public provident fund", "eee"], href: "/ppf-calculator" },
  { id: "sukanya-samriddhi", calculatorId: "sukanya-samriddhi", name: "Sukanya Samriddhi (SSY)", categorySlug: "retirement-insurance", categoryName: "Retirement & Insurance", purpose: "Calculate 21-year sovereign tax-free maturity corpus for a girl child.", keywords: ["sukanya", "ssy", "girl child", "daughter"], href: "/sukanya-samriddhi-calculator" },

  // 6. Business & GST (3)
  { id: "gst", calculatorId: "gst", name: "GST Calculator (CGST/SGST/IGST)", categorySlug: "business-gst", categoryName: "Business & GST", purpose: "Add or remove 5%, 12%, 18%, or 28% GST with instant tax splits.", keywords: ["gst", "cgst", "sgst", "igst", "invoice"], href: "/gst-calculator" },
  { id: "gold-jewellery", calculatorId: "gold-jewellery", name: "Gold Jewellery Price Estimator", categorySlug: "business-gst", categoryName: "Business & GST", purpose: "Calculate final gold bill with 22K/24K rate, making charges, and 3% GST.", keywords: ["gold", "jewellery", "making charges", "gst"], href: "/gold-jewellery-calculator" },
  { id: "stock-brokerage", calculatorId: "stock-brokerage", name: "Equity Brokerage & Charges", categorySlug: "business-gst", categoryName: "Business & GST", purpose: "Calculate brokerage, STT, SEBI fees, GST, and breakeven point.", keywords: ["brokerage", "stt", "intraday", "delivery"], href: "/stock-brokerage-calculator" },
];
