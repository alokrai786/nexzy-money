# GenZ Finance Calculators (8 Calculators)

## 1. Goals (ONE_CRORE_GOAL) - Reverse SIP Calculator
**Purpose:** Find the monthly investment needed to hit ₹1 Crore.

**Formula:** 
```
FV = P × ((1 + r)^n - 1) / r × (1 + r)
```
Where:
- FV = Future Value (₹1 Crore target)
- P = Monthly SIP amount (what we solve for)
- r = Monthly interest rate (annual rate / 12 / 100)
- n = Total number of months

**Calculation:** P = FV × r / ((1 + r)^n - 1) × (1 + r)

**Example:** To reach ₹1 Crore in 15 years at 12% annual return:
- r = 0.12/12 = 0.01
- n = 15 × 12 = 180 months
- P ≈ ₹22,500 per month

---

## 2. SIP Goal (CROREPATI_SIP) - Wealth Milestone Planner
**Purpose:** Monthly SIP and timeline planner for ₹1 Crore to ₹10 Crore wealth milestones.

**Features:**
- Input: Target amount (₹1Cr to ₹10Cr), expected annual return, monthly investment capacity
- Output: Time required to reach target, suggested SIP increases
- Visual: Timeline chart showing wealth growth trajectory

**Formula:** 
```
n = log(1 + (FV × r) / (P × (1 + r))) / log(1 + r)
```
Used to calculate time needed for a given SIP amount.

---

## 3. Goal Tracker (SAVINGS_GOAL_TRACKER) - Interactive Target Tracker
**Purpose:** Interactive target milestone tracker, boost simulator, and progress roadmap.

**Features:**
- Set multiple financial targets (home, travel, emergency, etc.)
- Track progress with visual roadmap
- Boost simulator: See impact of additional contributions
- Compare scenarios side-by-side

**Progress Formula:**
```
Progress % = (Current Amount / Target Amount) × 100
```

---

## 4. Money Score (HEALTH_SCORE) - Financial Health Diagnostic
**Purpose:** 0–100 financial health diagnostic across savings rate, EMI burden, emergency fund, and insurance pillars.

**Scoring Components (each weighted 25%):**

1. **Savings Rate:** (Monthly Savings / Monthly Income) × 100
   - Excellent: ≥50 points (20%+ savings)
   - Good: 30-49 points (10-19% savings)
   - Needs Improvement: <30 points (<10% savings)

2. **EMI Burden:** (Total Monthly EMIs / Monthly Income) × 100 (inverted)
   - Excellent: ≤30% → 50 points
   - Good: 31-50% → 30 points
   - High: >50% → 0 points

3. **Emergency Fund:** Months of expenses covered
   - Excellent: ≥6 months → 50 points
   - Good: 3-5 months → 30 points
   - Insufficient: <3 months → 0 points

4. **Insurance Coverage:** (Sum Insured / Annual Income) × 10
   - Excellent: ≥10 → 50 points
   - Good: 5-9 → 30 points
   - Insufficient: <5 → 0 points

**Total Score:** Sum of all four components (max 200, normalized to 100)

---

## 5. Double Money (RULE_OF_72_114_144) - Wealth Doubling Estimator
**Purpose:** Rule of 72, 114, and 144 quick estimator for 2×, 3×, and 4× wealth doubling time.

**Rules:**
- **Rule of 72:** Years to double = 72 / Annual Interest Rate
- **Rule of 114:** Years to triple = 114 / Annual Interest Rate  
- **Rule of 144:** Years to quadruple = 144 / Annual Interest Rate

**Examples:**
- At 6%: Double in 12 years, Triple in 19 years, Quadruple in 24 years
- At 8%: Double in 9 years, Triple in 14.25 years, Quadruple in 18 years
- At 12%: Double in 6 years, Triple in 9.5 years, Quadruple in 12 years

---

## 6. Forex (CURRENCY_CONVERTER) - Currency Converter
**Purpose:** Currency converter with bank forex markup and GST estimation.

**Features:**
- Convert between USD, EUR, GBP, AED, SGD, JPY → INR
- Add bank forex markup (typically 1-3%)
- Calculate 18% GST on foreign exchange
- International trip budget planning

**Conversion Formula:**
```
Converted Amount = Original Amount × Exchange Rate
Final Amount = Converted Amount × (1 - Markup%)
GST Amount = Final Amount × 18%
Total Cost = Final Amount + GST Amount
```

**Example:** ₹1,00,000 → USD at 75/USD with 2% markup and 18% GST:
- Converted: ₹1,00,000 / 75 = $1,333.33
- After markup: $1,333.33 × 0.98 = $1,306.67
- After GST: $1,306.67 × 1.18 = $1,541.87

---

## 7. Rent or Buy? (RENT_VS_BUY) - Long-term Net Worth Comparison
**Purpose:** Compare buying property on EMI vs. renting and investing the surplus.

**Key Factors:**
- Property price and down payment
- EMI amount vs. rent amount
- Expected property appreciation (5-8% annually)
- Rent inflation (5-10% annually)
- Investment return on surplus (8-12% annually)
- Tax benefits (section 24(b), 80C)

**Comparison Formula:**
```
Net Worth if Buying = Equity + Property Value - Outstanding Loan
Net Worth if Renting = (Rent × Investment Return) + Other Assets
```

**Break-even Analysis:** Calculate after how many years buying becomes better than renting.

---

## 8. Saved Plans (SAVED_PLANS) - Offline Workspace
**Purpose:** Inspect and compare saved calculation scenarios offline.

**Features:**
- Save calculator results with names and descriptions
- Revisit past scenarios
- Compare multiple scenarios side-by-side
- Export/import plans for sharing

**Storage:** Room Database v7 offline-first storage.