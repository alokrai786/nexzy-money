# Loans & EMI Calculators (8 Calculators)

## 1. Loan EMI (HOME_LOAN_EMI) - Comprehensive EMI Calculator
**Purpose:** Home, Personal, Car, and Education EMI calculator with full amortization schedule.

**Core Formula:**
```
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
```
Where:
- EMI = Equated Monthly Installment
- P = Principal loan amount
- r = Monthly interest rate (annual rate / 12 / 100)
- n = Tenure in months

**Amortization Schedule Breakdown:**
For each month i:
- Interest component = Remaining Principal × r
- Principal component = EMI - Interest component
- Remaining Principal = Previous Principal - Principal component

**Features:**
- Calculate EMI for home, personal, car, or education loans
- Full amortization schedule (principal vs. interest over time)
- Total interest payable over loan tenure
- Prepayment impact analysis

**Example:** Home loan of ₹50 Lakhs at 9% for 20 years:
- EMI ≈ ₹44,986
- Total interest payable ≈ ₹59,96,640
- Total payment ≈ ₹1,09,96,640

---

## 2. Personal Loan (PERSONAL_LOAN) - Unsecured Personal Loan
**Purpose:** Short-to-medium-term unsecured personal loan EMI and interest burden breakdown.

**Key Differences from Home Loan:**
- Higher interest rates (typically 11-24% vs. 7-12% for home loans)
- Shorter tenures (1-5 years vs. 20-30 years)
- No collateral required
- Faster approval process

**Interest Burden Analysis:**
- Calculate total interest as percentage of principal
- Compare different tenure options
- EMI affordability based on income multiplier

**Example:** Personal loan of ₹10 Lakhs at 15% for 3 years:
- EMI ≈ ₹34,677
- Total interest ≈ ₹2,48,372
- Interest as % of principal: 24.8%

---

## 3. Car Loan (CAR_LOAN) - Vehicle Financing
**Purpose:** Vehicle financing EMI and total ownership interest cost.

**Additional Costs Considered:**
- On-road price vs. ex-showroom price
- Registration fees and taxes
- Insurance premiums
- Maintenance cost estimation

**Total Cost of Ownership Formula:**
```
Total Cost = Down Payment + (EMI × Tenure in months) + Insurance + Maintenance + Fuel Costs
```

**Example:** Car of ₹10 Lakhs on-road, 90% finance at 8.5% for 5 years:
- Down payment: ₹1 Lakhs
- EMI ≈ ₹18,735
- Total interest ≈ ₹2,24,100
- Total cost including down: ₹14,24,100

---

## 4. Prepay Saver (LOAN_PREPAYMENT) - Extra Principal Simulator
**Purpose:** Simulates lump-sum or recurring extra principal prepayments to measure interest saved and tenure reduction.

**Prepayment Strategies:**
- **Lump-sum prepayment:** One-time extra payment
- **Recurring prepayment:** Additional amount added to EMI each month

**Impact Calculation:**
```
New Tenure = Original Tenure - (Prepayment Amount / EMI)
Interest Saved = Original Total Interest - New Total Interest
```

**Example:** Home loan of ₹50 Lakhs at 9% for 20 years, ₹5 Lakhs lump-sum prepayment after 5 years:
- Tenure reduced by ≈ 3-4 years
- Interest saved ≈ ₹10-15 Lakhs
- New EMI remains same, tenure decreases

---

## 5. Switch & Save (LOAN_SWITCH) - Balance Transfer Comparator
**Purpose:** Bank balance-transfer comparison factoring in interest rate drop and processing fees.

**Cost-Benefit Analysis:**
```
Net Benefit = (Old Interest Rate - New Rate) × Remaining Principal × Tenure
- Processing Fee (Old Bank) - Processing Fee (New Bank)
- Legal/Documentation Charges
```

**Break-even Point:**
```
Months to recover processing fees = Processing Fee / (Monthly Interest Savings)
```

**Example:** Switch from 9% to 7% on ₹40 Lakhs remaining, ₹10,000 processing fee:
- Monthly savings ≈ ₹2,667
- Break-even: ≈ 3.75 months
- If staying loan > 4 years, switching saves money

---

## 6. Debt Free (DEBT_AVALANCHE_SNOWBALL) - Multi-Debt Payoff Planner
**Purpose:** Compare Debt Avalanche (highest interest first) vs. Debt Snowball (smallest balance first).

**Debt Avalanche Method:**
- Order debts by interest rate (highest to lowest)
- Pay minimum on all debts
- Extra payment goes to highest interest debt
- Mathematically optimal, saves most interest

**Debt Snowball Method:**
- Order debts by balance (smallest to largest)
- Pay minimum on all debts
- Extra payment goes to smallest balance
- Psychologically motivating, quick wins

**Example Debts:**
- Credit Card: ₹50,000 at 24% (minimum ₹2,000)
- Personal Loan: ₹3 Lakhs at 15% (minimum ₹15,000)
- Car Loan: ₹8 Lakhs at 8.5% (minimum ₹20,000)

**Avalanche Priority:** Credit Card → Personal Loan → Car Loan
**Snowball Priority:** Credit Card → Car Loan → Personal Loan

---

## 7. Gold Loan (GOLD_LOAN) - RBI LTV Compliance
**Purpose:** Loan eligibility based on RBI 75% LTV guidelines, interest load, and EMI.

**RBI Guidelines:**
- Maximum LTV (Loan-to-Value): 75%
- Gold valuation based on market price
- Minimum and maximum loan amounts

**Calculation:**
```
Maximum Loan = Gold Value × 75%
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
```

**Example:** Gold valued at ₹10 Lakhs:
- Maximum loan: ₹7.5 Lakhs (75% LTV)
- At 9% for 3 years: EMI ≈ ₹24,394
- Total interest ≈ ₹1.18 Lakhs

---

## 8. EMI Reminder (EMI_REMINDER) - Automated Payment Scheduler
**Purpose:** Automated loan payment scheduler and calendar view.

**Features:**
- Set up EMI due dates and amounts
- Snooze functionality for missed payments
- Mark installments as paid
- Calendar view of upcoming payments
- Notification reminders (WorkManager + AlarmManager)
- Snooze options (1 day, 3 days, 1 week, 1 month)

**Integration:**
- Biometric authentication for payment confirmation
- FLAG_SECURE protection for screen privacy
- Cloud sync across devices